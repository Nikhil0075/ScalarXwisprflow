/**
 * Deterministic fast path: decide when a turn does NOT need the AI agent.
 * Research (2026 blueprint §2.3): route only ambiguous, compound or knowledge-intensive utterances
 * to the model; "हाँ", "पचास साल", "बटाई पर" are answered instantly by the parser.
 * Pure functions — shared by the app and tests.
 */
import { tokenize } from "../core/normalize";
import type { Step } from "../core/session";

const nfc = (ws: string[]) => ws.map((w) => w.normalize("NFC"));

/** A turn that changes direction or adds detail ("हाँ, लेकिन ज़मीन पिता के नाम है") must go to the agent. */
const CONTRAST = nfc(["lekin", "par", "magar", "but", "however", "except", "लेकिन", "पर", "मगर", "किंतु", "परंतु", "କିନ୍ତୁ", "ମାତ୍ର", "ହେଲେ"]);
const QUESTION = nfc([
  "kya", "kaise", "kahan", "kahaan", "kitna", "kitni", "kab", "kyun", "kyon", "kaun", "how", "what", "where", "when", "why", "which",
  "क्या", "कैसे", "कहाँ", "कहां", "कितना", "कितनी", "कब", "क्यों", "कौन",
  "କେମିତି", "କେଉଁଠି", "କେତେ", "କେବେ", "କାହିଁକି", "କିଏ", "କଣ", "କ'ଣ",
]);

/** Does this sound like a question (→ agent + "let me look it up" filler) rather than an answer? */
export function looksLikeQuestion(text: string): boolean {
  if (/[?？]\s*$/.test(text.trim())) return true;
  const toks = tokenize(text);
  return toks.some((t) => QUESTION.includes(t));
}

/**
 * True when the deterministic parser's reading can be trusted for the whole utterance:
 * a short answer to the pending question, not a question, no "but…".
 */
export function isSimpleAnswer(text: string, step: Step): boolean {
  const toks = tokenize(text);
  if (!toks.length) return false;
  if (looksLikeQuestion(text)) return false;
  if (toks.some((t) => CONTRAST.includes(t))) return false;
  if (step.kind === "confirm") return toks.length <= 5;
  if (step.kind === "ask") return toks.length <= 7;
  return false; // the first, open "what do you need?" turn goes to the agent for a warm reply
}

export type VoiceCommand = "repeat" | "slow" | "more_time" | "back" | "home";

const COMMANDS: [VoiceCommand, string[]][] = [
  ["repeat", nfc(["phir se", "fir se", "dobara", "dubara", "repeat", "again", "say again", "फिर से", "दोबारा", "दुबारा", "एक बार और", "ଆଉଥରେ", "ପୁଣି ଥରେ", "ପୁଣିଥରେ"])],
  ["slow", nfc(["dheere", "dhire", "aaram se", "slowly", "slow", "slower", "धीरे", "आराम से", "ଧୀରେ", "ଧିରେ"])],
  ["more_time", nfc(["samay do", "samay dijiye", "time do", "give me time", "ruko", "rukiye", "wait", "समय दो", "समय दीजिए", "समय दें", "रुको", "रुकिए", "ଟିକେ ସମୟ ଦିଅନ୍ତୁ", "ସମୟ ଦିଅ", "ରୁହ", "ରୁହନ୍ତୁ"])],
];

/**
 * Navigation by voice. Stricter than the commands above: the whole utterance must be the phrase
 * (plus "please"-style words), so "paisa wapas nahi aaya" or "ghar chahiye" never navigate.
 */
const NAV: [VoiceCommand, string[]][] = [
  ["back", nfc(["wapas", "vapas", "wapas jao", "vapas jao", "wapas chalo", "peeche", "piche", "peeche jao", "pichhe jao", "pichla", "back", "go back", "previous", "वापस", "वापस जाओ", "वापस जाइए", "वापस चलो", "पीछे", "पीछे जाओ", "पिछला", "ପଛକୁ", "ପଛକୁ ଯାଅ", "ପଛକୁ ଯାଆନ୍ତୁ", "ଫେରନ୍ତୁ", "ଫେରିଯାଅ"])],
  ["home", nfc(["home", "go home", "main menu", "home page", "start again", "shuru se karo", "pehle page", "होम", "होम पेज", "मुख्य पेज", "मेन मेनू", "शुरू से करो", "शुरू से करें", "ପ୍ରଥମ ପୃଷ୍ଠା", "ମୁଖ୍ୟ ପୃଷ୍ଠା", "ହୋମ", "ଆରମ୍ଭରୁ କର"])],
];
const POLITE = new Set(nfc(["please", "jao", "jaiye", "chalo", "karo", "kijiye", "ji", "na", "जी", "ना", "कीजिए", "करो", "ଦୟାକରି"]).flatMap((p) => tokenize(p)));

/** "फिर से बोलिए", "धीरे बोलिए", "मुझे समय दो", "वापस जाओ", "होम" — only when that is (almost) all they said. */
export function voiceCommand(text: string): VoiceCommand | null {
  const toks = tokenize(text);
  if (!toks.length || toks.length > 5) return null;
  const core = toks.filter((t) => !POLITE.has(t)).join(" ");
  for (const [cmd, phrases] of NAV) if (phrases.some((p) => tokenize(p).filter((t) => !POLITE.has(t)).join(" ") === core)) return cmd;
  const joined = ` ${toks.join(" ")} `;
  for (const [cmd, phrases] of COMMANDS) if (phrases.some((p) => joined.includes(` ${tokenize(p).join(" ")} `))) return cmd;
  return null;
}
