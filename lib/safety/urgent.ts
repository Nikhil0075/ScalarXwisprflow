/**
 * People in danger come first. These words are caught in code, before any question, search or AI model,
 * and answered with official free helplines only:
 *  - 14416 Tele MANAS, Ministry of Health (telemanas.mohfw.gov.in)
 *  - 181 women's helpline and 112 emergency (Ministry of Women and Child Development releases on pib.gov.in)
 * Phrases, not single words: "किसान ने आत्महत्या की, परिवार को मदद" is a benefits question.
 */
import type { Lang } from "../core/types";

export type Urgent = "self_harm" | "violence";

const SELF_HARM = [
  // Hindi
  /जीना\s+(ही\s+)?(नहीं|नही)\s+चाह/, /(नहीं|नही)\s+जीना\s+(चाह|है)/, /जीने\s+(का|की)\s+(मन|इच्छा)\s+(नहीं|नही)/, /(मर|मरना)\s+(जाना\s+)?चाहत/, /मर\s+जा(ऊँ|ऊं|ऊंगा|ऊँगा|ऊंगी|ऊँगी)/, /मरने\s+का\s+मन/,
  /(खुदकुशी|ख़ुदकुशी|आत्महत्या)\s+(कर\s+(लूँ|लूं|लूंगा|लूँगा|लूंगी|लूँगी)|करना|करने\s+(का|की)\s+(मन|सोच)|करूँ|करूं)/, /(अपनी\s+)?जान\s+दे\s+(दूँ|दूं|दूंगा|दूँगा|दूंगी|दूँगी)/, /ज़?िंदगी\s+खत्म\s+कर/, /ज़िंदगी\s+खत्म\s+कर/,
  // Hinglish
  /\bjeena\s+(hi\s+)?(nahi|nahin|nai)\s+(chah|hai)/, /\b(nahi|nahin)\s+jeena\b/, /\b(mar|marna)\s+(jana\s+)?chaht/, /\bmar\s+ja(u|oo|un|unga|ungi|aun)\b/, /\bmarne\s+ka\s+(man|mann)\b/,
  /\b(khudkushi|khudkhushi|aatmahatya|atmahatya|suicide)\s+(karna|karne|karu|karun|karunga|karungi|kar\s+lu|kar\s+lun|kar\s+lunga|kar\s+lungi)\b/, /\bjaan\s+de\s+(du|dun|dunga|dungi|doon)\b/,
  // English
  /\b(kill|hurt|harm)\s+myself\b/, /\b(want|going|like)\s+to\s+(die|end\s+(my|it)\b)/, /\bend\s+my\s+life\b/, /\b(don'?t|do\s+not|not)\s+want\s+to\s+(live|be\s+alive)\b/, /\bcommit\s+suicide\b/, /\bi\s+(am|feel)\s+suicidal\b/,
  // Odia
  /ବଞ୍ଚିବାକୁ\s+(ଚାହୁଁ|ଇଚ୍ଛା\s+ନା)/, /ମରି\s*ଯିବି/, /ମରିବାକୁ\s+(ଚାହୁଁ|ଇଚ୍ଛା)/, /ଆତ୍ମହତ୍ୟା\s+କରି(ବି|ବାକୁ)/,
];

const VIOLENCE = [
  // Hindi: someone hits / beats me or her
  /(मुझे|मुझको|हमें|उसे|उसको|बेटी\s+को|बहन\s+को|माँ\s+को|पत्नी\s+को)(\s+\S+){0,3}\s+(मारत|पीटत|मारते-पीटते|मारा\s|पीटा)/, /(पति|ससुराल|सास|ससुर|घरवाले|बेटा|भाई)(\s+\S+){0,4}\s+(मारता|मारते|मारती|पीटता|पीटते|पीटती)/,
  /मार\s*-?\s*पीट/, /घरेलू\s+हिंसा/, /(मेरे|उसके)\s+साथ\s+(गलत\s+काम|ज़?बरदस्ती|ज़बरदस्ती)/, /बलात्कार/, /जान\s+से\s+मारने\s+की\s+धमकी/,
  // Hinglish
  /\b(mujhe|mujhko|hume|usko|use)(\s+\S+){0,3}\s+(maarta|marta|maarte|marte|maarti|marti|peetta|pitta|peette|pitte)\b(?!\s+(hua|hue))/, /\b(pati|sasural|saas|sasur|gharwale)(\s+\S+){0,4}\s+(maarta|marta|maarte|marte|maarti|peetta|pitta|peette|pitte)\b/,
  /\bma+r\s*-?\s*pe?i?e?t\b/, /\bgharelu\s+hinsa\b/, /\bbalatkar\b/,
  // English
  /\b(husband|father|brother|son|in-?laws?|he|they)\s+(is\s+|are\s+|keeps?\s+)?(hits?|hitting|beats?|beating|hurts?|abus(es|ing))\s+(me|her|us)\b/, /\bdomestic\s+(violence|abuse)\b/, /\b(raped|sexually\s+assaulted)\b/, /\bthreaten(s|ed|ing)?\s+to\s+kill\b/,
  // Odia
  /ମା(ଡ଼|ଡ଼)\s*ମା(ରୁ|ର)/, /(ମୋତେ|ମତେ|ତାଙ୍କୁ)(\s+\S+){0,3}\s+(ମାରୁ|ମାରନ୍ତି|ପିଟୁ|ପିଟନ୍ତି)/, /ଘରୋଇ\s+ହିଂସା/, /ବଳାତ୍କାର/,
].map((re) => new RegExp(re.source.normalize("NFC"), "u"));

const SELF_HARM_RE = SELF_HARM.map((re) => new RegExp(re.source.normalize("NFC"), "u"));

/** Is the person (or someone with them) in danger? Self-harm is checked first. */
export function detectUrgent(text: string): Urgent | undefined {
  const t = text.normalize("NFC").toLowerCase().replace(/[’`]/g, "'").replace(/[।,.!?;:"]/g, " ").replace(/\s+/g, " ");
  if (SELF_HARM_RE.some((re) => re.test(t))) return "self_harm";
  if (VIOLENCE.some((re) => re.test(t))) return "violence";
  return undefined;
}

/**
 * Words that may be the start of something private ("my husband hits…"). While a person is still speaking we
 * can't know how the sentence ends and someone may be looking at the phone, so from here on the live words
 * are not shown. The finished sentence appears as usual when it was nothing of the kind.
 */
const MAYBE_PRIVATE =
  /पति|ससुर|सास(?![ऀ-ॿ])|घरवाल|मार|पीट|जीन[ाे]|मर(?![ऀ-ॿ])|मर(न|\s*जा)|जान\s+(से|दे|ले)|ज़?िंदगी|हिंसा|ज़?बर(दस्ती|न)|गलत\s+काम|बलात्कार|ख़?ुदकुशी|आत्महत्या|धमक|छेड़|\b(pati|husband|sasur\w*|saas|in-?laws?|ma+r\w{0,4}|pe?i?e?t(ta|te|ti|na)|jeen[ae]|marn?a|jaan|khud?kushi|a+tmahatya|suicid\w*|kill\w*|die|dying|hit(s|ting)?|beat\w*|hurt\w*|abus\w*|rape\w*|violen\w*|myself|zabardasti|dhamk\w*)\b|ସ୍ୱାମୀ|ଶାଶୁ|ଶ୍ୱଶୁର|ମାର|ମାଡ|ପିଟ|ବଞ୍ଚିବା|ମରି|ହିଂସା|ବଳାତ୍କାର|ଆତ୍ମହତ୍ୟା/iu;
const MAYBE_PRIVATE_RE = new RegExp(MAYBE_PRIVATE.source.normalize("NFC"), "iu");
/** Digits as they come in: an Aadhaar number is not whole until its last digit, so hide any long run early. */
const LIVE_NUMBER = /[0-9०-९୦-୯](?:[\s-]{0,2}[0-9०-९୦-୯]){6,}/gu;

/** The words to show while the person is still speaking ("•••" = heard, not shown). */
export function liveWords(text: string): string {
  const t = text.normalize("NFC");
  return MAYBE_PRIVATE_RE.test(t) ? "•••" : t.replace(LIVE_NUMBER, "••••");
}

export interface UrgentHelp {
  /** Spoken and shown. Numbers are spaced so they are read digit by digit. */
  say: Record<Lang, string>;
  calls: { number: string; label: Record<Lang, string> }[];
}

const EMERGENCY = { number: "112", label: { hi: "पुलिस / एम्बुलेंस", en: "Police / ambulance", or: "ପୋଲିସ / ଆମ୍ବୁଲାନ୍ସ" } };

export const URGENT_HELP: Record<Urgent, UrgentHelp> = {
  self_harm: {
    say: {
      hi: "आपने बताया, यह अच्छा किया। आप अकेले नहीं हैं। अभी 1 4 4 1 6 पर फ़ोन कीजिए, यह सरकारी और मुफ़्त है, और वहाँ कोई आपकी बात सुनेगा। जान का खतरा हो तो 1 1 2 पर फ़ोन कीजिए। अपने पास किसी भरोसे वाले को बुला लीजिए।",
      en: "I'm glad you told me. You are not alone. Please call 1 4 4 1 6 now. It is a free government helpline, and someone there will listen to you. If your life is in danger, call 1 1 2. Please ask someone you trust to stay with you.",
      or: "ଆପଣ କହିଲେ, ଭଲ କଲେ। ଆପଣ ଏକା ନୁହଁନ୍ତି। ଏବେ 1 4 4 1 6 କୁ ଫୋନ କରନ୍ତୁ, ଏହା ସରକାରୀ ଓ ମାଗଣା, ସେଠାରେ କେହି ଆପଣଙ୍କ କଥା ଶୁଣିବେ। ଜୀବନ ବିପଦରେ ଥିଲେ 1 1 2 କୁ ଫୋନ କରନ୍ତୁ। ନିଜ ପାଖକୁ ଜଣେ ଭରସାଯୋଗ୍ୟ ଲୋକଙ୍କୁ ଡାକନ୍ତୁ।",
    },
    calls: [{ number: "14416", label: { hi: "मन की बात सुनने वाली हेल्पलाइन", en: "Someone to talk to", or: "ମନକଥା ଶୁଣିବା ହେଲ୍ପଲାଇନ" } }, EMERGENCY],
  },
  violence: {
    say: {
      hi: "यह गलत है, और इसमें आपकी गलती नहीं है। अभी खतरा हो तो 1 1 2 पर फ़ोन कीजिए। महिला हेल्पलाइन 1 8 1 दिन-रात मुफ़्त मदद करती है। वन स्टॉप सेंटर में रुकने की जगह, पुलिस और कानूनी मदद भी मिलती है।",
      en: "This is wrong, and it is not your fault. If you are in danger now, call 1 1 2. The women's helpline, 1 8 1, is free, day and night. One Stop Centres also help with shelter, police and legal aid.",
      or: "ଏହା ଭୁଲ, ଏବଂ ଏଥିରେ ଆପଣଙ୍କ ଦୋଷ ନାହିଁ। ଏବେ ବିପଦ ଥିଲେ 1 1 2 କୁ ଫୋନ କରନ୍ତୁ। ମହିଳା ହେଲ୍ପଲାଇନ 1 8 1 ଦିନରାତି ମାଗଣାରେ ସାହାଯ୍ୟ କରେ। ୱାନ୍ ଷ୍ଟପ୍ ସେଣ୍ଟରରେ ରହିବା ଜାଗା, ପୋଲିସ ଓ ଆଇନ ସାହାଯ୍ୟ ମଧ୍ୟ ମିଳେ।",
    },
    calls: [{ number: "181", label: { hi: "महिला हेल्पलाइन", en: "Women's helpline", or: "ମହିଳା ହେଲ୍ପଲାଇନ" } }, EMERGENCY],
  },
};
