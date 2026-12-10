/**
 * Questions people usually ask next, offered on the results screen (tappable, and one is spoken as an
 * example). Fixed, reviewed wording per help — not generated — so nothing here can state a wrong fact:
 * tapping one sends it to the agent, which answers from official sources.
 */
import type { Lang, Need } from "./types";

type Q = Record<Lang, string>;
const papers: Q = { hi: "कौन से कागज़ लगेंगे?", en: "Which papers are needed?", or: "କେଉଁ କାଗଜପତ୍ର ଲାଗିବ?" };

const BY_NEED: Partial<Record<Need, Q[]>> = {
  udid: [
    { hi: "प्रमाण पत्र कहाँ बनता है?", en: "Where is the certificate made?", or: "ପ୍ରମାଣପତ୍ର କେଉଁଠି ତିଆରି ହୁଏ?" },
    papers,
    { hi: "क्या इसकी कोई फ़ीस लगती है?", en: "Is there any fee?", or: "ଏଥିପାଇଁ କିଛି ଫି ଲାଗେ କି?" },
  ],
  device: [
    { hi: "उपकरण के लिए कहाँ आवेदन करें?", en: "Where do I apply for the device?", or: "ଉପକରଣ ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି?" },
    papers,
    { hi: "उपकरण शिविर कब लगता है?", en: "When are device camps held?", or: "ଉପକରଣ ଶିବିର କେବେ ହୁଏ?" },
  ],
  pension: [
    { hi: "पेंशन के लिए कहाँ आवेदन करें?", en: "Where do I apply for the pension?", or: "ପେନସନ ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି?" },
    papers,
    { hi: "पेंशन बैंक में कैसे आती है?", en: "How does the pension reach the bank?", or: "ପେନସନ ବ୍ୟାଙ୍କକୁ କିପରି ଆସେ?" },
  ],
  farm_income: [
    { hi: "किस्त रुक जाए तो क्या करें?", en: "What if the instalment stops?", or: "କିସ୍ତି ବନ୍ଦ ହେଲେ କ'ଣ କରିବି?" },
    { hi: "ई-केवाईसी कैसे करें?", en: "How do I do e-KYC?", or: "ଇ-କେୱାଇସି କିପରି କରିବି?" },
    papers,
  ],
  crop_insurance: [
    { hi: "फसल खराब होने पर किसे बताना है?", en: "Whom do I tell when the crop is lost?", or: "ଫସଲ ନଷ୍ଟ ହେଲେ କାହାକୁ ଜଣାଇବି?" },
    { hi: "फसल बीमा कहाँ करवाएँ?", en: "Where do I get crop insurance?", or: "ଫସଲ ବୀମା କେଉଁଠି କରିବି?" },
    papers,
  ],
  farm_credit: [
    { hi: "किसान क्रेडिट कार्ड कहाँ बनता है?", en: "Where is the Kisan Credit Card made?", or: "କିଷାନ କ୍ରେଡିଟ କାର୍ଡ କେଉଁଠି ତିଆରି ହୁଏ?" },
    papers,
    { hi: "कर्ज़ पर ब्याज कितना लगता है?", en: "What interest is charged on the loan?", or: "ଋଣ ଉପରେ କେତେ ସୁଧ ଲାଗେ?" },
  ],
  farm_pension: [
    { hi: "हर महीने कितना जमा करना होगा?", en: "How much do I pay in each month?", or: "ପ୍ରତି ମାସରେ କେତେ ଜମା କରିବି?" },
    { hi: "नाम कहाँ लिखवाएँ?", en: "Where do I sign up?", or: "କେଉଁଠି ନାମ ଲେଖାଇବି?" },
    papers,
  ],
};

/** Up to `max` likely next questions for these needs, skipping ones already asked. */
export function followUps(needs: Need[], lang: Lang, asked: string[] = [], max = 3): string[] {
  const seen = new Set(asked.map((a) => a.trim()));
  const out: string[] = [];
  // Round-robin across needs so two needs both get a question.
  const lists = needs.map((n) => BY_NEED[n] ?? []);
  for (let i = 0; out.length < max && lists.some((l) => i < l.length); i++) {
    for (const l of lists) {
      const q = l[i]?.[lang];
      if (q && !seen.has(q) && !out.includes(q) && out.length < max) out.push(q);
    }
  }
  return out;
}

/** One spoken line inviting a follow-up, with the first suggestion as the example. */
export function followUpInvite(needs: Need[], lang: Lang): string {
  const first = followUps(needs, lang, [], 1)[0];
  if (!first) return "";
  return {
    hi: `कुछ और पूछना हो तो बोलिए — जैसे, "${first}"`,
    en: `If you want to ask anything else, just say it — for example, "${first}"`,
    or: `ଆଉ କିଛି ପଚାରିବାକୁ ଥିଲେ କୁହନ୍ତୁ — ଯେପରି, "${first}"`,
  }[lang];
}
