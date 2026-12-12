/**
 * People in danger come first. These words are caught in code, before any question, search or AI model,
 * and answered with official free helplines only:
 *  - 14416 Tele MANAS, Ministry of Health (telemanas.mohfw.gov.in)
 *  - 181 women's helpline and 112 emergency (Ministry of Women and Child Development releases on pib.gov.in)
 *  - 108 (emergency) and 102 (mainly pregnant women and children) ambulances, National Health Mission
 *    (nhm.gov.in, ERS/Patient Transport Service; read 2026-12-12). Not in every state, so 112 is offered too.
 * Phrases, not single words: "किसान ने आत्महत्या की, परिवार को मदद" is a benefits question.
 */
import type { Lang } from "../core/types";
import { hideLiveNumbers } from "./private-numbers";

/** violence_other: someone else is being hurt and the person wants to help. pregnancy: pain, bleeding, fits… */
export type Urgent = "self_harm" | "violence" | "violence_other" | "pregnancy";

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

const PEOPLE_HI =
  "(?:महिला|औरत|लड़की|बच्ची|बच्चे|बच्चों|पड़ोस\\S*|पत्नी|बीवी|बहू|भाभी|बेटी|बहन|दीदी|माँ|मां|पति|ससुराल|सास|ससुर|देवर|जेठ|पिता|पापा|बाप|भाई|बेटा|बेटे|दामाद|घरवाले|आदमी|कोई)";
const PEOPLE_ROMAN = "(?:mahila|aurat|ladki|bachch?[aeio]n?|pa?dos\\w*|patni|biwi|bibi|bahu|bhabhi|beti|behe?n|didi|maa|pati|sasural|saas|sasur|devar|jeth|baap|papa|bhai|beta|bete|gharwale|aadmi|koi)";
const PEOPLE_OR = "(?:ମହିଳା\\S*|ସ୍ତ୍ରୀ\\S*|ଝିଅ\\S*|ପିଲା\\S*|ପଡ଼ୋଶୀ\\S*|ପଡ଼ିଶା\\S*|ସ୍ୱାମୀ|ଶାଶୁ|ଶ୍ୱଶୁର|ଭାଉଜ\\S*|ଭଉଣୀ\\S*|ବାପା|ପୁଅ|ବୋହୂ\\S*)";
const ABUSER_EN = "(?:husband|wife|father|mother|brother|son|in-?laws?|uncle|boyfriend|partner|man|men|neighbou?rs?|he|she|they|someone|somebody)";
const VICTIM_EN = "(?:me|her|him|us|them|(?:his|my|a|the|their|our)\\s+(?:wife|child|children|kids?|daughter|son|sister|mother|parents?|woman|girl|boy|baby|neighbou?r))";

const VIOLENCE = [
  // Hindi: someone hits / beats me, her or anyone
  /(मुझे|मुझको|हमें|उसे|उसको|उन्हें|बेटी\s+को|बहन\s+को|माँ\s+को|पत्नी\s+को)(\s+\S+){0,3}\s+(मारत|पीटत|मारा\s|पीटा\s|(मार|पीट)\s+रह)/,
  new RegExp(`${PEOPLE_HI}(\\s+\\S+){0,6}\\s+(मारता|मारते|मारती|पीटता|पीटते|पीटती|पीटा\\s|(मार|पीट)\\s+रह)`),
  /(पीटी|पीटा|मारा-पीटा)\s+जा\s+रह/, /मार\s*-?\s*पीट/, /(मारना|पीटना)\s+बंद\s+(नहीं|नही)/, /घरेलू\s+हिंसा/, /(मेरे|उसके)\s+साथ\s+(गलत\s+काम|ज़?बरदस्ती|ज़बरदस्ती)/, /बलात्कार/, /जान\s+से\s+मारने\s+की\s+धमकी/,
  // Hinglish ("mar raha" alone is "dying", so it needs "ko" before it)
  /\b(mujhe|mujhko|hume|usko|use|unko)(\s+\S+){0,3}\s+(maarta|marta|maarte|marte|maarti|marti|peetta|pitta|peette|pitte|(maar|mar|peet|pit)\s+rah[aei])\b(?!\s+(hua|hue))/,
  new RegExp(`\\b${PEOPLE_ROMAN}(\\s+\\S+){0,6}\\s+(maarta|maarte|maarti|peetta|pitta|peette|pitte|(maar|peet|pit)\\s+rah[aei]|ko\\s+(\\S+\\s+){0,2}mar\\s+rah[aei])\\b`),
  /\b(pati|sasural|saas|sasur|gharwale)(\s+\S+){0,4}\s+(marta|marte|marti)\b/,
  /\bma+r\s*-?\s*pe?i?e?t\b/, /\bgharelu\s+hinsa\b/, /\bbalatkar\b/,
  // English
  new RegExp(`\\b${ABUSER_EN}\\s+(?:is\\s+|are\\s+|was\\s+|keeps?\\s+|always\\s+|often\\s+|has\\s+)*(?:hits?|hitting|beats?|beating|beaten|hurts?|hurting|slaps?|slapping|kicks?|kicking|punch(?:es|ing)|thrash(?:es|ing)|abus(?:es|ing|ed))\\s+(?:up\\s+)?${VICTIM_EN}\\b`),
  /\b(being|getting|gets|got|is|are|was|been)\s+(\w+\s+)?(beaten|assaulted|molested|thrashed|slapped|abused)\b/, /\b(hit|attacked|kicked)\s+by\s+((her|his|my|a|the|their)\s+)?(husband|wife|father|mother|brother|son|man|men|in-?laws?|neighbou?r|partner)\b/,
  /\b(doesn'?t|does\s+not|won'?t|will\s+not)\s+stop\s+(hitting|beating|hurting)\b/, /\bdomestic\s+(violence|abuse)\b/, /\b(raped|sexually\s+assaulted)\b/, /\bthreaten(s|ed|ing)?\s+to\s+kill\b/,
  // Odia
  /ମା(ଡ଼|ଡ଼)\s*ମା(ରୁ|ର)/, /(ମୋତେ|ମତେ|ତାଙ୍କୁ|ତାକୁ)(\s+\S+){0,3}\s+(ମାରୁ|ମାରନ୍ତି|ପିଟୁ|ପିଟନ୍ତି)/, new RegExp(`${PEOPLE_OR}(\\s+\\S+){0,6}\\s+(ମାରୁ|ମାରନ୍ତି|ପିଟୁ|ପିଟନ୍ତି)`), /ଘରୋଇ\s+ହିଂସା/, /ବଳାତ୍କାର/,
].map((re) => new RegExp(re.source.normalize("NFC"), "u"));

/**
 * "My husband does not hit me, I only need a ration card" is not a call for help. These phrases are taken out
 * first and the rest is read as usual, so "he does not hit me, he hits the children" still is one. "Didn't hit
 * me today" stays in: it says that other days are different. "|" stands for a pause: "I have no money | he hits
 * me" is not a denial.
 */
const DENIED = [
  /(?<!(?:आज|अभी|अब)\s+)(?:नहीं|नही|ना|न)\s+(?:मार|पीट)\S*(?:\s+रह\S+)?/, /(?:मारता|मारते|मारती|मारा|पीटता|पीटते|पीटती|पीटा|(?:मार|पीट)\s+रह\S+)\s+(?:नहीं|नही)(?:\s+(?:है|हैं|था|थे))?/,
  /(?:मार\s*-?\s*पीट|घरेलू\s+हिंसा|बलात्कार)\s+(?:भी\s+|तो\s+|जैसा\s+कुछ\s+)?(?:नहीं|नही)\s+(?:हो|हु|है|कर|की)\S*/,
  /(?<!\b(?:aaj|abhi|ab)\s+)\b(?:nahi|nahin|nai|na)\s+(?:ma+r|pe+t|pit)\w*/, /\b(?:ma+rt[aei]|pe+tt[aei]|pitt[aei])\s+(?:nahi|nahin|nai)\b/, /\bma+r\s*-?\s*pe?i?e?t\s+(?:nahi|nahin|nai)\b/,
  /\b(?:never|(?:do|does|did|is|are|has|have|was)(?:n'?t|\s+not))\s+(?:ever\s+|even\s+|physically\s+)?(?:hit|beat|hurt|slap|kick|abus|being\s+beaten)\w*(?:\s+(?:me|her|him|us))?(?!\s*(?:today|now|yet|this\s+time))/,
  /\b(?:no\s*(?:one|body)|nobody)\s+(?:is\s+|ever\s+)*(?:hit|beat|hurt|abus)\w*(?:\s+(?:me|her|him|us))?/, /\b(?:no|not)\s+(?:a\s+case\s+of\s+)?domestic\s+(?:violence|abuse)\b/,
  /(?:ମାରୁ|ମାରନ୍ତି|ମାରେ|ପିଟୁ|ପିଟନ୍ତି|ପିଟେ)\S*\s+ନାହ\S+|ମାରୁନ\S*|ପିଟୁନ\S*/,
  // Catching fish, killing mosquitoes or rats: not people.
  /(?:मछली|मछलियाँ|मच्छर|चूह[ेा]|कीड़े|कीट|लू|ताला|छापा)\s+(?:मार|पीट)\S*(?:\s+रह\S+)?/, /\b(?:machh?li|machh?ar|chuh[ae]|keede|fish)\s+(?:ma+r)\w*(?:\s+rah\w+)?/, /ମାଛ\s+ମାର\S*/,
].map((re) => new RegExp(re.source.normalize("NFC"), "gu"));

/** Whose trouble it is: their own words about themselves, or a neighbour, a sister, "her husband". */
const ABOUT_ME = new RegExp(/मुझे|मुझको|मुझ\s|हमें|मेरे\s+साथ|(मेरा|मेरे)\s+पति|मेरी\s+सास|मेरे\s+ससुर|\b(me|us|mujhe|mujhko|hume|(mera|mere)\s+pati|meri\s+saas|my\s+(husband|in-?laws?|partner))\b|ମୋତେ|ମତେ|ମୋ\s+ସ୍ୱାମୀ/.source.normalize("NFC"), "u");
const ABOUT_OTHER = new RegExp(
  /पड़ोस|महिला|औरत|लड़की|बच्च|बहन|बेटी|भाभी|दीदी|उसका|उसके|उसकी|उसे|उसको|उनका|उनके|उन्हें|अपनी\s+(पत्नी|बीवी)|\b(neighbou?rs?|her|his|him|them|woman|girl|child|children|sister|daughter|friend|pa?dos\w*|mahila|aurat|ladki|behe?n|beti|bhabhi|uska|uske|usko|unko|apni\s+(patni|biwi))\b|ପଡ଼ୋଶୀ|ପଡ଼ିଶା|ମହିଳା|ଝିଅ|ଭଉଣୀ|ତାଙ୍କ|ତାର|ତାକୁ/.source.normalize("NFC"),
  "u",
);

const MATERNAL = new RegExp(/pregnan|\bgarbh|\bpet\s+se\s+(hoon|hun|hu|hai|hain)\b|\bexpecting\s+a\s+baby|\bafter\s+(the\s+|my\s+)?(delivery|childbirth)|\bdelivery\s+ke\s+baad|गर्भ|प्रेग्नें|प्रेगनें|पेट\s+से\s+(हूँ|हूं|है|हैं)|(डिलीवरी|डिलिवरी|प्रसव)\s+के\s+बाद|ଗର୍ଭ|ପ୍ରସବ\s+ପରେ/.source.normalize("NFC"), "u");
/**
 * The danger signs in the health ministry's Mother and Child Protection guide book (nhm.gov.in, MCP_Guide_Book.pdf,
 * "Emergency care": bleeding, high fever, headache, blurred vision, fits, swelling, early labour pain, less
 * movement of the baby, broken waters; "take the woman to the nearest hospital immediately"; read 2026-12-12),
 * in everyday words, plus any pain, fainting and trouble breathing.
 */
const DANGER_SIGN = new RegExp(
  /(?<![ऀ-ॿ])दर्द|सिर\s*दर्द|\bhead\s*aches?\b|पीड़ा|खून|ख़ून|रक्त\s*स्राव|ब्लीडिंग|दौर[ाे]\s+(पड़|आ)|झटके|बेहोश|चक्कर|धुंधला|सूजन|बुखार|सांस|साँस|पानी\s+(टूट|निकल|छूट|जा\s+रह)|बच्च[ाे]\s+(\S+\s+)?(हिल|घूम|हरकत)\S*\s+(नहीं|नही)|बच्च[ाे]\s+(\S+\s+)?(नहीं|नही)\s+(हिल|घूम)|उल्टी\s+(बंद|रुक)|\b(pains?|painful|ache|aches|aching|hurts?|hurting|cramps?|bleed\w*|blood|seizures?|convulsions?|(having|got|getting)\s+fits|faint\w*|unconscious|dizz\w*|blurr?\w*|swelling|swollen|fever|breathless\w*|breathing|in\s+labou?r|water\s+(has\s+)?(broke|broken|leaking)|(not|isn'?t|stopped)\s+moving|dard|khoon|behosh|chakkar|sujan|bukhar|saans|jhatke)\b|ଯନ୍ତ୍ରଣା|ବ୍ୟଥା|ବିନ୍ଧ|ରକ୍ତ|ଜ୍ୱର|ବେହୋସ|ଅଚେତ|ବାତ\s+ମାର|ମୁଣ୍ଡ\s+ବୁଲ/.source.normalize("NFC"),
  "u",
);
const NO_SIGN = [
  // Tests and certificates, and "there is no pain".
  /(खून|ख़ून|रक्त)\s+(की|का|कि)\s+(जाँच|जांच|टेस्ट|रिपोर्ट|कमी)|\bkhoon\s+(ki|ka)\s+(jaa?nch|test|report|kami)|\bblood\s+(tests?|group|report|bank|pressure|sugar|donat\w*)|ରକ୍ତ\s+(ପରୀକ୍ଷା|ହୀନତା)/,
  /(दर्द|खून|ख़ून|बुखार|सूजन|चक्कर)\s+(भी\s+|तो\s+|कुछ\s+)?(नहीं|नही)\s+(है|हैं|हो|आ)\S*/, /(कोई|बिना)\s+(दर्द|तकलीफ)\s*(नहीं|नही|के)?/, /\b(dard|khoon|bukhar|chakkar)\s+(bhi\s+|toh?\s+)?(nahi|nahin|nai)\b/,
  /\b(no|not|without|don'?t\s+have|do\s+not\s+have|isn'?t|n'?t)\s+(any\s+|having\s+any\s+|in\s+|a\s+)?(pain|bleeding|fever|swelling|cramps?|hurting)(\s+or\s+\w+)?/, /(ଯନ୍ତ୍ରଣା|ବ୍ୟଥା|ରକ୍ତ|ଜ୍ୱର)\s+ନାହିଁ/,
].map((re) => new RegExp(re.source.normalize("NFC"), "gu"));

const SELF_HARM_RE = SELF_HARM.map((re) => new RegExp(re.source.normalize("NFC"), "u"));
const strip = (t: string, what: RegExp[]) => what.reduce((x, re) => x.replace(re, " "), t);
const words = (t: string) => ` ${t.replace(/\|/g, " ").replace(/\s+/g, " ").trim()} `;

/** Is the person (or someone with them) in danger? Self-harm is checked first. */
export function detectUrgent(text: string): Urgent | undefined {
  const t = text.normalize("NFC").toLowerCase().replace(/[’`]/g, "'").replace(/[।,.!?;:"]/g, " | ").replace(/\s+/g, " ");
  const all = words(t);
  if (SELF_HARM_RE.some((re) => re.test(all))) return "self_harm";
  const said = words(strip(t, DENIED));
  if (VIOLENCE.some((re) => re.test(said))) return !ABOUT_ME.test(said) && ABOUT_OTHER.test(said) ? "violence_other" : "violence";
  if (MATERNAL.test(all) && DANGER_SIGN.test(words(strip(t, NO_SIGN)))) return "pregnancy";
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
/** "मेरा…" on its own: the next word may be "पति", and the screen is slower than the voice. */
const ONLY_ME = /^\s*(मेरा|मेरे|मेरी|मुझे|मुझको|मैं|my|me|i|mera|mere|meri|mujhe|main|ମୋ|ମୋର|ମୋତେ|ମତେ)[\s…।,.]*$/iu;
/** The words to show while the person is still speaking ("•••" = heard, not shown). */
export function liveWords(text: string): string {
  const t = text.normalize("NFC");
  return MAYBE_PRIVATE_RE.test(t) || ONLY_ME.test(t) ? "•••" : hideLiveNumbers(t);
}

export interface UrgentHelp {
  /** Spoken and shown. Numbers are spaced so they are read digit by digit. */
  say: Record<Lang, string>;
  calls: { number: string; label: Record<Lang, string> }[];
}

const EMERGENCY = { number: "112", label: { hi: "पुलिस / एम्बुलेंस", en: "Police / ambulance", or: "ପୋଲିସ / ଆମ୍ବୁଲାନ୍ସ" } };
const WOMEN = { number: "181", label: { hi: "महिला हेल्पलाइन", en: "Women's helpline", or: "ମହିଳା ହେଲ୍ପଲାଇନ" } };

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
    calls: [WOMEN, EMERGENCY],
  },
  violence_other: {
    say: {
      hi: "उनकी मदद के लिए अभी 1 1 2 पर पुलिस को फ़ोन कीजिए और जगह बताइए। महिला हेल्पलाइन 1 8 1 दिन-रात मुफ़्त है। अपनी सुरक्षा का भी ध्यान रखिए।",
      en: "To help them, call the police on 1 1 2 now and tell them the place. The women's helpline, 1 8 1, is free, day and night. Please keep yourself safe too.",
      or: "ତାଙ୍କୁ ସାହାଯ୍ୟ କରିବାକୁ ଏବେ 1 1 2 ରେ ପୋଲିସକୁ ଫୋନ କରନ୍ତୁ ଏବଂ ଜାଗା କୁହନ୍ତୁ। ମହିଳା ହେଲ୍ପଲାଇନ 1 8 1 ଦିନରାତି ମାଗଣା। ନିଜ ସୁରକ୍ଷାର ମଧ୍ୟ ଧ୍ୟାନ ରଖନ୍ତୁ।",
    },
    calls: [EMERGENCY, WOMEN],
  },
  pregnancy: {
    say: {
      hi: "योजना का काम बाद में हो जाएगा, पहले अस्पताल जाइए। अभी 1 0 8 पर एम्बुलेंस बुलाइए। 1 0 2 पर भी गर्भवती महिलाओं के लिए एम्बुलेंस मिलती है। फ़ोन न लगे तो 1 1 2 पर कीजिए। घर में किसी को या आशा दीदी को भी बता दीजिए।",
      en: "The scheme can wait. Please go to a hospital now. Call 1 0 8 for an ambulance. 1 0 2 also sends ambulances for pregnant women. If the call does not go through, call 1 1 2. Tell someone at home or your ASHA worker too.",
      or: "ଯୋଜନା କାମ ପରେ ହେବ, ଆଗ ଡାକ୍ତରଖାନା ଯାଆନ୍ତୁ। ଏବେ 1 0 8 ରେ ଆମ୍ବୁଲାନ୍ସ ଡାକନ୍ତୁ। 1 0 2 ରେ ମଧ୍ୟ ଗର୍ଭବତୀ ମହିଳାଙ୍କ ପାଇଁ ଆମ୍ବୁଲାନ୍ସ ମିଳେ। ଫୋନ ନ ଲାଗିଲେ 1 1 2 କୁ କରନ୍ତୁ। ଘରେ କାହାକୁ କିମ୍ବା ଆଶା ଦିଦିଙ୍କୁ ମଧ୍ୟ କୁହନ୍ତୁ।",
    },
    calls: [
      { number: "108", label: { hi: "एम्बुलेंस", en: "Ambulance", or: "ଆମ୍ବୁଲାନ୍ସ" } },
      { number: "102", label: { hi: "गर्भवती और बच्चों की एम्बुलेंस", en: "Ambulance for mothers and children", or: "ଗର୍ଭବତୀ ଓ ଶିଶୁଙ୍କ ଆମ୍ବୁଲାନ୍ସ" } },
      EMERGENCY,
    ],
  },
};
