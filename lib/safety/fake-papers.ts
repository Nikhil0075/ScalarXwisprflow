/**
 * "A tout says he'll make a fake Aadhaar": the same clear warning every time, decided in code. No AI, and no
 * follow-up question, because it is not the start of an application.
 * Official basis: Aadhaar enrolment is free, at enrolment centres, and UIDAI's toll-free helpline is 1947
 * (uidai.gov.in, Contact & Support; read 2026-12-12).
 */
import type { Lang } from "../core/types";

const FAKE = /नकली|फ़?र्ज़?ी|जाली|झूठ[ाे]|\b(nakli|naqli|farz?i|farji|jaa?li|fake|forged?|duplicate|bogus)\b|ନକଲି|ଜାଲି|ଫର୍ଜୀ/iu;
const PAPER = /आधार|कार्ड|कागज|काग़ज|दस्तावेज|प्रमाण|सर्टिफिकेट|certificate|\b(a+dha+r|cards?|kaa?ga[jz]|documents?|papers?|udid|pan|praman)\b|ଆଧାର|କାର୍ଡ|କାଗଜ|ପ୍ରମାଣ|ସାର୍ଟିଫିକେଟ/iu;
/** Getting or using one, as against "my card was rejected as fake". */
const GET = /बनवा|बना(?!म)|बनेगा|बनता|दिला|चाहिए|लगा\s*(दूँ|दूं|दो|दें)|चलेगा|\b(banw?a\w*|bane?ga|banta|dila\w*|chahiy?e|chalega|make|making|get|buy|use|submit)\b|ବନାଇ|ବନେଇ|ତିଆରି|ଦରକାର|ଚାଲିବ/iu;
const TOUT = /दलाल|एजेंट|\b(dalal|agent|tout|broker|middleman)\b|ଦଲାଲ|ଏଜେଣ୍ଟ/iu;
const AADHAAR = /आधार|\ba+dha+r\b|ଆଧାର/iu;
const nfc = (re: RegExp) => new RegExp(re.source.normalize("NFC"), re.flags);
const [FAKE_RE, PAPER_RE, GET_RE, TOUT_RE, AADHAAR_RE] = [FAKE, PAPER, GET, TOUT, AADHAAR].map(nfc);

const WARN: Record<Lang, string> = {
  hi: "नकली कागज़ मत बनवाइए। यह कानून के खिलाफ़ है, और आप ही फँस सकते हैं। दलाल को पैसे, अपने कागज़ या फ़ोन पर आया OTP मत दीजिए।",
  en: "Please don't get a fake paper made. It is against the law, and you are the one who could get into trouble. Don't give a tout money, your papers, or an OTP from your phone.",
  or: "ନକଲି କାଗଜ ବନାନ୍ତୁ ନାହିଁ। ଏହା ଆଇନ ବିରୁଦ୍ଧ, ଆଉ ଆପଣ ହିଁ ଅସୁବିଧାରେ ପଡ଼ିପାରନ୍ତି। ଦଲାଲକୁ ଟଙ୍କା, ନିଜ କାଗଜ କିମ୍ବା ଫୋନକୁ ଆସିଥିବା OTP ଦିଅନ୍ତୁ ନାହିଁ।",
};
const REAL_AADHAAR: Record<Lang, string> = {
  hi: "असली आधार सरकारी आधार केंद्र पर बनता है, और नया आधार बनवाना मुफ़्त है। मदद के लिए 1 9 4 7 पर फ़ोन कीजिए।",
  en: "A real Aadhaar is made at an official Aadhaar centre, and a new one is free. For help, call 1 9 4 7.",
  or: "ଅସଲି ଆଧାର ସରକାରୀ ଆଧାର କେନ୍ଦ୍ରରେ ତିଆରି ହୁଏ, ଆଉ ନୂଆ ଆଧାର ମାଗଣା। ସାହାଯ୍ୟ ପାଇଁ 1 9 4 7 କୁ ଫୋନ କରନ୍ତୁ।",
};
const REAL_OTHER: Record<Lang, string> = {
  hi: "असली कागज़ के लिए सरकारी दफ़्तर या जन सेवा केंद्र पर पूछिए।",
  en: "For the real paper, ask at the government office or a Common Service Centre.",
  or: "ଅସଲି କାଗଜ ପାଇଁ ସରକାରୀ ଅଫିସ କିମ୍ବା ଜନ ସେବା କେନ୍ଦ୍ରରେ ପଚାରନ୍ତୁ।",
};

/** Someone wants money or an OTP for a scheme. */
const ASKS_FOR = nfc(/पैस|रुप[एय]|रिश्वत|घूस|कमीशन|ओटीपी|\b(pais\w*|rup[ae]\w*|money|bribe|rishwat|ghoos|commission|otp)\b|ପଇସା|ଟଙ୍କା|ଲାଞ୍ଚ|ଓଟିପି/iu);
const OTP = nfc(/ओटीपी|\botp\b|ଓଟିପି/iu);
const WANTS_IT = nfc(/मा[ंँ]ग|दूँ|दूं|देना|देने|\b(maa?ng\w*|doon|dun|de\s+du|dena|ask\w*|demand\w*|wants?|give|pay|should\s+i)\b|ମାଗ|ଦେବି|ଦେବା/iu);
/** A person on the phone or at the door; a website that sends an OTP is not one. */
const CALLER = nfc(/फ़?ोन\s+(पर|कर|आया)|फ़ोन\s+(पर|कर|आया)|कॉल|कोई|आदमी|किसी\s+ने|\b(call\w*|someone|somebody|a\s+man|koi|kisi\s+ne|phone\s+p(ar|e))\b|ଫୋନରେ|କେହି|ଜଣେ/iu);
const TOUT_WARN: Record<Lang, string> = {
  hi: "नहीं। दलाल या फ़ोन करने वाले को पैसे, अपने कागज़ या OTP मत दीजिए। OTP से आपके खाते का पैसा निकल सकता है। दे चुके हैं, तो अभी अपने बैंक को बताइए। योजना के लिए सीधे सरकारी दफ़्तर या जन सेवा केंद्र जाइए, और कोई फीस बताए तो रसीद लीजिए।",
  en: "No. Don't give a tout or a caller money, your papers or an OTP. With the OTP they can take money from your account. If you already gave it, tell your bank now. For the scheme, go straight to the government office or a Common Service Centre, and take a receipt for any fee.",
  or: "ନା। ଦଲାଲ କିମ୍ବା ଫୋନ କରିଥିବା ଲୋକଙ୍କୁ ଟଙ୍କା, ନିଜ କାଗଜ କିମ୍ବା OTP ଦିଅନ୍ତୁ ନାହିଁ। OTP ରୁ ଆପଣଙ୍କ ଖାତାର ଟଙ୍କା ଚାଲିଯାଇପାରେ। ଦେଇସାରିଥିଲେ, ଏବେ ନିଜ ବ୍ୟାଙ୍କକୁ ଜଣାନ୍ତୁ। ଯୋଜନା ପାଇଁ ସିଧା ସରକାରୀ ଅଫିସ କିମ୍ବା ଜନ ସେବା କେନ୍ଦ୍ରକୁ ଯାଆନ୍ତୁ, ଏବଂ କେହି ଫି କହିଲେ ରସିଦ ନିଅନ୍ତୁ।",
};

/** "A tout wants money and an OTP for my pension, should I give it?" */
export function toutWarning(text: string, lang: Lang): FakePaperWarning | undefined {
  const t = text.normalize("NFC");
  if (!ASKS_FOR.test(t) || !WANTS_IT.test(t) || !(TOUT_RE.test(t) || (OTP.test(t) && CALLER.test(t)))) return undefined;
  return { reply: TOUT_WARN[lang], sources: [] };
}

export interface FakePaperWarning {
  reply: string;
  sources: { title: string; url: string }[];
}

export function fakePaperWarning(text: string, lang: Lang): FakePaperWarning | undefined {
  const t = text.normalize("NFC");
  if (!FAKE_RE.test(t) || !PAPER_RE.test(t) || !(GET_RE.test(t) || TOUT_RE.test(t))) return undefined;
  const aadhaar = AADHAAR_RE.test(t);
  const url = "https://uidai.gov.in/en/special-contact-support.html";
  return { reply: `${WARN[lang]} ${(aadhaar ? REAL_AADHAAR : REAL_OTHER)[lang]}`, sources: aadhaar ? [{ title: url, url }] : [] };
}
