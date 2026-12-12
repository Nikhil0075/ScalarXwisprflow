/**
 * The plan for one question about a scheme, made before anything else runs (no AI).
 *
 * People ask four things: which papers, how much money, who can get it, where to go. For each the plan says
 * which scheme it is about (their state's own one), what is still missing, and what can be answered now:
 *   1. scheme  - named in the words (in any script, see sound.ts), or the card that is open
 *   2. state   - widow and old-age pensions differ by state: if we don't know it, ask that and nothing else,
 *                and keep the question so it is answered as soon as they say the state
 *   3. answer  - papers and amounts are read from the card's official lines; anything else goes to the agent
 * Shared by the phone and the server, so both answer the same way.
 */
import { statesNamed } from "../knowledge/states";
import { asksPapers, cardInRegion, defaultsByState, namesNational, papersReply, papersSources, pensionSaid, REGIONS, schemeJump, type LocalLines, type SchemeNames } from "./open";
import { detectLang, isUnknown, tokenize } from "./normalize";
import { applyInput, type Session } from "./session";
import type { Lang } from "./types";

type Words = { en: string; hi: string; or: string };
export type PlanCard = SchemeNames & {
  state: string;
  benefit: Words | null;
  benefit_url?: string;
  docs: (Words & { url?: string })[];
  where: Words | null;
  who_en: string[];
  helpline: { number: string; label: string } | null;
  source_url: string;
  local?: Record<string, LocalLines>;
};

export interface Plan {
  session: Session;
  /** The question being answered: what they said now, or the one kept while we asked for their state. */
  question: string;
  /** A scheme's card opened this turn. */
  opened: boolean;
  /** Say this: complete, from official card lines only. Absent = open the card, or let the agent answer. */
  reply?: string;
  sources: { title: string; url: string }[];
  kind: "papers" | "amount" | "ask_state" | "open" | "resume";
}

const HOW_MUCH = /\bkitn[aeiy]+\b|\bhow\s+much\b|\bamount\b|कितन[ाेीि]|कितने|राशि|କେତେ/i;
const MONEY = /\bpais[aeoy]\w*|\brup[aei]y?\w*|\brs\b|\bmoney\b|\bamount\b|\brashi\b|\bmil[a-z]*\b|\bget\b|\bpension\b|\bloan\b|₹|पैस|रुप[एयै]|रूप[एयै]|राशि|मिल|पेंशन|लोन|ऋण|ଟଙ୍କା|ପଇସା|ମିଳ|ପେନସନ|ଭତ୍ତା|ରାଶି/i;
/** "How many days / how old / how many papers": a how-much question that is not about the money they get. */
const NOT_MONEY =
  /\b(umar|umr|age|old|aay|income|kamai|din|days?|mahine\s+(me|mein)\s+kab|time|samay|fees?|byaj|interest|kagaz|documents?|log|people|late)\b|उम्र|उमर|आयु(?!ष)|आय(?![ऀ-ॿ])|आमदनी|कमाई|दिन|समय|फीस|ब्याज|कागज|काग़ज|दस्तावेज|लोग|ବୟସ|ଆୟ(?![଀-୿])|ଦିନ|ସମୟ|ଫି|ସୁଧ|କାଗଜ/i;

/** "How much will I get?" and nothing else. */
export function asksAmount(text: string): boolean {
  const t = text.normalize("NFC");
  return HOW_MUCH.test(t) && MONEY.test(t) && !NOT_MONEY.test(t);
}

/** The card's own line about the money, when it has one. */
export function amountReply(card: PlanCard, text: string, region: string | undefined, lang: Lang): string | undefined {
  if (!card.benefit || !asksAmount(text)) return undefined;
  if (statesNamed(text).some((st) => st !== card.state && st !== region)) return undefined;
  const line = card.benefit[lang] || card.benefit.en;
  if (!/₹\s*\d|\d\s*(लाख|हज़ार|हजार)?\s*(रुपये|रुपए|rupees|ଟଙ୍କା)/i.test(line)) return undefined;
  return `${card.name[lang] || card.name.en}: ${line}`;
}

const ASK_STATE: Record<Lang, string> = {
  hi: "यह पेंशन हर राज्य में अलग है। किस राज्य के लिए जानना है? राज्य का नाम बोलिए, या नीचे दबाइए।",
  en: "This pension is different in each state. Which state is it for? Say its name, or tap it below.",
  or: "ଏହି ପେନସନ ପ୍ରତ୍ୟେକ ରାଜ୍ୟରେ ଅଲଗା। କେଉଁ ରାଜ୍ୟ ପାଇଁ ଜାଣିବାକୁ ଚାହାନ୍ତି? ରାଜ୍ୟର ନାମ କୁହନ୍ତୁ, କିମ୍ବା ତଳେ ଦବାନ୍ତୁ।",
};

/** "Bihar" heard as "बाहर" (outside): safe to read that way only as the answer to "which state?". */
const HEARD_BIHAR = /(^|\s)(bahar|baahar|bihaar|बाहर|बहार|बिहारी|ବାହାର)(\s|$)/i;
const OTHER_STATE = /दूसरा राज्य|दूसरे राज्य|other state|ଅନ୍ୟ ରାଜ୍ୟ/i;

/** The state in an answer to "which state?", as a picker value ("IN" = a state we hold no schemes for). */
export function stateAnswer(text: string): string | undefined {
  const t = text.normalize("NFC").replace(/[।,.!?]/g, " ");
  const named = statesNamed(t);
  if (named.length === 1) return REGIONS.some((r) => r.id === named[0]) ? named[0] : "IN";
  if (OTHER_STATE.test(t)) return "IN";
  return !named.length && tokenize(t).length <= 5 && HEARD_BIHAR.test(t) ? "IN-BR" : undefined;
}

const stateKnown = (s: Session) => !!s.regionKnown || !!s.place?.state || !!s.facts.inOdisha?.confirmed;

export function planTurn(prev: Session, text: string, schemes: PlanCard[]): Plan | undefined {
  if (prev.needs.length) return undefined; // an eligibility check is running: its own questions come first
  let s: Session = { ...prev, pending: undefined, lang: prev.autoLang && !prev.pending ? detectLang(text) : prev.lang };
  let question = text;
  let resumed = false;
  if (prev.pending) {
    const state = stateAnswer(text) ?? (isUnknown(text) ? "IN" : undefined);
    if (state) {
      s = { ...s, region: state, regionKnown: true };
      question = prev.pending.question;
      resumed = true;
    }
  }
  // Who it is for and which state, exactly as the rest of the app reads them.
  if (!resumed) {
    const read = applyInput(s, { type: "text", text }).session;
    s = { ...s, about: read.about, region: read.region ?? s.region, regionKnown: read.regionKnown };
  }

  const open = s.topic;
  const named = resumed ? undefined : schemeJump(s, question, schemes);
  const plain = resumed ? undefined : pensionSaid(question);
  let target = resumed ? prev.pending!.scheme : (named?.scheme ?? open?.scheme ?? undefined);
  // "Old age pension" is no card's name; it still means one kind of pension.
  if (!resumed && !named && plain && plain !== open?.scheme && !(open?.scheme && sameKind(open.scheme, plain))) target = plain;
  if (!target) return undefined;

  const asks = asksAmount(question) || asksPapers(question);
  const changesCard = target !== open?.scheme;
  const unsureState = defaultsByState(target) && !stateKnown(s) && !statesNamed(question).length && !namesNational(question);
  if (resumed) target = schemeJump({ needs: [], region: s.region }, resumeWords(target), schemes)?.scheme ?? target;

  const card = schemes.find((x) => x.id === target);
  if (!card) return undefined;
  const shown = cardInRegion(card, s.region);
  const opened = target !== open?.scheme;
  const session: Session = { ...s, topic: { sector: card.sector, scheme: card.id }, sector: undefined, region: s.region ?? "IN-OR" };
  const amount = amountReply(shown, question, s.region, s.lang);

  if (unsureState && !resumed && (asks || changesCard)) {
    return {
      session: { ...session, pending: { question, scheme: target } },
      question,
      opened,
      reply: amount ? `${amount} ${ASK_STATE[s.lang]}` : ASK_STATE[s.lang],
      sources: amount ? [pageOf(card)] : [],
      kind: "ask_state",
    };
  }
  const papers = papersReply(shown, question, s.region, s.lang);
  if (papers) return { session, question, opened, reply: papers, sources: papersSources(shown), kind: "papers" };
  if (amount) return { session, question, opened, reply: amount, sources: [pageOf(card)], kind: "amount" };
  if (resumed) return { session, question, opened, sources: [], kind: "resume" };
  // A list of choices is better than the national card for "old age pension" in a state without its own.
  if (!named) return undefined;
  return { session, question, opened, sources: [], kind: "open" };
}

const pageOf = (c: PlanCard) => ({ title: c.benefit_url ?? c.source_url, url: c.benefit_url ?? c.source_url });
const resumeWords = (id: string) => (id === "nsap_old_age" ? "old age pension" : id === "nsap_widow" ? "widow pension" : id);
/** The open card is already this kind of pension (the state's own one). */
const sameKind = (openId: string, plain: string) => defaultsByState(plain, openId);
