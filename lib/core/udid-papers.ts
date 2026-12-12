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

export interface UdidPapers {
  reply: string;
  sources: { title: string; url: string }[];
  papers: PaperTile[];
}

export function udidPapers(text: string, lang: Lang): UdidPapers | undefined {
  const t = text.normalize("NFC");
  if (!asksPapers(t) || OTHER.test(t) || !(UDID.test(t) || (DISABILITY.test(t) && CERTIFICATE.test(t)))) return undefined;
  // "Which papers for the wheelchair, I have a UDID card": about the wheelchair.
  if (extract(t).needs.some((n) => n !== "udid")) return undefined;
  return { reply: REPLY[lang], sources: [{ title: UDID_RULES_URL, url: UDID_RULES_URL }], papers: cardTiles(LABELS) };
}
