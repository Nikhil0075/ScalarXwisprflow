/**
 * Answers that turn on one condition ("the second child is a boy", "my daughter is eleven", "the Tarun loan is
 * not repaid yet"). Each condition is written on the scheme's card, from its official page; here it is applied to
 * what the person said, so the answer is a clear yes or no and never the general line. No AI.
 */
import { findNumbers, tokenize } from "./normalize";
import type { Lang } from "./types";

const nfc = (re: RegExp) => new RegExp(re.source.normalize("NFC"), re.flags);
const L = (hi: string, en: string, or: string): Record<Lang, string> => ({ hi, en, or });

const TARUN = nfc(/तरुण|तरूण|\btarun\b|ତରୁଣ|(20|बीस|twenty|\bbees|କୋଡ଼ିଏ)\s*(लाख|lakh|lac|ଲକ୍ଷ)/i);
const UNPAID = nfc(/बाकी|बाक़ी|बकाया|चल\s+रहा|(नहीं|नही)\s+चुक|चुका\S*\s+(नहीं|नही)|\b(baa?ki|bakaya|pending|outstanding|unpaid|still\s+paying|running|not\s+(yet\s+)?(re)?paid|(haven'?t|have\s+not)\s+(yet\s+)?(re)?paid|(nahi|nahin)\s+chuk\w*)\b|ବାକି|ସୁଝିନ|ଶୁଝିନ/i);
const REPAID = nfc(/चुका\s*(दिया|दी|चुक)|चुक\s+गया|\b(repaid|paid\s+(it\s+)?(back|off)|chuka\s+(diya|di|chuk\w*))\b|ସୁଝି\s*ସାରି|ଶୁଝି\s*ସାରି|ସୁଝିଦେଇ/i);
const SECOND = nfc(/दूसर[ाेी]|दुसर[ाेी]|\b(second|2nd|doosr[aei]|dusr[aei])\b|ଦ୍ୱିତୀୟ|ଦ୍ଵିତୀୟ/i);
const THIRD = nfc(/तीसर|चौथ|\b(third|3rd|fourth|teesr[aei]|tisr[aei])\b|ତୃତୀୟ/i);
const BOY = nfc(/बेटा|बेटे|लड़का|लड़के|\b(son|boy|beta|bete|ladka|ladke)\b|ପୁଅ/i);
const GIRL = nfc(/बेटी|लड़की|बिटिया|बच्ची|\b(daughter|girl|beti|ladki|bachchi)\b|ଝିଅ/i);
const YEARS = nfc(/साल|वर्ष|उम्र|\b(years?|yrs?|age|aged|old|saal|sal|varsh|umar|umr)\b|ବର୍ଷ|ବୟସ/i);
const I_AM = /\b(i\s+am|i'm|he\s+is|she\s+is)\s+\d/i;
/** "Under ten", "after 60": a limit they ask about, not somebody's age. */
const A_LIMIT = nfc(/से\s+(कम|ज़?्यादा|ऊपर|नीचे|पहले)|के\s+बाद|तक|कितन|\b(under|below|above|over|less|more|after|before|until|till|how\s+(much|many|old)|se\s+(kam|zyada|upar|pehle)|ke\s+baad|tak|kitn\w*)\b|ରୁ\s+(କମ|ଅଧିକ)|ପରେ|କେତେ/i);

/** The one age in the sentence, when it is clearly someone's age. */
function ageSaid(t: string): number | undefined {
  if (A_LIMIT.test(t) || !(YEARS.test(t) || I_AM.test(t))) return undefined;
  const n = findNumbers(tokenize(t)).map((p) => p.value);
  return n.length === 1 && Number.isInteger(n[0]) && n[0] > 0 && n[0] < 110 ? n[0] : undefined;
}

const RULES: Record<string, (t: string) => Record<Lang, string> | undefined> = {
  mudra(t) {
    if (!TARUN.test(t)) return undefined;
    if (UNPAID.test(t))
      return L(
        "अभी नहीं। ₹20 लाख तक का मुद्रा लोन उन्हीं के लिए है, जिन्होंने तरुण लोन लेकर चुका दिया है। पहले तरुण लोन पूरा चुकाइए, फिर बैंक से पूछिए।",
        "Not yet. A Mudra loan of up to ₹20 lakh is only for those who took a Tarun loan and repaid it. Finish repaying the Tarun loan first, then ask the bank.",
        "ଏବେ ନୁହେଁ। ₹20 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ମୁଦ୍ରା ଋଣ କେବଳ ସେମାନଙ୍କ ପାଇଁ, ଯେଉଁମାନେ ତରୁଣ ଋଣ ନେଇ ସୁଝି ଦେଇଛନ୍ତି। ଆଗ ତରୁଣ ଋଣ ପୂରା ସୁଝନ୍ତୁ, ତାପରେ ବ୍ୟାଙ୍କରେ ପଚାରନ୍ତୁ।",
      );
    if (REPAID.test(t))
      return L(
        "हाँ, माँग सकते हैं। तरुण लोन लेकर चुका देने वालों के लिए मुद्रा लोन ₹20 लाख तक है। मंज़ूरी बैंक देता है।",
        "Yes, you can ask for it. For those who took a Tarun loan and repaid it, the Mudra loan goes up to ₹20 lakh. The bank decides.",
        "ହଁ, ମାଗିପାରିବେ। ଯେଉଁମାନେ ତରୁଣ ଋଣ ନେଇ ସୁଝି ଦେଇଛନ୍ତି, ସେମାନଙ୍କ ପାଇଁ ମୁଦ୍ରା ଋଣ ₹20 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ। ମଞ୍ଜୁରୀ ବ୍ୟାଙ୍କ ଦିଏ।",
      );
    return L(
      "मुद्रा लोन ₹10 लाख तक मिलता है। ₹20 लाख तक सिर्फ़ उन्हें, जिन्होंने पहले तरुण लोन लेकर चुका दिया है।",
      "A Mudra loan goes up to ₹10 lakh. Up to ₹20 lakh is only for those who already took a Tarun loan and repaid it.",
      "ମୁଦ୍ରା ଋଣ ₹10 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ମିଳେ। ₹20 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ କେବଳ ସେମାନଙ୍କୁ, ଯେଉଁମାନେ ଆଗରୁ ତରୁଣ ଋଣ ନେଇ ସୁଝି ଦେଇଛନ୍ତି।",
    );
  },
  pmmvy(t) {
    if (!SECOND.test(t) || THIRD.test(t) || BOY.test(t) === GIRL.test(t)) return undefined;
    if (BOY.test(t))
      return L(
        "नहीं। मातृ वंदना योजना में दूसरे बच्चे पर ₹6,000 तभी मिलते हैं, जब वह बेटी हो। पहले बच्चे पर ₹5,000 मिलते हैं।",
        "No. In the Matru Vandana scheme, the ₹6,000 for a second child is only if she is a girl. For the first child it is ₹5,000.",
        "ନା। ମାତୃ ବନ୍ଦନା ଯୋଜନାରେ ଦ୍ୱିତୀୟ ସନ୍ତାନ ପାଇଁ ₹6,000 କେବଳ ଝିଅ ହେଲେ ମିଳେ। ପ୍ରଥମ ସନ୍ତାନ ପାଇଁ ₹5,000 ମିଳେ।",
      );
    return L(
      "हाँ। मातृ वंदना योजना में दूसरा बच्चा बेटी हो, तो ₹6,000 मिलते हैं।",
      "Yes. In the Matru Vandana scheme, a second child who is a girl gets ₹6,000.",
      "ହଁ। ମାତୃ ବନ୍ଦନା ଯୋଜନାରେ ଦ୍ୱିତୀୟ ସନ୍ତାନ ଝିଅ ହେଲେ ₹6,000 ମିଳେ।",
    );
  },
  or_mamata_pmmvy(t) {
    if (THIRD.test(t) || BOY.test(t) === GIRL.test(t)) return undefined;
    return GIRL.test(t)
      ? L(
          "ओडिशा की ममता योजना में बेटी होने पर ₹12,000 मिलते हैं। यह पहले और दूसरे बच्चे के लिए है।",
          "In Odisha's Mamata scheme you get ₹12,000 when a girl is born. It is for the first and second child.",
          "ଓଡ଼ିଶାର ମମତା ଯୋଜନାରେ ଝିଅ ହେଲେ ₹12,000 ମିଳେ। ଏହା ପ୍ରଥମ ଓ ଦ୍ୱିତୀୟ ସନ୍ତାନ ପାଇଁ।",
        )
      : L(
          "ओडिशा की ममता योजना में बेटा होने पर ₹10,000 मिलते हैं। यह पहले और दूसरे बच्चे के लिए है।",
          "In Odisha's Mamata scheme you get ₹10,000 when a boy is born. It is for the first and second child.",
          "ଓଡ଼ିଶାର ମମତା ଯୋଜନାରେ ପୁଅ ହେଲେ ₹10,000 ମିଳେ। ଏହା ପ୍ରଥମ ଓ ଦ୍ୱିତୀୟ ସନ୍ତାନ ପାଇଁ।",
        );
  },
  sukanya_samriddhi(t) {
    const age = GIRL.test(t) ? ageSaid(t) : undefined;
    if (age === undefined || age > 25) return undefined;
    return age >= 10
      ? L(
          `नहीं। सुकन्या खाता तभी खुलता है, जब बेटी दस साल से कम की हो। ${age} साल की बेटी का नया खाता नहीं खुल सकता।`,
          `No. A Sukanya account can be opened only while the girl is under ten. A new one cannot be opened for a girl who is ${age}.`,
          `ନା। ଝିଅ ଦଶ ବର୍ଷରୁ କମ ଥିବା ବେଳେ ହିଁ ସୁକନ୍ୟା ଖାତା ଖୋଲାଯାଏ। ${age} ବର୍ଷର ଝିଅ ପାଇଁ ନୂଆ ଖାତା ଖୋଲିପାରିବ ନାହିଁ।`,
        )
      : L(
          "हाँ, खुल सकता है। सुकन्या खाता दस साल से कम उम्र की बेटी के नाम पर माता-पिता या अभिभावक खोलते हैं। बैंक या डाकघर जाइए।",
          "Yes. A parent or guardian can open a Sukanya account for a girl who is under ten. Go to a bank or post office.",
          "ହଁ, ଖୋଲିପାରିବ। ଦଶ ବର୍ଷରୁ କମ ବୟସର ଝିଅ ନାଁରେ ବାପା-ମା' କିମ୍ବା ଅଭିଭାବକ ସୁକନ୍ୟା ଖାତା ଖୋଲନ୍ତି। ବ୍ୟାଙ୍କ କିମ୍ବା ଡାକଘରକୁ ଯାଆନ୍ତୁ।",
        );
  },
  pm_sym(t) {
    const age = ageSaid(t);
    if (age === undefined) return undefined;
    return age < 18 || age > 40
      ? L(
          `नहीं। श्रम योगी पेंशन में जुड़ने की उम्र 18 से 40 साल है, इसलिए ${age} साल की उम्र में नहीं जुड़ सकते।`,
          `No. You can join the Shram Yogi pension only between the ages of 18 and 40, so not at ${age}.`,
          `ନା। ଶ୍ରମ ଯୋଗୀ ପେନସନରେ ଯୋଡ଼ି ହେବାର ବୟସ 18 ରୁ 40 ବର୍ଷ, ତେଣୁ ${age} ବର୍ଷରେ ଯୋଡ଼ି ହୋଇପାରିବେ ନାହିଁ।`,
        )
      : L(
          "उम्र ठीक है: 18 से 40 साल के लोग जुड़ सकते हैं। महीने की कमाई ₹15,000 या उससे कम होनी चाहिए। पेंशन 60 साल की उम्र के बाद मिलती है।",
          "The age is right: people aged 18 to 40 can join. Monthly income must be ₹15,000 or less. The pension starts after age 60.",
          "ବୟସ ଠିକ ଅଛି: 18 ରୁ 40 ବର୍ଷର ଲୋକ ଯୋଡ଼ି ହୋଇପାରିବେ। ମାସିକ ଆୟ ₹15,000 କିମ୍ବା କମ ହେବା ଦରକାର। ପେନସନ 60 ବର୍ଷ ବୟସ ପରେ ମିଳେ।",
        );
  },
};

/** The answer for what they said, when the card has a condition that decides it. */
export function conditionReply(schemeId: string, text: string, lang: Lang): string | undefined {
  return RULES[schemeId]?.(text.normalize("NFC").replace(/’/g, "'"))?.[lang];
}

/**
 * Short names that are also ordinary words or people's names ("ममता", "Subhadra"): read as the scheme only in
 * a question about papers, money, a place or a condition.
 */
const SHORT_NAMES: [string, RegExp][] = (
  [
    ["mudra", /(?<!विदेशी\s)मुद्रा|\bmudra\b|ମୁଦ୍ରା/i],
    ["pm_sym", /श्रम\s*योगी|\bshram\s*yogi\b|ଶ୍ରମ\s*ଯୋଗୀ/i],
    ["or_mamata_pmmvy", /ममता\s+(में|के|का|की|से|योजना)|\bmama?ta\s+(me|mein|ke|ka|ki|scheme|yojn?a)\b|\b(in|for|from|of|under)\s+mama?ta\b|ମମତା/i],
    ["or_subhadra", /सुभद्रा|\bsubhadra\b|ସୁଭଦ୍ରା/i],
  ] as [string, RegExp][]
).map(([id, re]) => [id, nfc(re)]);
const A_PERSON = nfc(/नाम|दीदी|बहन\s*जी|\b(name|naam|didi)\b|ନାଁ|ନାମ|ଦିଦି/i);

export function shortName(text: string): string | undefined {
  const t = text.normalize("NFC");
  return A_PERSON.test(t) ? undefined : SHORT_NAMES.find(([, re]) => re.test(t))?.[0];
}

const HOME = nfc(/घर|मकान|आवास|\b(house|home|housing|ghar|makaa?n|aa?wa+s)\b|ଘର|ଆବାସ/i);
const WANTS = nfc(/चाहिए|चाहिये|योजना|बनवा|बनाना|बनाने|मदद|\b(chahiy?e|yojn?a|scheme|need|want|build|buy|banwa\w*|banana|banane|help)\b|ଦରକାର|ଯୋଜନା|ତିଆରି|ସାହାଯ୍ୟ/i);
const CITY = /शहर|नगर|\b(?:shaha?r\w*|urban|city|town)\b|ସହର/;
const VILLAGE = /गाँव|गांव|ग्रामीण|देहात|\b(?:gaa?o?n?v|gaon|gramin|rural|village)\b|ଗାଁ|ଗ୍ରାମ/;
const NOT_IN = (w: RegExp) =>
  nfc(new RegExp(`(?:${w.source})\\S*(?:\\s+(?:में|mein|me|का|के|ରେ))?\\s+(?:नहीं|नही|nahi|nahin|ନୁହେଁ)|\\bnot\\s+(?:in\\s+)?(?:a\\s+|the\\s+)?(?:${w.source})`, "gi"));
const CITY_RE = nfc(new RegExp(CITY.source, "i"));
const VILLAGE_RE = nfc(new RegExp(VILLAGE.source, "i"));
const NO_CITY = NOT_IN(CITY);
const NO_VILLAGE = NOT_IN(VILLAGE);

/** "I need a house in the city, not the village": which of the two housing schemes. */
export function housingSaid(text: string): "pmay_u" | "pmay_g" | undefined {
  const t = text.normalize("NFC").replace(NO_VILLAGE, " ").replace(NO_CITY, " ");
  if (!HOME.test(t) || !WANTS.test(t) || CITY_RE.test(t) === VILLAGE_RE.test(t)) return undefined;
  return CITY_RE.test(t) ? "pmay_u" : "pmay_g";
}
