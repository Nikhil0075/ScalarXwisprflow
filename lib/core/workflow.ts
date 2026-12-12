/**
 * The plan for one question about a scheme, made before anything else runs (no AI).
 *
 * People ask four things: which papers, how much money, who can get it, where to go. For each the plan says
 * which scheme it is about (their state's own one), what is still missing, and what can be answered now:
 *   1. scheme  - named in the words (in any script, see sound.ts), or the card that is open
 *   2. state   - widow and old-age pensions differ by state: if we don't know it, ask that and nothing else,
 *                and keep the question so it is answered as soon as they say the state
 *   3. answer  - papers, amounts and where to go are read from the card's official lines; anything else goes to the agent
 * Shared by the phone and the server, so both answer the same way.
 */
import { statesNamed, swapState } from "../knowledge/states";
import { looksLikeQuestion } from "../conversation/fast-path";
import { asksPapers, cardInRegion, defaultsByState, LIVES, namesNational, nationalOf, papersReply, papersSources, pensionSaid, REGIONS, schemeJump, type LocalLines, type SchemeNames } from "./open";
import { conditionReply, housingSaid, shortName } from "./conditions";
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
  kind: "papers" | "amount" | "where" | "condition" | "ask_state" | "open" | "resume";
}

const HOW_MUCH = /\bkitn[aeiy]+\b|\bhow\s+much\b|\bamount\b|\bwhat\s+is\s+the\s+(?:\w+\s+)?monthly\b|कितन[ाेीि]|कितने|राशि|କେତେ/i;
const MONEY = /\bpais[aeoy]\w*|\brup[aei]y?\w*|\brs\b|\bmoney\b|\bamount\b|\brashi\b|\bmil[a-z]*\b|\bget\b|\bpension\b|\bloan\b|₹|पैस|रुप[एयै]|रूप[एयै]|राशि|मिल|पेंशन|लोन|ऋण|ଟଙ୍କା|ପଇସା|ମିଳ|ପେନସନ|ଭତ୍ତା|ରାଶି/i;
/** "How many days / how old / how many papers": a how-much question that is not about the money they get. */
const NOT_MONEY =
  /\b(umar|umr|age|old|aay|income|kamai|din|days?|mahine\s+(me|mein)\s+kab|time|samay|fees?|byaj|interest|kagaz|documents?|log|people|late)\b|उम्र|उमर|आयु(?!ष)|आय(?![ऀ-ॿ])|आमदनी|कमाई|दिन|समय|फीस|ब्याज|कागज|काग़ज|दस्तावेज|लोग|ବୟସ|ଆୟ(?![଀-୿])|ଦିନ|ସମୟ|ଫି|ସୁଧ|କାଗଜ/i;

/** "…at age 80", "80 साल की उम्र में": part of a question about the money, not a question about age. */
const AT_AGE = /\b(?:at|from|after)\s+(?:the\s+)?age\s+(?:of\s+)?\d{2,3}\b|\d{2,3}\s*(?:साल|वर्ष|saal|years?|ବର୍ଷ)(?:\s*(?:की|ki|old|of\s+age))?(?:\s*(?:उम्र|आयु|umar|umr|age|ବୟସ))?/gi;

/** "How much will I get?" and nothing else. */
export function asksAmount(text: string): boolean {
  const t = text.normalize("NFC").replace(AT_AGE, " ");
  return HOW_MUCH.test(t) && MONEY.test(t) && !NOT_MONEY.test(t);
}

const PREGNANT = /\bpregnan\w*|\bgarbh\w*|\bexpecting\s+a\b|गर्भवती|गर्भ\s*से|प्रेग्नेंट|प्रेगनेंट|ଗର୍ଭବତୀ|ଗର୍ଭିଣୀ/i;
const HELP = /\bmadad|\bhelp|\bscheme|\byojn?a|\bsahay|\bpais[ae]|\bmoney|\bbenefit|\bmil(eg|ti|ta|te|eng)|\bsupport|मदद|योजना|सहायता|पैस|लाभ|मिल|ସାହାଯ୍ୟ|ଯୋଜନା|ଟଙ୍କା|ମିଳ/i;
/** Health worries are for a doctor, never answered with a money scheme. */
const UNWELL = /\bpain|\bdard|\bblood|\bkhoon|\bbleed|\bbukha|\bfever|\bdawa|\bmedicine|दर्द|खून|ख़ून|बुखार|दवा|चक्कर|ଯନ୍ତ୍ରଣା|ରକ୍ତ|ଜ୍ୱର|ଔଷଧ/i;

/** "I'm pregnant, will I get any help?" */
export function asksMaternityHelp(text: string): boolean {
  const t = text.normalize("NFC");
  return PREGNANT.test(t) && HELP.test(t) && !UNWELL.test(t);
}

const benefitLine = (c: PlanCard, lang: Lang) => (c.benefit ? `${c.name[lang] || c.name.en}: ${c.benefit[lang] || c.benefit.en}` : undefined);

/** The card's own line about the money, when it has one. */
export function amountReply(card: PlanCard, text: string, region: string | undefined, lang: Lang): string | undefined {
  if (!card.benefit || !asksAmount(text)) return undefined;
  if (statesNamed(text).some((st) => st !== card.state && st !== region)) return undefined;
  const line = card.benefit[lang] || card.benefit.en;
  if (!/₹\s*\d|\d\s*(लाख|हज़ार|हजार)?\s*(रुपये|रुपए|rupees|ଟଙ୍କା)/i.test(line)) return undefined;
  return `${card.name[lang] || card.name.en}: ${line}`;
}

/**
 * A state's own pension card without an official amount on it: say so, and give the central amount that
 * applies everywhere, instead of leaving the question to the AI.
 */
function centralAmount(card: PlanCard, text: string, schemes: PlanCard[], lang: Lang): { reply: string; sources: { title: string; url: string }[] } | undefined {
  const id = nationalOf(card.id);
  if (!id || id === card.id || card.benefit || !asksAmount(text)) return undefined;
  const national = schemes.find((x) => x.id === id);
  const line = national && benefitLine(national, lang);
  if (!national || !line) return undefined;
  const name = card.name[lang] || card.name.en;
  const unsure = {
    hi: `${name} की पूरी रकम मेरे पास सरकारी स्रोत से पक्की नहीं है, दफ़्तर से पूछ लीजिए।`,
    en: `I don't have a confirmed official amount for ${name}. Please ask at the office.`,
    or: `${name}ର ପୂରା ରାଶି ମୋ ପାଖରେ ସରକାରୀ ଉତ୍ସରୁ ନିଶ୍ଚିତ ନାହିଁ, ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ।`,
  }[lang];
  return { reply: `${unsure} ${line}`, sources: [pageOf(national)] };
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

const WHERE_TO = /कहाँ|कहां|कहा\s+(जा|आवेदन)|किधर|\bkah?an?\b|\bwhere\b|କେଉଁଠି|କେଉଁଠାରେ|କୋଉଠି|କୁଆଡ଼େ/i;
const GO_APPLY = /जान[ाीे]|जाऊ|जाए|आवेदन|अप्लाई|अप्लाय|फॉर्म\s+भर|बनेगा|बनवा|जमा|\bjama\b|\bsubmit|ଜମା|\bja(na|ana|un|au|ye|aye|aun)\w*|\bapply\b|\baavedan|\bgo\b|ଯିବ|ଯାଆ|ଆବେଦନ/i;
/** "Where do I get the certificate / is the money stuck?" is not "where do I apply". */
const NOT_APPLY = /कागज|काग़ज|दस्तावेज|प्रमाण|पैस|अटक|शिकायत|\bkagaz|\bdocument|\bcertificate|\bmoney|\bpais|\bcomplain|କାଗଜ|ପ୍ରମାଣ|ଟଙ୍କା|ଅଭିଯୋଗ/i;

/** "Where do I go / apply?" and nothing else. */
function asksWhere(text: string): boolean {
  const t = text.normalize("NFC");
  return WHERE_TO.test(t) && GO_APPLY.test(t) && !NOT_APPLY.test(t);
}

/** …answered with the card's own line. */
export function whereReply(card: PlanCard, text: string, region: string | undefined, lang: Lang): string | undefined {
  if (!card.where || !asksWhere(text)) return undefined;
  if (statesNamed(text).some((st) => st !== card.state && st !== region)) return undefined;
  return `${card.name[lang] || card.name.en}: ${card.where[lang] || card.where.en}`;
}

/** "Awas yojana" said on its own is the village housing scheme; the reply says its full name. */
const HOUSING = /आवास\s*योजना|\baa?wa+s\s*yoj|ଆବାସ\s*ଯୋଜନା/i;
const URBAN = /शहर|नगर|\bshah(a)?r|\burban|\bcity|ସହର/i;

/** The person said or picked their state (not the app's starting guess). */
export const stateKnown = (s: Session) => !!s.regionKnown || !!s.place?.state || !!s.facts.inOdisha?.confirmed;

type Asked = "papers" | "amount" | "where";
const SHORT_PAPERS = /^(?:(?!नहीं|नही|\bnahi|\bnot?\b|ନାହିଁ|कहाँ|कहां|\bwhere).)*(?:कागज|काग़ज|दस्तावेज|\bkaa?ga[jz]|\bdocuments?|\bpapers?|କାଗଜ)\S*[\s?।.]*$/i;
/** Which of the three questions this is. `short`: "बिहार में कितनी?", said while a pension is open. */
function askedWhat(text: string | undefined, short = false): Asked | undefined {
  if (!text) return undefined;
  const t = text.normalize("NFC");
  if (asksPapers(t) || (short && SHORT_PAPERS.test(t))) return "papers";
  if (asksAmount(t) || (short && HOW_MUCH.test(t) && !NOT_MONEY.test(t))) return "amount";
  return asksWhere(t) ? "where" : undefined;
}
/** The same three questions in full, for when only a state or a scheme was said. */
const IN_FULL: Record<Asked, Record<Lang, string>> = {
  papers: { hi: "कौन से कागज चाहिए?", en: "Which papers are needed?", or: "କେଉଁ କାଗଜ ଦରକାର?" },
  amount: { hi: "कितना पैसा मिलता है?", en: "How much money will I get?", or: "କେତେ ଟଙ୍କା ମିଳେ?" },
  where: { hi: "कहाँ आवेदन करूँ?", en: "Where do I apply?", or: "କେଉଁଠି ଆବେଦନ କରିବି?" },
};
/** "अब बिहार की बताइए", "और मुद्रा के", "what about Bihar?": the same question, about something else. */
const NOW_THIS = /^\s*(?:अच्छा\s+|achh?a\s+|ok\s+|okay\s+)?(?:अब|और|फिर|ab|aur|now|and|what\s+about|how\s+about|ଏବେ|ଆଉ)(?=\s)/i;
const ONLY_OF = /\s(?:का|के|की|ka|ke|ki)\s*[?।.]*\s*$/i;

/**
 * The state they switch to while a pension is open: "No, I'm from Uttar Pradesh", "Bihar nahi, UP", "now tell me
 * about Bihar", "how much in Bihar?". Any other question about a state ("what is the rule in Bihar?") is not one.
 */
function correctedState(prev: Session, text: string, cardState: string | undefined): string | undefined {
  const t = text.normalize("NFC");
  const named = statesNamed(t).filter((id) => id !== prev.region || (cardState !== "IN" && cardState !== id));
  if (prev.pending || named.length !== 1 || pensionSaid(t)) return undefined;
  const words = tokenize(t).length;
  const asks = askedWhat(t, true);
  const corrects = !looksLikeQuestion(t) && !asks && (words <= 2 || LIVES.test(t) || NOT_THAT.test(t));
  if (words > 9 || !(corrects || asks || (words <= 6 && NOW_THIS.test(t)))) return undefined;
  return REGIONS.some((r) => r.id === named[0]) ? named[0] : "IN";
}

const NO_LIST: Record<Lang, (name: string) => string> = {
  hi: (n) => `${n} के कागज़ों की सूची मेरे पास सरकारी स्रोत से पक्की नहीं है, दफ़्तर से पूछ लीजिए।`,
  en: (n) => `I don't have a confirmed official list of papers for ${n}. Please ask at the office.`,
  or: (n) => `${n}ର କାଗଜ ତାଲିକା ମୋ ପାଖରେ ସରକାରୀ ଉତ୍ସରୁ ନିଶ୍ଚିତ ନାହିଁ, ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ।`,
};
const NOT_THAT = /नहीं|नही|गलत|ग़लत|\b(nahi|nahin|nai|galat|no|not|wrong)\b|ନାହିଁ|ନୁହେଁ|ଭୁଲ/i;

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
  // "No, I'm from UP" on Bihar's card: the right state's card, and the same question answered from it.
  const kindOpen = nationalOf(prev.topic?.scheme);
  const corrected = resumed || !kindOpen ? undefined : correctedState(prev, text, schemes.find((x) => x.id === prev.topic?.scheme)?.state);
  if (corrected && kindOpen) {
    s = { ...s, region: corrected, regionKnown: true, place: undefined };
    // What they ask now ("बिहार में कितनी?"), else what they asked before, about the new state.
    const asked = askedWhat(text, true) ?? askedWhat(prev.lastAsked);
    question = asked ? IN_FULL[asked][s.lang] : prev.lastAsked ? swapState(prev.lastAsked, corrected === "IN" ? undefined : text) : text;
  }
  // Who it is for and which state, exactly as the rest of the app reads them.
  if (!resumed && !(corrected && kindOpen)) {
    const read = applyInput(s, { type: "text", text }).session;
    s = { ...s, about: read.about, region: read.region ?? s.region, regionKnown: read.regionKnown };
  }

  const open = s.topic;
  if (corrected && kindOpen) {
    const id = schemeJump({ needs: [], region: corrected }, resumeWords(kindOpen), schemes)?.scheme ?? kindOpen;
    const card = schemes.find((x) => x.id === id);
    if (!card) return undefined;
    const shown = cardInRegion(card, corrected);
    const session: Session = { ...s, topic: { sector: card.sector, scheme: id }, sector: undefined, lastAsked: question };
    const opened = id !== open?.scheme;
    const amount = amountReply(shown, question, corrected, s.lang);
    const papers = papersReply(shown, question, corrected, s.lang);
    const where = whereReply(shown, question, corrected, s.lang);
    if (papers) return { session, question, opened, reply: papers, sources: papersSources(shown), kind: "papers" };
    if (asksPapers(question) && !shown.docs.length) {
      const line = benefitLine(shown, s.lang);
      return { session, question, opened, reply: [NO_LIST[s.lang](shown.name[s.lang] || shown.name.en), line].filter(Boolean).join(" "), sources: line ? [pageOf(card)] : [], kind: "papers" };
    }
    if (amount) return { session, question, opened, reply: amount, sources: [pageOf(card)], kind: "amount" };
    const central = centralAmount(shown, question, schemes, s.lang);
    if (central) return { session, question, opened, ...central, kind: "amount" };
    if (where) return { session, question, opened, reply: where, sources: [{ title: card.source_url, url: card.source_url }], kind: "where" };
    if (opened) return { session, question, opened, sources: [], kind: "open" };
  }
  let named = resumed ? undefined : schemeJump(s, question, schemes);
  if (!resumed && !named) {
    const id = shortName(question);
    const card = id && id !== open?.scheme ? schemes.find((x) => x.id === id) : undefined;
    const meant = card && (askedWhat(question) || conditionReply(card.id, question, s.lang) || (prev.lastAsked && NOW_THIS.test(question)));
    if (card && meant) named = { sector: card.sector, scheme: card.id };
  }
  // "Ujjwala's papers?" then "now Mudra's": the papers again, for the new scheme.
  if (named && !askedWhat(question) && tokenize(question).length <= 6 && (NOW_THIS.test(question) || ONLY_OF.test(question))) {
    const before = askedWhat(prev.lastAsked);
    if (before) question = IN_FULL[before][s.lang];
  }
  const plain = resumed ? undefined : pensionSaid(question);
  let target = resumed ? prev.pending!.scheme : (named?.scheme ?? open?.scheme ?? undefined);
  // "Old age pension" is no card's name; it still means one kind of pension.
  if (!resumed && !named && plain && plain !== open?.scheme && !(open?.scheme && sameKind(open.scheme, plain))) target = plain;
  // "I'm pregnant, is there any help?" names no scheme: it means the maternity benefit (Odisha has its own).
  // Said while another scheme is open, it is a new subject, unless that card is itself about mothers or health.
  const away = (...sectors: string[]) => !resumed && !named && !(open?.scheme && sectors.includes(open.sector));
  const maternity = away("women_child", "health") && asksMaternityHelp(question);
  if (maternity) target = stateKnown(s) && s.region === "IN-OR" ? "or_mamata_pmmvy" : "pmmvy";
  if (away("housing") && asksAmount(question) && HOUSING.test(question.normalize("NFC"))) target = URBAN.test(question) ? "pmay_u" : "pmay_g";
  // "A house in the city, not the village": of the two housing schemes, the right one.
  const house = resumed || named ? undefined : housingSaid(question);
  const housed = !!house && (open?.sector === "housing" || away("housing")) && house !== open?.scheme;
  if (housed) target = house;
  if (!target) return undefined;

  const changesCard = target !== open?.scheme;
  const unsureState = defaultsByState(target) && !stateKnown(s) && !statesNamed(question).length && !namesNational(question);
  if (resumed) target = schemeJump({ needs: [], region: s.region }, resumeWords(target), schemes)?.scheme ?? target;

  const card = schemes.find((x) => x.id === target);
  if (!card) return undefined;
  const shown = cardInRegion(card, s.region);
  const opened = target !== open?.scheme;
  const session: Session = { ...s, topic: { sector: card.sector, scheme: card.id }, sector: undefined, region: s.region ?? "IN-OR", lastAsked: question };
  const amount = amountReply(shown, question, s.region, s.lang) ?? (maternity || housed ? benefitLine(shown, s.lang) : undefined);

  const where = whereReply(shown, question, s.region, s.lang);
  if (unsureState && !resumed && (asksAmount(question) || asksPapers(question) || where || changesCard)) {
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
  // A condition on the card decides it: say yes or no, not the general line.
  const decided = where ? undefined : conditionReply(card.id, question, s.lang);
  const ageRule = card.id === "sukanya_samriddhi" || card.id === "pm_sym"; // written on the rules page, not the benefit page
  if (decided) return { session, question, opened, reply: decided, sources: [ageRule ? { title: card.source_url, url: card.source_url } : pageOf(card)], kind: "condition" };
  if (amount) return { session, question, opened, reply: amount, sources: [pageOf(card)], kind: "amount" };
  const central = centralAmount(shown, question, schemes, s.lang);
  if (central) return { session, question, opened, ...central, kind: "amount" };
  if (where) return { session, question, opened, reply: where, sources: [{ title: card.source_url, url: card.source_url }], kind: "where" };
  if (resumed) return { session, question, opened, sources: [], kind: "resume" };
  // A list of choices is better than the national card for "old age pension" in a state without its own.
  if (!named) return undefined;
  return { session, question, opened, sources: [], kind: "open" };
}

const pageOf = (c: PlanCard) => ({ title: c.benefit_url ?? c.source_url, url: c.benefit_url ?? c.source_url });
const resumeWords = (id: string) => (id === "nsap_old_age" ? "old age pension" : id === "nsap_widow" ? "widow pension" : id);
/** The open card is already this kind of pension (the state's own one). */
const sameKind = (openId: string, plain: string) => defaultsByState(plain, openId);
