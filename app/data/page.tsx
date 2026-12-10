import type { Metadata } from "next";
import Link from "next/link";
import DataExplorer from "@/components/DataExplorer";
import { loadStatus, type Row } from "@/lib/data-platform.server";

export const revalidate = 300;
export const metadata: Metadata = { title: "Data platform — Sahayak Setu" };

const n = (v: unknown) => (typeof v === "number" ? v.toLocaleString("en-IN") : String(v ?? "—"));
const when = (v: unknown) =>
  v ? new Date(String(v)).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) : "—";

function Badge({ tone, children }: { tone: "ok" | "warn" | "bad" | "info"; children: React.ReactNode }) {
  const c = { ok: "bg-leaf-soft text-leaf", warn: "bg-tile-yellow text-ink", bad: "bg-tile-peach text-coral", info: "bg-tile-lilac text-ink" }[tone];
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${c}`}>{children}</span>;
}

const runTone = (s: unknown) => (s === "succeeded" ? "ok" : s === "blocked" ? "warn" : s === "running" ? "info" : "bad");

export default async function DataPage() {
  const { status, live } = await loadStatus();
  if (!status) {
    return (
      <main className="mx-auto max-w-3xl p-6">
        <h1 className="text-3xl font-bold">Data platform</h1>
        <p className="mt-4 text-ink-soft">No platform run has been published yet. Run <code>python -m dataplatform run</code> in knowledge/.</p>
      </main>
    );
  }
  const layers = (status.layers[0] ?? {}) as Row;
  const lastRun = status.runs[0];
  const counts = (() => {
    try {
      const v = JSON.parse(String(lastRun?.counts ?? "{}"));
      return typeof v === "string" ? JSON.parse(v) : v;
    } catch {
      return {};
    }
  })();
  const fetch = counts?.bronze?.fetch ?? {};
  const blocking = status.quality.filter((q) => q.severity === "block");
  const warns = status.quality.filter((q) => q.severity === "warn");
  const flow: [string, string, string][] = [
    ["Official sites", `${n(status.sources.length)} sources`, "Ministries, departments, state portals"],
    ["Bronze", `${n(layers.archived_versions)} originals`, "Every fetched version, never overwritten"],
    ["Silver", `${n(layers.source_versions)} versions · ${n(layers.silver_passages)} passages`, "Cleaned, with full history"],
    ["Gold", `${n(layers.gold_passages)} passages`, "Quality-gated, served"],
    ["Vertex AI search", `${Object.keys(status.rag_corpora ?? {}).length || status.sectors.length} stores`, "One per sector, Mumbai"],
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <Link href="/" className="text-sm text-ink-soft underline">← Sahayak Setu</Link>
          <h1 className="mt-1 text-3xl font-bold">Data platform</h1>
          <p className="text-ink-soft">How the app&apos;s knowledge is collected from official sources, kept fresh, checked and served.</p>
        </div>
        <div className="text-right text-sm text-ink-soft">
          <div>{live ? <Badge tone="ok">live</Badge> : <Badge tone="info">snapshot</Badge>} updated {when(status.generated_at)}</div>
          <div>Google Cloud · {status.project_region} (Mumbai)</div>
        </div>
      </div>

      <section className="mt-6 grid gap-2 sm:grid-cols-5">
        {flow.map(([title, value, note], i) => (
          <div key={title} className="relative rounded-2xl bg-white/70 p-3 shadow-sm">
            <div className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{i + 1}. {title}</div>
            <div className="mt-1 text-lg font-bold leading-tight">{value}</div>
            <div className="text-xs text-ink-soft">{note}</div>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-2">
        {status.sectors.map((s) => (
          <div key={String(s.domain)} className="rounded-2xl bg-cream-2 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{String(s.sector_name ?? s.domain)}</h2>
              <Badge tone="info">refresh {String(s.schedule)}</Badge>
            </div>
            <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
              <div><dt className="text-ink-soft">Sources</dt><dd className="text-lg font-bold">{n(s.sources)}</dd></div>
              <div><dt className="text-ink-soft">Fresh</dt><dd className="text-lg font-bold">{n(s.fresh_sources)}</dd></div>
              <div><dt className="text-ink-soft">Schemes</dt><dd className="text-lg font-bold">{n(s.schemes)}</dd></div>
              <div><dt className="text-ink-soft">Passages</dt><dd className="text-lg font-bold">{n(s.passages)}</dd></div>
              <div><dt className="text-ink-soft">हिन्दी · ଓଡ଼ିଆ · EN</dt><dd className="font-semibold">{n(s.passages_hi)} · {n(s.passages_or)} · {n(s.passages_en)}</dd></div>
              <div><dt className="text-ink-soft">Glossary terms</dt><dd className="text-lg font-bold">{n(s.glossary_terms)}</dd></div>
            </dl>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-white/70 p-4 shadow-sm">
          <h2 className="text-lg font-bold">Pipeline runs</h2>
          <p className="text-sm text-ink-soft">Daily: core sources re-checked on official sites. Weekly: everything. Only changed documents flow on.</p>
          <table className="mt-2 w-full text-sm">
            <thead className="text-left text-ink-soft"><tr><th>Started</th><th>Trigger</th><th>Status</th><th>Stage</th></tr></thead>
            <tbody>
              {status.runs.map((r) => (
                <tr key={String(r.run_id)} className="border-t border-cream-2">
                  <td className="py-1">{when(r.started_at)}</td>
                  <td>{String(r.trigger)}</td>
                  <td><Badge tone={runTone(r.status)}>{String(r.status)}</Badge></td>
                  <td className="text-ink-soft">{String(r.stage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {lastRun && (
            <p className="mt-2 text-sm text-ink-soft">
              Last run checked sources: {n(fetch.new ?? 0)} new, {n(fetch.changed ?? 0)} changed, {n(fetch.unchanged ?? 0)} unchanged,{" "}
              {n(fetch.cached ?? 0)} from cache, {n(fetch.error ?? 0)} errors.
            </p>
          )}
        </div>
        <div className="rounded-2xl bg-white/70 p-4 shadow-sm">
          <h2 className="text-lg font-bold">Quality gates</h2>
          <p className="text-sm text-ink-soft">Gold only changes when every blocking gate passes; otherwise the last good data keeps serving.</p>
          <ul className="mt-2 space-y-1 text-sm">
            {[...blocking, ...warns.filter((w) => !w.passed).slice(0, 6)].map((q, i) => (
              <li key={i} className="flex gap-2">
                <Badge tone={q.passed ? "ok" : q.severity === "block" ? "bad" : "warn"}>{q.passed ? "pass" : q.severity === "block" ? "fail" : "note"}</Badge>
                <span>{String(q.check_name)} <span className="text-ink-soft">— {String(q.detail)}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DataExplorer sources={status.sources} glossary={status.glossary} sectors={status.registry} />

      <p className="mt-8 text-xs text-ink-soft">
        Layers: Cloud Storage (bronze originals) → BigQuery sahayak_bronze / sahayak_silver / sahayak_gold → Vertex AI RAG Engine.
        Catalog, business glossary and lineage in Google Knowledge Catalog{status.glossary_location ? ` (${status.glossary_location})` : ""}.
        Translations marked unreviewed are awaiting native-speaker review.
      </p>
    </main>
  );
}
