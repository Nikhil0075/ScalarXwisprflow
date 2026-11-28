/**
 * Turning results into action (research blueprint §16):
 *  - "what to say at the office": a short, replayable request for the first step,
 *  - a 1-2-3 spoken checklist,
 *  - a household offer to check the other sector (only when the person taps it).
 * Fixed, reviewed templates — no AI text here.
 */
import type { Summary } from "../core/explain";
import { tr } from "../core/i18n";
import type { Lang } from "../core/types";

export const OFFICE_SCRIPTS: Record<string, Record<Lang, string>> = {
  udid: {
    hi: "नमस्ते। मुझे दिव्यांग प्रमाण पत्र और UDID कार्ड बनवाना है। कृपया बताइए कि मेडिकल जाँच कब और कहाँ होगी, और कौन से कागज़ चाहिए।",
    en: "Hello. I need to get a disability certificate and UDID card. Please tell me when and where the medical check happens, and which papers are needed.",
    or: "ନମସ୍କାର। ମୋତେ ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର ଓ UDID କାର୍ଡ କରିବାକୁ ଅଛି। ଦୟାକରି କୁହନ୍ତୁ ମେଡିକାଲ ପରୀକ୍ଷା କେବେ ଓ କେଉଁଠି ହେବ, ଆଉ କେଉଁ କାଗଜ ଦରକାର।",
  },
  adip: {
    hi: "नमस्ते। मुझे ADIP योजना में सहायक उपकरण के लिए आवेदन करना है। कृपया बताइए कि अगला कैंप कब है और कौन से कागज़ चाहिए।",
    en: "Hello. I want to apply for an assistive device under the ADIP scheme. Please tell me when the next camp is and which papers are needed.",
    or: "ନମସ୍କାର। ମୋତେ ADIP ଯୋଜନାରେ ସହାୟକ ଉପକରଣ ପାଇଁ ଆବେଦନ କରିବାକୁ ଅଛି। ଦୟାକରି କୁହନ୍ତୁ ପରବର୍ତ୍ତୀ କ୍ୟାମ୍ପ କେବେ ଓ କେଉଁ କାଗଜ ଦରକାର।",
  },
  pension: {
    hi: "नमस्ते। मुझे दिव्यांग पेंशन के लिए आवेदन करना है। कृपया फ़ॉर्म दीजिए और बताइए कि कौन से कागज़ चाहिए।",
    en: "Hello. I want to apply for the disability pension. Please give me the form and tell me which papers are needed.",
    or: "ନମସ୍କାର। ମୋତେ ଦିବ୍ୟାଙ୍ଗ ପେନସନ ପାଇଁ ଆବେଦନ କରିବାକୁ ଅଛି। ଦୟାକରି ଫର୍ମ ଦିଅନ୍ତୁ ଓ କେଉଁ କାଗଜ ଦରକାର କୁହନ୍ତୁ।",
  },
  pre_matric: {
    hi: "नमस्ते। मुझे दिव्यांग छात्रवृत्ति के लिए आवेदन करना है। कृपया राष्ट्रीय छात्रवृत्ति पोर्टल पर आवेदन करने में मदद कीजिए।",
    en: "Hello. I want to apply for the scholarship for students with disabilities. Please help me apply on the National Scholarship Portal.",
    or: "ନମସ୍କାର। ମୋତେ ଦିବ୍ୟାଙ୍ଗ ଛାତ୍ରବୃତ୍ତି ପାଇଁ ଆବେଦନ କରିବାକୁ ଅଛି। ଦୟାକରି ଜାତୀୟ ଛାତ୍ରବୃତ୍ତି ପୋର୍ଟାଲରେ ଆବେଦନରେ ସାହାଯ୍ୟ କରନ୍ତୁ।",
  },
  pm_kisan: {
    hi: "नमस्ते। मुझे पीएम किसान के बारे में मदद चाहिए। कृपया मेरा पंजीकरण, ई-केवाईसी और आधार से बैंक खाते का जुड़ाव जाँचने में मदद कीजिए।",
    en: "Hello. I need help with PM-KISAN. Please help me check my registration, eKYC and whether my bank account is linked to Aadhaar.",
    or: "ନମସ୍କାର। ମୋତେ ପିଏମ କିଷାନ ବିଷୟରେ ସାହାଯ୍ୟ ଦରକାର। ଦୟାକରି ମୋର ପଞ୍ଜୀକରଣ, ଇ-କେୱାଇସି ଓ ଆଧାର ସହ ବ୍ୟାଙ୍କ ଖାତା ଯୋଡ଼ା ଯାଞ୍ଚ କରିବାରେ ସାହାଯ୍ୟ କରନ୍ତୁ।",
  },
  od_cm_kisan: {
    hi: "नमस्ते। मुझे सीएम-किसान योजना में पंजीकरण करना है। कृपया ऑनलाइन आवेदन करने में मदद कीजिए।",
    en: "Hello. I want to register for the CM-KISAN scheme. Please help me apply online.",
    or: "ନମସ୍କାର। ମୋତେ ସିଏମ-କିଷାନ ଯୋଜନାରେ ପଞ୍ଜୀକରଣ କରିବାକୁ ଅଛି। ଦୟାକରି ଅନଲାଇନ ଆବେଦନରେ ସାହାଯ୍ୟ କରନ୍ତୁ।",
  },
  pmfby: {
    hi: "नमस्ते। मुझे इस मौसम की फसल बीमा योजना में नाम लिखवाना है। कृपया आखिरी तारीख और ज़रूरी कागज़ बताइए।",
    en: "Hello. I want to enrol for crop insurance this season. Please tell me the last date and the papers needed.",
    or: "ନମସ୍କାର। ମୋତେ ଏହି ଋତୁର ଫସଲ ବୀମା ଯୋଜନାରେ ନାମ ଲେଖାଇବାକୁ ଅଛି। ଦୟାକରି ଶେଷ ତାରିଖ ଓ ଦରକାରୀ କାଗଜ କୁହନ୍ତୁ।",
  },
  kcc: {
    hi: "नमस्ते। मुझे किसान क्रेडिट कार्ड बनवाना है। कृपया फ़ॉर्म दीजिए और ज़रूरी कागज़ बताइए।",
    en: "Hello. I want to get a Kisan Credit Card. Please give me the form and tell me the papers needed.",
    or: "ନମସ୍କାର। ମୋତେ କିଷାନ କ୍ରେଡିଟ କାର୍ଡ କରିବାକୁ ଅଛି। ଦୟାକରି ଫର୍ମ ଦିଅନ୍ତୁ ଓ ଦରକାରୀ କାଗଜ କୁହନ୍ତୁ।",
  },
  pm_kmy: {
    hi: "नमस्ते। मुझे पीएम किसान मानधन पेंशन योजना में जुड़ना है। कृपया पंजीकरण करने में मदद कीजिए।",
    en: "Hello. I want to join the PM Kisan Maandhan pension scheme. Please help me register.",
    or: "ନମସ୍କାର। ମୋତେ ପିଏମ କିଷାନ ମାନଧନ ପେନସନ ଯୋଜନାରେ ଯୋଗ ଦେବାକୁ ଅଛି। ଦୟାକରି ପଞ୍ଜୀକରଣରେ ସାହାଯ୍ୟ କରନ୍ତୁ।",
  },
};
OFFICE_SCRIPTS.post_matric = OFFICE_SCRIPTS.pre_matric;

export function officeScript(schemeId: string | undefined, lang: Lang): string | undefined {
  return schemeId ? OFFICE_SCRIPTS[schemeId]?.[lang] : undefined;
}

export interface ChecklistStep {
  icon: string;
  text: string;
}

/** 1. keep papers ready · 2. go here · 3. say this — each can be replayed on its own. */
export function checklist(summary: Summary, lang: Lang): ChecklistStep[] {
  const L = (hi: string, en: string, or: string) => (lang === "hi" ? hi : lang === "or" ? or : en);
  const steps: ChecklistStep[] = [];
  if (summary.documents.length) {
    const names = summary.documents.map((d) => tr(d.info, lang)).join(", ");
    steps.push({ icon: "📄", text: L(`ये कागज़ तैयार रखें: ${names}।`, `Keep these papers ready: ${names}.`, `ଏହି କାଗଜ ପ୍ରସ୍ତୁତ ରଖନ୍ତୁ: ${names}।`) });
  }
  if (summary.nextStep) {
    const where = summary.nextStep.place ? `${summary.nextStep.where} (${summary.nextStep.place})` : summary.nextStep.where;
    steps.push({ icon: "📍", text: L(`यहाँ जाइए: ${where}।`, `Go to: ${where}.`, `ଏଠାକୁ ଯାଆନ୍ତୁ: ${where}।`) });
    const script = officeScript(summary.nextStep.schemeId, lang);
    if (script) steps.push({ icon: "🗣", text: L(`वहाँ यह बोलिए: ${script}`, `Say this there: ${script}`, `ସେଠାରେ ଏହା କୁହନ୍ତୁ: ${script}`) });
  }
  return steps;
}
