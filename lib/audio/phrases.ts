/**
 * Sentences we pre-record (Sarvam Bulbul, same "priya" voice as live speech) so the app answers instantly:
 *  - fillers: played while the agent/STT is working, so there is never dead air,
 *  - fixed prompts: every question/greeting the app speaks verbatim (generated from the real strings).
 * Build: `npm run audio:build` (needs SARVAM_API_KEY). Output: public/audio/<lang>/<id>.mp3 + manifest.json.
 */
import { FIELDS, T } from "../core/fields";
import { ACKS } from "../conversation/acks";
import { OFFICE_SCRIPTS } from "../conversation/next-steps";
import { UNSURE } from "../safety/claims";
import type { Lang } from "../core/types";

export type FillerKind = "short" | "long" | "search";

export interface Phrase {
  id: string;
  lang: Lang;
  text: string;
  kind: "filler" | "prompt";
  filler?: FillerKind;
}

/** short ≈ "one moment"; search = while looking up official info; long = after ~4 s. */
const FILLERS: Record<Lang, Record<FillerKind, string[]>> = {
  hi: {
    short: ["एक पल रुकिए।", "समझ रही हूँ, बस एक सेकंड।", "अच्छा, ज़रा देखने दीजिए।", "ठीक है, एक पल।", "हम्म, देख रही हूँ।"],
    search: ["मैं सरकारी जानकारी देख रही हूँ।", "जानकारी ढूँढ रही हूँ, बस एक पल।", "नियम देख रही हूँ, रुकिए।"],
    long: ["मुझे थोड़ा सा समय लग रहा है, मैं जानकारी देख रही हूँ।", "बस थोड़ी देर और, मैं सही जानकारी ढूँढ रही हूँ।", "रुकिए, नेटवर्क थोड़ा धीमा है, मैं कोशिश कर रही हूँ।"],
  },
  en: {
    short: ["One moment.", "Got it, just a second.", "Okay, let me see.", "Right, one moment.", "Hmm, checking."],
    search: ["I'm checking the official information.", "Let me look that up for you.", "Checking the rules, one moment."],
    long: ["This is taking a little time, I'm still looking.", "Just a bit longer, I'm finding the right information.", "The network is a little slow, I'm still trying."],
  },
  or: {
    short: ["ଟିକେ ଅପେକ୍ଷା କରନ୍ତୁ।", "ବୁଝିଲି, ଗୋଟେ ସେକେଣ୍ଡ।", "ଆଚ୍ଛା, ଟିକେ ଦେଖେ।", "ଠିକ୍ ଅଛି, ଟିକେ ରୁହନ୍ତୁ।", "ହଁ, ଦେଖୁଛି।"],
    search: ["ମୁଁ ସରକାରୀ ତଥ୍ୟ ଦେଖୁଛି।", "ତଥ୍ୟ ଖୋଜୁଛି, ଟିକେ ରୁହନ୍ତୁ।", "ନିୟମ ଦେଖୁଛି, ଅପେକ୍ଷା କରନ୍ତୁ।"],
    long: ["ଟିକେ ସମୟ ଲାଗୁଛି, ମୁଁ ତଥ୍ୟ ଦେଖୁଛି।", "ଆଉ ଟିକେ, ମୁଁ ଠିକ୍ ତଥ୍ୟ ଖୋଜୁଛି।", "ନେଟୱର୍କ ଟିକେ ଧୀର, ମୁଁ ଚେଷ୍ଟା କରୁଛି।"],
  },
};

export const LANGS_AUDIO: Lang[] = ["hi", "en", "or"];

export function fillerPhrases(): Phrase[] {
  const out: Phrase[] = [];
  for (const lang of LANGS_AUDIO)
    for (const kind of ["short", "search", "long"] as FillerKind[])
      FILLERS[lang][kind].forEach((text, i) => out.push({ id: `filler-${kind}-${i + 1}`, lang, text, kind: "filler", filler: kind }));
  return out;
}

/** Every sentence the app speaks word-for-word: questions + fixed phrases. */
export function promptPhrases(): Phrase[] {
  const out: Phrase[] = [];
  for (const lang of LANGS_AUDIO) {
    for (const [key, v] of Object.entries(T)) {
      if (key === "isCorrect" || key === "privacy") continue; // fragments / screen-only
      const text = (v as Record<Lang, string>)[lang];
      if (text) out.push({ id: `t-${key}`, lang, text, kind: "prompt" });
    }
    for (const f of Object.values(FIELDS)) {
      if (!f) continue;
      const text = lang === "hi" ? f.q_hi : lang === "or" ? f.q_or : f.q_en;
      if (text) out.push({ id: `q-${f.id}`, lang, text, kind: "prompt" });
    }
  }
  return out;
}

/** Meaningful acknowledgements + voice-command replies (lib/conversation/acks.ts). */
export function ackPhrases(): Phrase[] {
  return LANGS_AUDIO.flatMap((lang) => Object.entries(ACKS[lang]).map(([id, text]) => ({ id: `ack-${id}`, lang, text, kind: "prompt" as const })));
}

/** "What to say at the office" sentences (lib/conversation/next-steps.ts). */
export function officePhrases(): Phrase[] {
  const seen = new Set<string>();
  const out: Phrase[] = [];
  for (const [id, t] of Object.entries(OFFICE_SCRIPTS))
    for (const lang of LANGS_AUDIO) {
      if (seen.has(lang + t[lang])) continue; // post_matric shares pre_matric's sentence
      seen.add(lang + t[lang]);
      out.push({ id: `office-${id}`, lang, text: t[lang], kind: "prompt" });
    }
  return out;
}

export const allPhrases = () => [
  ...fillerPhrases(),
  ...promptPhrases(),
  ...ackPhrases(),
  ...officePhrases(),
  ...LANGS_AUDIO.map((lang): Phrase => ({ id: "claims-unsure", lang, text: UNSURE[lang], kind: "prompt" })),
];

/** Same normalisation on both sides of the lookup (build time and play time). */
export const phraseKey = (lang: Lang, text: string) => `${lang}|${text.normalize("NFC").replace(/\s+/g, " ").trim()}`;
