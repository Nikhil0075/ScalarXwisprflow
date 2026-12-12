/**
 * "Which papers for the UDID card?": the same answer every time, from the rule itself. No AI.
 *
 * Rights of Persons with Disabilities (Amendment) Rules 2024, rule 17(2), Gazette PDF p. 12: "(a) proof of
 * identity; (b) a recent photograph not older than six months; (c) proof of residence; (d) aadhaar number or
 * aadhaar enrolment number. Note: if an Aadhaar Card is submitted as proof of identity, no additional documents
 * will be required for address proof in case Aadhaar has the same residential address". Read 2026-12-12.
 */
import { cardTiles, type PaperTile } from "../ui/doc-match";
import { extract } from "./extract";
import { asksPapers } from "./open";
import type { Lang } from "./types";

export const UDID_RULES_URL = "https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/20241023621746570.pdf#page=12";

const nfc = (re: RegExp) => new RegExp(re.source.normalize("NFC"), re.flags);
const UDID = nfc(/\bu\.?\s?d\.?\s?i\.?\s?d\b|यूडीआईडी|यूडीआइडी|यू\s*डी\s*आई\s*डी|ୟୁଡିଆଇଡି/iu);
const DISABILITY = nfc(/दिव्यांग|दिव्यांङ्ग|विकलांग|\b(divyang\w*|viklang\w*|disab\w+|handicap\w*)\b|ଦିବ୍ୟାଙ୍ଗ|ଭିନ୍ନକ୍ଷମ|ବିକଳାଙ୍ଗ/iu);
const CERTIFICATE = nfc(/प्रमाण|सर्टिफिकेट|कार्ड|\b(certificate|card|praman\w*)\b|ପ୍ରମାଣ|ସାର୍ଟିଫିକେଟ|କାର୍ଡ/iu);
/** The UDID card is only mentioned, or they already have one and want it changed. */
const OTHER =
  nfc(/रेल|ट्रेन|बस\s*पास|लोन|ऋण|योजना|भत्ता|नवीनीकरण|रिन्यू|अपडेट|बदल|सुधार|\b(rail\w*|train|bus|loan|yojn?a\w*|scheme|renew\w*|update|change|correct\w*|badal\w*|sudhar\w*)\b|ରେଳ|ଟ୍ରେନ|ବସ୍|ଋଣ|ଯୋଜନା|ଭତ୍ତା|ନବୀକରଣ|ବଦଳ|ସଂଶୋଧନ/iu);

const LABELS = [
  { en: "Aadhaar card", hi: "आधार कार्ड", or: "ଆଧାର କାର୍ଡ" },
  { en: "Photo taken in the last six months", hi: "छह महीने के अंदर की फ़ोटो", or: "ଛଅ ମାସ ଭିତରର ଫଟୋ" },
  { en: "Proof of address", hi: "पते का प्रमाण", or: "ଠିକଣା ପ୍ରମାଣ" },
];
const REPLY: Record<Lang, string> = {
  hi: "UDID कार्ड के लिए ये कागज़ चाहिए: आधार कार्ड, छह महीने के अंदर की फ़ोटो, और पते का प्रमाण। आधार में अभी का पता लिखा हो, तो पते का अलग कागज़ नहीं चाहिए। आधार कार्ड न बना हो, तो आधार नामांकन की पर्ची और कोई दूसरा पहचान पत्र दीजिए।",
  en: "For the UDID card you need: Aadhaar card, a photo taken in the last six months, and proof of address. If your Aadhaar shows your present address, you don't need a separate address proof. If you don't have an Aadhaar card yet, give the Aadhaar enrolment slip and another identity card.",
  or: "UDID କାର୍ଡ ପାଇଁ ଏହି କାଗଜ ଦରକାର: ଆଧାର କାର୍ଡ, ଛଅ ମାସ ଭିତରର ଫଟୋ, ଏବଂ ଠିକଣା ପ୍ରମାଣ। ଆଧାରରେ ଏବର ଠିକଣା ଥିଲେ, ଠିକଣା ପାଇଁ ଅଲଗା କାଗଜ ଦରକାର ନାହିଁ। ଆଧାର କାର୍ଡ ହୋଇନଥିଲେ, ଆଧାର ପଞ୍ଜୀକରଣ ରସିଦ ଏବଂ ଅନ୍ୟ ଏକ ପରିଚୟ ପତ୍ର ଦିଅନ୍ତୁ।",
};

/**
 * "I only have the enrolment slip" / "is my Aadhaar enough?": rule 17(2) takes the enrolment number in place of the
 * Aadhaar number, with a proof of identity, a photo and a proof of residence.
 */
const AADHAAR = nfc(/आधार|\ba+dha+r\b|ଆଧାର/iu);
const SLIP = nfc(/नामांकन|एनरोल|पर्ची|रसीद|\b(enrol\w*|slip|parchi|raseed|rasid|receipt)\b|ପଞ୍ଜୀକରଣ|ରସିଦ/iu);
const ENOUGH = nfc(/काफी|काफ़ी|सिर्फ|सिर्फ़|केवल|\b(enough|sufficient|only|kaa?fi|sirf)\b|ଯଥେଷ୍ଟ|କେବଳ/iu);
const SLIP_REPLY: Record<Lang, string> = {
  hi: "हाँ, आवेदन कर सकते हैं। UDID के नियम में आधार नंबर की जगह आधार नामांकन नंबर भी चलता है। नामांकन की पर्ची के साथ कोई दूसरा पहचान पत्र, छह महीने के अंदर की फ़ोटो और पते का प्रमाण दीजिए।",
  en: "Yes, you can apply. The UDID rules accept the Aadhaar enrolment number in place of the Aadhaar number. Along with the enrolment slip, give another identity card, a photo taken in the last six months, and proof of address.",
  or: "ହଁ, ଆବେଦନ କରିପାରିବେ। UDID ନିୟମରେ ଆଧାର ନମ୍ବର ବଦଳରେ ଆଧାର ପଞ୍ଜୀକରଣ ନମ୍ବର ମଧ୍ୟ ଚଳେ। ପଞ୍ଜୀକରଣ ରସିଦ ସହ ଅନ୍ୟ ଏକ ପରିଚୟ ପତ୍ର, ଛଅ ମାସ ଭିତରର ଫଟୋ ଏବଂ ଠିକଣା ପ୍ରମାଣ ଦିଅନ୍ତୁ।",
};
const SLIP_LABELS = [
  { en: "Aadhaar enrolment slip", hi: "आधार नामांकन पर्ची", or: "ଆଧାର ପଞ୍ଜୀକରଣ ରସିଦ" },
  { en: "Identity proof", hi: "पहचान प्रमाण", or: "ପରିଚୟ ପ୍ରମାଣ" },
  LABELS[1],
  LABELS[2],
];
/** A number was said and hidden before this ran. */
const KEEP_IT: Record<Lang, string> = {
  hi: "अपना आधार नंबर यहाँ मत बताइए, उसकी ज़रूरत नहीं है। ",
  en: "Please don't share your Aadhaar number here, it isn't needed. ",
  or: "ନିଜ ଆଧାର ନମ୍ବର ଏଠାରେ କୁହନ୍ତୁ ନାହିଁ, ତାହା ଦରକାର ନାହିଁ। ",
};

export interface UdidPapers {
  reply: string;
  sources: { title: string; url: string }[];
  papers: PaperTile[];
}

export function udidPapers(text: string, lang: Lang): UdidPapers | undefined {
  const t = text.normalize("NFC");
  const sources = [{ title: UDID_RULES_URL, url: UDID_RULES_URL }];
  if (UDID.test(t) && AADHAAR.test(t) && !OTHER.test(t)) {
    if (SLIP.test(t)) return { reply: SLIP_REPLY[lang], sources, papers: cardTiles(SLIP_LABELS) };
    if (ENOUGH.test(t)) return { reply: (t.includes("••") ? KEEP_IT[lang] : "") + REPLY[lang], sources, papers: cardTiles(LABELS) };
  }
  if (!asksPapers(t) || OTHER.test(t) || !(UDID.test(t) || (DISABILITY.test(t) && CERTIFICATE.test(t)))) return undefined;
  // "Which papers for the wheelchair, I have a UDID card": about the wheelchair.
  if (extract(t).needs.some((n) => n !== "udid")) return undefined;
  return { reply: REPLY[lang], sources, papers: cardTiles(LABELS) };
}
