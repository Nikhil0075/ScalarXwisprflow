import type { FactValue, FieldId, Lang, Need } from "./types";

export interface Choice {
  id: string;
  icon: string;
  hi: string;
  en: string;
  or?: string;
  /** undefined value = "pata nahi" (unknown) */
  value?: FactValue;
}

export interface FieldDef {
  id: FieldId;
  q_hi: string;
  q_en: string;
  q_or?: string;
  choices: Choice[];
  /** Numbers spoken by voice are read back before use. */
  numeric: boolean;
}

const UNKNOWN: Choice = { id: "unknown", icon: "❓", hi: "पता नहीं", en: "Don't know", or: "ଜାଣିନି" };

export const FIELDS: Partial<Record<FieldId, FieldDef>> = {
  age: {
    id: "age",
    q_hi: "जिनके लिए मदद चाहिए, उनकी उम्र कितनी है?",
    q_en: "How old is the person who needs help?",
    q_or: "ଯାହାଙ୍କ ପାଇଁ ସାହାଯ୍ୟ ଦରକାର, ତାଙ୍କ ବୟସ କେତେ?",
    numeric: true,
    choices: [
      { id: "child", icon: "🧒", hi: "बच्चा (17 तक)", en: "Child (up to 17)", or: "ପିଲା (17 ପର୍ଯ୍ୟନ୍ତ)", value: [0, 17] },
      { id: "adult", icon: "🧑", hi: "18 से 59", en: "18 to 59", or: "18 ରୁ 59", value: [18, 59] },
      { id: "senior", icon: "🧓", hi: "60 से 79", en: "60 to 79", or: "60 ରୁ 79", value: [60, 79] },
      { id: "elder", icon: "👴", hi: "80 या ज़्यादा", en: "80 or more", or: "80 ବା ଅଧିକ", value: [80, 120] },
    ],
  },
  certificate: {
    id: "certificate",
    q_hi: "क्या दिव्यांग प्रमाण पत्र या UDID कार्ड बना हुआ है?",
    q_en: "Is there a disability certificate or UDID card?",
    q_or: "ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର ବା UDID କାର୍ଡ ହୋଇଛି କି?",
    numeric: false,
    choices: [
      { id: "yes", icon: "✅", hi: "हाँ, बना है", en: "Yes, we have it", or: "ହଁ, ହୋଇଛି", value: "yes" },
      { id: "no", icon: "❌", hi: "नहीं बना", en: "No", or: "ହୋଇନି", value: "no" },
      { id: "applied", icon: "⏳", hi: "आवेदन किया है", en: "Applied, waiting", or: "ଆବେଦନ କରିଛୁ", value: "applied" },
      UNKNOWN,
    ],
  },
  disabilityPercent: {
    id: "disabilityPercent",
    q_hi: "प्रमाण पत्र पर कितने प्रतिशत दिव्यांगता लिखी है?",
    q_en: "What disability percentage is written on the certificate?",
    q_or: "ପ୍ରମାଣପତ୍ରରେ କେତେ ପ୍ରତିଶତ ଦିବ୍ୟାଙ୍ଗତା ଲେଖାଅଛି?",
    numeric: true,
    choices: [
      { id: "lt40", icon: "🔹", hi: "40% से कम", en: "Below 40%", or: "40% ରୁ କମ୍", value: [0, 39] },
      { id: "40to79", icon: "🔷", hi: "40% से 79%", en: "40% to 79%", or: "40% ରୁ 79%", value: [40, 79] },
      { id: "80plus", icon: "🟦", hi: "80% या ज़्यादा", en: "80% or more", or: "80% ବା ଅଧିକ", value: [80, 100] },
      UNKNOWN,
    ],
  },
  studyClass: {
    id: "studyClass",
    q_hi: "कौन सी कक्षा में पढ़ते हैं?",
    q_en: "Which class are they studying in?",
    q_or: "କେଉଁ ଶ୍ରେଣୀରେ ପଢ଼ୁଛନ୍ତି?",
    numeric: true,
    choices: [
      { id: "c1to8", icon: "📗", hi: "कक्षा 1–8", en: "Class 1–8", or: "ଶ୍ରେଣୀ 1–8", value: [1, 8] },
      { id: "c9to10", icon: "📘", hi: "कक्षा 9–10", en: "Class 9–10", or: "ଶ୍ରେଣୀ 9–10", value: [9, 10] },
      { id: "c11to12", icon: "📙", hi: "कक्षा 11–12", en: "Class 11–12", or: "ଶ୍ରେଣୀ 11–12", value: [11, 12] },
      { id: "college", icon: "🎓", hi: "कॉलेज / ITI", en: "College / ITI", or: "କଲେଜ / ITI", value: 13 },
    ],
  },
  bpl: {
    id: "bpl",
    q_hi: "क्या आपके घर का BPL या गरीबी रेखा कार्ड है?",
    q_en: "Does your household have a BPL card?",
    q_or: "ଆପଣଙ୍କ ଘରର BPL କାର୍ଡ ଅଛି କି?",
    numeric: false,
    choices: [
      { id: "yes", icon: "✅", hi: "हाँ", en: "Yes", or: "ହଁ", value: true },
      { id: "no", icon: "❌", hi: "नहीं", en: "No", or: "ନାହିଁ", value: false },
      UNKNOWN,
    ],
  },
  monthlyIncome: {
    id: "monthlyIncome",
    q_hi: "पूरे घर की कमाई महीने में लगभग कितनी है?",
    q_en: "Roughly how much does the whole household earn per month?",
    q_or: "ପୁରା ଘରର ମାସିକ ରୋଜଗାର ପାଖାପାଖି କେତେ?",
    numeric: true,
    choices: [
      { id: "lt10k", icon: "🪙", hi: "₹10,000 तक", en: "Up to ₹10,000", or: "₹10,000 ପର୍ଯ୍ୟନ୍ତ", value: [0, 10000] },
      { id: "10to20k", icon: "💵", hi: "₹10–20 हज़ार", en: "₹10–20 thousand", or: "₹10–20 ହଜାର", value: [10001, 20000] },
      { id: "20to30k", icon: "💰", hi: "₹20–30 हज़ार", en: "₹20–30 thousand", or: "₹20–30 ହଜାର", value: [20001, 30000] },
      { id: "gt30k", icon: "🏦", hi: "₹30 हज़ार से ज़्यादा", en: "Above ₹30 thousand", or: "₹30 ହଜାରରୁ ଅଧିକ", value: [30001, 10000000] },
      UNKNOWN,
    ],
  },
};

// ---------------------------------------------------------------- agriculture sector
Object.assign(FIELDS, {
  farmerType: {
    id: "farmerType",
    q_hi: "आप खेती कैसे करते हैं?",
    q_en: "How do you farm?",
    q_or: "ଆପଣ କିପରି ଚାଷ କରନ୍ତି?",
    numeric: false,
    choices: [
      { id: "owner", icon: "🌾", hi: "अपनी ज़मीन पर", en: "On my own land", or: "ନିଜ ଜମିରେ", value: "owner" },
      { id: "tenant", icon: "🤝", hi: "बटाई / किराये की ज़मीन पर", en: "On rented or shared land", or: "ଭାଗଚାଷ / ଭଡ଼ା ଜମିରେ", value: "tenant" },
      { id: "labourer", icon: "👷", hi: "खेत मज़दूर हूँ", en: "I'm a farm labourer", or: "ମୁଁ କୃଷି ଶ୍ରମିକ", value: "labourer" },
    ],
  },
  landHectares: {
    id: "landHectares",
    q_hi: "आपके नाम पर कितनी खेती की ज़मीन है?",
    q_en: "How much farm land is in your name?",
    q_or: "ଆପଣଙ୍କ ନାମରେ କେତେ ଚାଷଜମି ଅଛି?",
    numeric: true,
    choices: [
      { id: "lt1", icon: "🌱", hi: "2.5 एकड़ (1 हेक्टेयर) तक", en: "Up to 2.5 acres (1 ha)", or: "2.5 ଏକର (1 ହେକ୍ଟର) ପର୍ଯ୍ୟନ୍ତ", value: [0, 1] },
      { id: "1to2", icon: "🌿", hi: "2.5 से 5 एकड़ (1–2 हेक्टेयर)", en: "2.5 to 5 acres (1–2 ha)", or: "2.5 ରୁ 5 ଏକର (1–2 ହେକ୍ଟର)", value: [1.0001, 2] },
      { id: "gt2", icon: "🌳", hi: "5 एकड़ (2 हेक्टेयर) से ज़्यादा", en: "More than 5 acres (2 ha)", or: "5 ଏକର (2 ହେକ୍ଟର)ରୁ ଅଧିକ", value: [2.0001, 10000] },
      UNKNOWN,
    ],
  },
  inOdisha: {
    id: "inOdisha",
    q_hi: "क्या आप ओडिशा में रहते हैं?",
    q_en: "Do you live in Odisha?",
    q_or: "ଆପଣ ଓଡ଼ିଶାରେ ରୁହନ୍ତି କି?",
    numeric: false,
    choices: [
      { id: "yes", icon: "✅", hi: "हाँ, ओडिशा में", en: "Yes, in Odisha", or: "ହଁ, ଓଡ଼ିଶାରେ", value: true },
      { id: "no", icon: "❌", hi: "नहीं", en: "No", or: "ନା", value: false },
      UNKNOWN,
    ],
  },
  incomeTaxPayer: {
    id: "incomeTaxPayer",
    q_hi: "क्या पिछले साल घर में किसी ने इनकम टैक्स भरा था?",
    q_en: "Did anyone in your family pay income tax last year?",
    q_or: "ଗତ ବର୍ଷ ପରିବାରରେ କେହି ଆୟକର ଦେଇଥିଲେ କି?",
    numeric: false,
    choices: [
      { id: "yes", icon: "✅", hi: "हाँ", en: "Yes", or: "ହଁ", value: true },
      { id: "no", icon: "❌", hi: "नहीं", en: "No", or: "ନା", value: false },
      UNKNOWN,
    ],
  },
  hasKcc: {
    id: "hasKcc",
    q_hi: "क्या आपके पास पहले से किसान क्रेडिट कार्ड (KCC) है?",
    q_en: "Do you already have a Kisan Credit Card (KCC)?",
    q_or: "ଆପଣଙ୍କ ପାଖରେ ପୂର୍ବରୁ କିଷାନ କ୍ରେଡିଟ କାର୍ଡ (KCC) ଅଛି କି?",
    numeric: false,
    choices: [
      { id: "yes", icon: "✅", hi: "हाँ, है", en: "Yes, I have one", or: "ହଁ, ଅଛି", value: true },
      { id: "no", icon: "❌", hi: "नहीं", en: "No", or: "ନା", value: false },
      UNKNOWN,
    ],
  },
} satisfies Partial<Record<FieldId, FieldDef>>);

export const NEED_CARDS: { id: Need; icon: string; hi: string; en: string; or: string; say_hi: string; say_en: string; say_or: string }[] = [
  { id: "udid", icon: "🪪", hi: "प्रमाण पत्र", en: "Certificate", or: "ପ୍ରମାଣପତ୍ର", say_hi: "दिव्यांग प्रमाण पत्र", say_en: "Disability certificate", say_or: "ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର" },
  { id: "device", icon: "♿", hi: "उपकरण", en: "Device", or: "ଉପକରଣ", say_hi: "व्हीलचेयर या उपकरण", say_en: "Wheelchair or device", say_or: "ହୁଇଲଚେୟାର ବା ଉପକରଣ" },
  { id: "pension", icon: "💰", hi: "पेंशन", en: "Pension", or: "ପେନସନ", say_hi: "पेंशन", say_en: "Pension", say_or: "ପେନସନ" },
  { id: "education", icon: "🎓", hi: "पढ़ाई", en: "Education", or: "ପାଠପଢ଼ା", say_hi: "पढ़ाई की मदद", say_en: "Education support", say_or: "ପାଠପଢ଼ା ପାଇଁ ସାହାଯ୍ୟ" },
];

export const T = {
  greet: {
    hi: "नमस्ते! मैं सहायक सेतु हूँ। अपनी परेशानी बोलिए, या नीचे तस्वीर दबाइए।",
    en: "Hello! I'm Sahayak Setu. Tell me what help you need, or tap a picture below.",
    or: "ନମସ୍କାର! ମୁଁ ସହାୟକ ସେତୁ। ଆପଣଙ୍କ ଅସୁବିଧା କୁହନ୍ତୁ, କିମ୍ବା ତଳେ ଥିବା ଛବି ଦବାନ୍ତୁ।",
  },
  askFarmNeed: {
    hi: "किसान योजना में किस चीज़ की मदद चाहिए — पीएम किसान की किस्त, फसल बीमा, खेती का कर्ज़ (किसान क्रेडिट कार्ड), या किसान पेंशन?",
    en: "Which farmer help do you need — PM-KISAN instalment, crop insurance, a farm loan (Kisan Credit Card), or the farmer pension?",
    or: "କୃଷକ ଯୋଜନାରେ କେଉଁ ସାହାଯ୍ୟ ଦରକାର — ପିଏମ କିଷାନ କିସ୍ତି, ଫସଲ ବୀମା, ଚାଷ ଋଣ (କିଷାନ କ୍ରେଡିଟ କାର୍ଡ), ନା କୃଷକ ପେନସନ?",
  },
  askDisabilityNeed: {
    hi: "दिव्यांग सहायता में किस चीज़ की मदद चाहिए — दिव्यांग प्रमाण पत्र, व्हीलचेयर जैसे उपकरण, पेंशन, या पढ़ाई की छात्रवृत्ति?",
    en: "Which disability help do you need — the disability certificate, a device like a wheelchair, a pension, or a study scholarship?",
    or: "ଦିବ୍ୟାଙ୍ଗ ସହାୟତାରେ କେଉଁ ସାହାଯ୍ୟ ଦରକାର — ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର, ହୁଇଲଚେୟାର ଭଳି ଉପକରଣ, ପେନସନ, ନା ପାଠପଢ଼ା ଛାତ୍ରବୃତ୍ତି?",
  },
  askNeed: {
    hi: "किस चीज़ में मदद चाहिए? दिव्यांग सहायता या किसान योजना — बोलिए या नीचे तस्वीर दबाइए।",
    en: "What do you need help with? Disability support or farmer schemes — speak, or tap a picture below.",
    or: "କେଉଁଥିରେ ସାହାଯ୍ୟ ଦରକାର? ଦିବ୍ୟାଙ୍ଗ ସହାୟତା ନା କୃଷକ ଯୋଜନା — କୁହନ୍ତୁ କିମ୍ବା ତଳେ ଛବି ଦବାନ୍ତୁ।",
  },
  notUnderstood: {
    hi: "माफ़ कीजिए, समझ नहीं आया। फिर से बोलिए, या नीचे बटन दबाइए।",
    en: "Sorry, I didn't catch that. Please say it again, or tap a button below.",
    or: "କ୍ଷମା କରିବେ, ବୁଝିପାରିଲି ନାହିଁ। ପୁଣି କୁହନ୍ତୁ, କିମ୍ବା ତଳେ ବଟନ ଦବାନ୍ତୁ।",
  },
  noHear: {
    hi: "आवाज़ साफ़ नहीं आई। फ़ोन पास रखकर फिर बोलिए।",
    en: "I couldn't hear clearly. Hold the phone closer and try again.",
    or: "ସ୍ୱର ସ୍ପଷ୍ଟ ଶୁଭିଲା ନାହିଁ। ଫୋନକୁ ପାଖରେ ରଖି ପୁଣି କୁହନ୍ତୁ।",
  },
  micSilent: {
    hi: "माइक से कोई आवाज़ नहीं आई। माइक दबाकर फिर बोलिए, या स्क्रीन पर बटन दबाइए।",
    en: "No sound came from the microphone. Press the mic and speak again, or use the buttons on the screen.",
    or: "ମାଇକରୁ କୌଣସି ସ୍ୱର ଆସିଲା ନାହିଁ। ମାଇକ ଦବାଇ ପୁଣି କୁହନ୍ତୁ, କିମ୍ବା ସ୍କ୍ରିନରେ ଥିବା ବଟନ ଦବାନ୍ତୁ।",
  },
  isCorrect: { hi: "— सही है?", en: "— is that right?", or: "— ଠିକ୍ ତ?" },
  resultsIntro: { hi: "आपके लिए यह जानकारी है।", en: "Here is what I found for you.", or: "ଆପଣଙ୍କ ପାଇଁ ଏହି ତଥ୍ୟ ଅଛି।" },
  privacy: {
    hi: "हम आपकी आवाज़ या जानकारी सेव नहीं करते। आवाज़ समझने के लिए ऑनलाइन सेवा (Sarvam / Google) इस्तेमाल होती है।",
    en: "We don't save your voice or details. Online services (Sarvam / Google) are used to understand speech.",
    or: "ଆମେ ଆପଣଙ୍କ ସ୍ୱର ବା ତଥ୍ୟ ସେଭ୍ କରୁନାହୁଁ। କଥା ବୁଝିବା ପାଇଁ ଅନଲାଇନ ସେବା (Sarvam / Google) ବ୍ୟବହାର ହୁଏ।",
  },
  adults: {
    hi: "सहायक सेतु बड़ों और अभिभावकों के लिए है। बच्चे किसी बड़े के साथ इस्तेमाल करें।",
    en: "Sahayak Setu is for adults, parents and caregivers. Children should use it with an adult.",
    or: "ସହାୟକ ସେତୁ ବଡ଼ ଓ ଅଭିଭାବକଙ୍କ ପାଇଁ। ପିଲାମାନେ କୌଣସି ବଡ଼ଙ୍କ ସହ ବ୍ୟବହାର କରନ୍ତୁ।",
  },
  consent: {
    hi: "आपकी आवाज़ समझने के लिए ऑनलाइन सेवा का इस्तेमाल होगा। कृपया आधार नंबर, बैंक की पूरी जानकारी या OTP न बताएँ। आप जब चाहें बातचीत रोक सकते हैं। यह सेवा बड़ों और अभिभावकों के लिए है।",
    en: "An online service will be used to understand your voice. Please don't say your Aadhaar number, full bank details or any OTP. You can stop any time. This service is for adults and caregivers.",
    or: "ଆପଣଙ୍କ କଥା ବୁଝିବା ପାଇଁ ଅନଲାଇନ ସେବା ବ୍ୟବହାର ହେବ। ଦୟାକରି ଆଧାର ନମ୍ବର, ବ୍ୟାଙ୍କର ସମ୍ପୂର୍ଣ୍ଣ ତଥ୍ୟ କିମ୍ବା OTP କୁହନ୍ତୁ ନାହିଁ। ଆପଣ ଯେତେବେଳେ ଚାହିଁବେ କଥାବାର୍ତ୍ତା ବନ୍ଦ କରିପାରିବେ। ଏହି ସେବା ବଡ଼ ଓ ଅଭିଭାବକଙ୍କ ପାଇଁ।",
  },
} satisfies Record<string, Record<Lang, string>>;

export function fieldLabel(field: FieldId, lang: Lang): string {
  const map: Partial<Record<FieldId, [string, string, string]>> = {
    age: ["उम्र", "Age", "ବୟସ"],
    disabilityPercent: ["दिव्यांगता", "Disability", "ଦିବ୍ୟାଙ୍ଗତା"],
    studyClass: ["कक्षा", "Class", "ଶ୍ରେଣୀ"],
    monthlyIncome: ["घर की कमाई", "Household income", "ଘରର ରୋଜଗାର"],
    landHectares: ["ज़मीन", "Land", "ଜମି"],
  };
  const t = map[field];
  return t ? (lang === "hi" ? t[0] : lang === "or" ? t[2] : t[1]) : field;
}
