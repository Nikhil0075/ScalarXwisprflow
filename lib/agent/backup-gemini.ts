/**
 * Gemini in Mumbai first, with a second region as backup.
 *
 * On 2026-12-12 the Mumbai endpoint took 9–10 s per call for minutes at a time while "global" answered the same
 * request in about a second, so every AI turn hit the 9 s limit. Now: if Mumbai has not answered within
 * `afterMs`, or fails, the same request also goes to the backup and the first good answer wins.
 * "global" also leaves a single request hanging now and then (measured: 1 s, then 9 s, then 1 s), so it is asked
 * once more a little later instead of waiting on the stuck one.
 *
 * A request sent to the backup may be processed outside India, so it is only used when Mumbai is slow or failing.
 * GEMINI_VERTEX_BACKUP_LOCATION=off turns it off.
 */
import { Gemini, type LlmRequest, type LlmResponse } from "@google/adk";

export const BACKUP_AFTER_MS = 2000;
/** One answer takes two or three calls: after a slow one, don't wait the full time again for a minute. */
export const SLOW_SPELL_MS = 60_000;
export const SLOW_SPELL_AFTER_MS = 300;
/** The backup is asked a second time this long after the first. */
export const SECOND_TRY_MS = 1500;

let slowUntil = 0;
export const resetSlowSpell = () => void (slowUntil = 0);

type Call<T> = (signal: AbortSignal) => Promise<T>;

/**
 * First good answer of several tries. Try `i` starts `starts[i]` ms after the beginning, or as soon as every
 * earlier try has failed. When one answers, the others are stopped.
 */
export function firstAnswer<T>(tries: Call<T>[], starts: number[], outer?: AbortSignal): Promise<{ value: T; from: number }> {
  return new Promise((resolve, reject) => {
    const aborts = tries.map(() => new AbortController());
    const timers: ReturnType<typeof setTimeout>[] = [];
    let settled = false;
    let next = 0;
    let failed = 0;
    let firstError: unknown;
    const finish = (then: () => void, keep = -1) => {
      if (settled) return;
      settled = true;
      timers.forEach(clearTimeout);
      outer?.removeEventListener("abort", onOuter);
      aborts.forEach((a, i) => i !== keep && a.abort());
      then();
    };
    const onOuter = () => finish(() => reject(outer?.reason ?? new Error("aborted")));
    const startNext = () => {
      const i = next++;
      Promise.resolve()
        .then(() => tries[i](aborts[i].signal))
        .then(
          (value) => finish(() => resolve({ value, from: i }), i),
          (e) => {
            if (settled) return;
            firstError ??= e;
            if (++failed === tries.length) finish(() => reject(firstError));
            else if (failed === next) startNext();
          },
        );
    };
    if (outer?.aborted) return onOuter();
    outer?.addEventListener("abort", onOuter, { once: true });
    startNext();
    for (let i = 1; i < tries.length; i++) if (Number.isFinite(starts[i])) timers.push(setTimeout(() => !settled && next <= i && startNext(), starts[i]));
  });
}

/** Each call changes its request (headers, abort signal), so the two must not share one. */
const copy = (r: LlmRequest): LlmRequest => ({ ...r, contents: [...r.contents], config: { ...r.config } });

async function collect(gen: AsyncGenerator<LlmResponse, void>): Promise<LlmResponse[]> {
  const out: LlmResponse[] = [];
  for await (const r of gen) out.push(r);
  return out;
}

export class BackupGemini extends Gemini {
  private readonly second: Gemini;
  private readonly afterMs: number;

  constructor(p: { model: string; project: string; location: string; backupLocation: string; afterMs?: number }) {
    super({ model: p.model, vertexai: true, project: p.project, location: p.location });
    this.second = new Gemini({ model: p.model, vertexai: true, project: p.project, location: p.backupLocation });
    this.afterMs = p.afterMs ?? BACKUP_AFTER_MS;
  }

  override async *generateContentAsync(req: LlmRequest, stream = false, signal?: AbortSignal): AsyncGenerator<LlmResponse, void> {
    if (stream) return yield* super.generateContentAsync(req, stream, signal);
    const t0 = Date.now();
    const first = (s: AbortSignal) => collect(super.generateContentAsync(copy(req), false, s));
    const second = (s: AbortSignal) => collect(this.second.generateContentAsync(copy(req), false, s));
    const after = t0 < slowUntil ? Math.min(SLOW_SPELL_AFTER_MS, this.afterMs) : this.afterMs;
    const { value, from } = await firstAnswer([first, second, second], [0, after, after + SECOND_TRY_MS], signal);
    // Not extended while already in a slow spell, so the first region gets its full time again every minute.
    if (from > 0 && t0 >= slowUntil) slowUntil = Date.now() + SLOW_SPELL_MS;
    if (from > 0) console.info(`[gemini] backup region answered after ${Date.now() - t0}ms`);
    yield* value;
  }
}
