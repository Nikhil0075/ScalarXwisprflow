/**
 * Meaningful acknowledgements (research §5.3): show the answer was understood before the next question —
 * "अच्छा, अभी प्रमाण पत्र नहीं बना है। …" instead of a bare next question. All pre-recorded (instant).
 */
import type { Input, Session } from "../core/session";
import { nextStep } from "../core/session";
import type { Lang } from "../core/types";

export const ACKS: Record<Lang, Record<string, string>> = {
  hi: {
    "certificate-yes": "अच्छा, प्रमाण पत्र बना हुआ है।",
    "certificate-no": "अच्छा, अभी प्रमाण पत्र नहीं बना है।",
    "certificate-applied": "ठीक है, आवेदन हो चुका है।",
    "bpl-true": "अच्छा, BPL कार्ड है।",
    "bpl-false": "ठीक है, BPL कार्ड नहीं है।",
    "farmerType-owner": "अच्छा, अपनी ज़मीन पर खेती करते हैं।",
    "farmerType-tenant": "अच्छा, बटाई पर खेती करते हैं।",
    "farmerType-labourer": "समझ गई, आप खेत मज़दूर हैं।",
    "hasKcc-true": "अच्छा, किसान क्रेडिट कार्ड पहले से है।",
    "hasKcc-false": "ठीक है, अभी KCC नहीं है।",
    "inOdisha-true": "अच्छा, ओडिशा में रहते हैं।",
    "incomeTaxPayer-false": "ठीक है, घर में कोई इनकम टैक्स नहीं भरता।",
    confirmed: "जी, नोट कर लिया।",
    unknown: "कोई बात नहीं।",
    generic: "जी, समझ गई।",
    "cmd-slow": "ठीक है, अब धीरे बोलूँगी।",
    "cmd-more_time": "आराम से बोलिए, मैं रुकी हूँ।",
  },
  en: {
    "certificate-yes": "Okay, the certificate is already made.",
    "certificate-no": "Okay, the certificate isn't made yet.",
    "certificate-applied": "Okay, you've already applied.",
    "bpl-true": "Okay, you have a BPL card.",
    "bpl-false": "Okay, no BPL card.",
    "farmerType-owner": "Okay, you farm your own land.",
    "farmerType-tenant": "Okay, you farm rented or shared land.",
    "farmerType-labourer": "I see, you work as a farm labourer.",
    "hasKcc-true": "Okay, you already have a Kisan Credit Card.",
    "hasKcc-false": "Okay, no KCC yet.",
    "inOdisha-true": "Okay, you live in Odisha.",
    "incomeTaxPayer-false": "Okay, no one in the family pays income tax.",
    confirmed: "Got it, noted.",
    unknown: "No problem.",
    generic: "Got it.",
    "cmd-slow": "Okay, I'll speak slowly now.",
    "cmd-more_time": "Take your time, I'm waiting.",
  },
  or: {
    "certificate-yes": "ଆଚ୍ଛା, ପ୍ରମାଣପତ୍ର ହୋଇଛି।",
    "certificate-no": "ଆଚ୍ଛା, ଏବେ ପ୍ରମାଣପତ୍ର ହୋଇନି।",
    "certificate-applied": "ଠିକ୍ ଅଛି, ଆବେଦନ ହୋଇସାରିଛି।",
    "bpl-true": "ଆଚ୍ଛା, BPL କାର୍ଡ ଅଛି।",
    "bpl-false": "ଠିକ୍ ଅଛି, BPL କାର୍ଡ ନାହିଁ।",
    "farmerType-owner": "ଆଚ୍ଛା, ନିଜ ଜମିରେ ଚାଷ କରନ୍ତି।",
    "farmerType-tenant": "ଆଚ୍ଛା, ଭାଗଚାଷ କରନ୍ତି।",
    "farmerType-labourer": "ବୁଝିଲି, ଆପଣ କୃଷି ଶ୍ରମିକ।",
    "hasKcc-true": "ଆଚ୍ଛା, KCC ପୂର୍ବରୁ ଅଛି।",
    "hasKcc-false": "ଠିକ୍ ଅଛି, ଏବେ KCC ନାହିଁ।",
    "inOdisha-true": "ଆଚ୍ଛା, ଓଡ଼ିଶାରେ ରୁହନ୍ତି।",
    "incomeTaxPayer-false": "ଠିକ୍ ଅଛି, ପରିବାରରେ କେହି ଆୟକର ଦିଅନ୍ତି ନାହିଁ।",
    confirmed: "ହଁ, ଲେଖିନେଲି।",
    unknown: "କିଛି ଅସୁବିଧା ନାହିଁ।",
    generic: "ହଁ, ବୁଝିଲି।",
    "cmd-slow": "ଠିକ୍ ଅଛି, ଏବେ ଧୀରେ କହିବି।",
    "cmd-more_time": "ଆରାମରେ କୁହନ୍ତୁ, ମୁଁ ଅପେକ୍ଷା କରୁଛି।",
  },
};

/**
 * Which acknowledgement fits this turn. None when the next step is a read-back (that is the
 * acknowledgement) or the conversation just finished (results have their own sound and summary).
 */
export function ackFor(prev: Session, next: Session, input: Input): string | undefined {
  const lang = next.lang;
  const before = nextStep(prev);
  const after = nextStep(next);
  if (after.kind === "done" || after.kind === "confirm") return undefined;
  if (before.kind === "confirm" && (input.type === "confirm" ? input.yes : next.facts[before.field]?.confirmed)) return ACKS[lang].confirmed;
  if (before.kind === "ask") {
    const f = before.field;
    if (next.asked.includes(f) && !prev.asked.includes(f)) return ACKS[lang].unknown;
    const v = next.facts[f]?.value;
    if (v !== undefined) return ACKS[lang][`${f}-${String(v)}`] ?? ACKS[lang].generic;
  }
  return undefined;
}
