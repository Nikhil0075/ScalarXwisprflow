/**
 * "What does this paper look like?" — simplified sample pictures for every document the app asks for.
 * Drawn as plain SVG (components/DocPicture.tsx), always stamped "नमूना / SAMPLE", with placeholder numbers,
 * no government emblems or real logos: they help people recognise a paper, they are not replicas.
 * Facts here are generic; the UDID colour bands come from the UDID Rules 2024 Gazette (p. 19).
 */
import type { Lang } from "../core/types";

export type DocShape = "card" | "booklet" | "paper" | "photo";
export type DocFeature = "photo" | "qr" | "lines" | "number" | "stamp" | "table" | "rx" | "signatures" | "sprout";
export type UdidBand = "white" | "yellow" | "blue";

export interface DocVisual {
  shape: DocShape;
  /** Main colour (card band / booklet cover / paper heading). */
  color: string;
  /** Short title printed on the sample. */
  title: Record<Lang, string>;
  features: DocFeature[];
  /** Spoken + shown: how to recognise it. */
  looks: Record<Lang, string>;
  /** Official page with the real blank design, when one is in the knowledge base. */
  official?: { url: string; label: Record<Lang, string> };
}

const T = (hi: string, en: string, or: string): Record<Lang, string> => ({ hi, en, or });

export const UDID_BANDS: Record<UdidBand, { color: string; label: Record<Lang, string> }> = {
  white: { color: "#f4f1ea", label: T("40% से कम: सफ़ेद", "Below 40%: white", "40% ରୁ କମ୍: ଧଳା") },
  yellow: { color: "#f6c430", label: T("40–79%: पीला", "40–79%: yellow", "40–79%: ହଳଦିଆ") },
  blue: { color: "#2f6fd6", label: T("80% या ज़्यादा: नीला", "80% or more: blue", "80% ବା ଅଧିକ: ନୀଳ") },
};

export function udidBand(pct: number | [number, number] | undefined): UdidBand | undefined {
  if (pct === undefined) return undefined;
  const [lo, hi] = Array.isArray(pct) ? pct : [pct, pct];
  if (hi < 40) return "white";
  if (lo >= 80) return "blue";
  if (lo >= 40 && hi < 80) return "yellow";
  return undefined; // range spans a boundary
}

export const DOC_VISUALS: Record<string, DocVisual> = {
  aadhaar: {
    shape: "card",
    color: "#ff9a1f",
    title: T("आधार", "Aadhaar", "ଆଧାର"),
    features: ["photo", "lines", "number", "qr"],
    looks: T(
      "आधार: फोटो वाला कार्ड या छपा हुआ कागज़, जिस पर 12 अंकों का आधार नंबर और एक QR कोड होता है।",
      "Aadhaar: a card or printed letter with your photo, a 12-digit Aadhaar number and a QR code.",
      "ଆଧାର: ଫଟୋ ଥିବା କାର୍ଡ ବା ଛପା କାଗଜ, ଯେଉଁଥିରେ 12 ଅଙ୍କର ଆଧାର ନମ୍ବର ଓ ଏକ QR କୋଡ୍ ଥାଏ।",
    ),
  },
  udid: {
    shape: "card",
    color: "#f6c430",
    title: T("UDID कार्ड", "UDID card", "UDID କାର୍ଡ"),
    features: ["photo", "lines", "qr"],
    looks: T(
      "UDID कार्ड: फोटो वाला कार्ड। इसका रंग दिव्यांगता के प्रतिशत से तय होता है — 40% से कम सफ़ेद, 40 से 79% पीला, 80% या ज़्यादा नीला।",
      "UDID card: a photo card. Its colour depends on the disability percentage — below 40% white, 40 to 79% yellow, 80% or more blue.",
      "UDID କାର୍ଡ: ଫଟୋ ଥିବା କାର୍ଡ। ଏହାର ରଙ୍ଗ ଦିବ୍ୟାଙ୍ଗତା ପ୍ରତିଶତ ଅନୁସାରେ — 40% ରୁ କମ୍ ଧଳା, 40 ରୁ 79% ହଳଦିଆ, 80% ବା ଅଧିକ ନୀଳ।",
    ),
    official: {
      url: "https://cdnbbsr.s3waas.gov.in/s3e58aea67b01fa747687f038dfde066f6/uploads/2024/10/20241023621746570.pdf#page=19",
      label: T("सरकारी नमूना डिज़ाइन (गज़ट, पेज 19)", "Official blank designs (Gazette, p. 19)", "ସରକାରୀ ନମୁନା ଡିଜାଇନ୍ (ଗେଜେଟ, ପୃଷ୍ଠା 19)"),
    },
  },
  photo: {
    shape: "photo",
    color: "#7a5a45",
    title: T("फोटो", "Photo", "ଫଟୋ"),
    features: [],
    looks: T(
      "हाल की पासपोर्ट साइज़ फोटो — सादी पृष्ठभूमि, चेहरा साफ़ दिखे।",
      "A recent passport-size photo — plain background, face clearly visible.",
      "ସଦ୍ୟ ପାସପୋର୍ଟ ସାଇଜ୍ ଫଟୋ — ସାଦା ପୃଷ୍ଠଭୂମି, ମୁହଁ ସ୍ପଷ୍ଟ ଦେଖାଯାଉ।",
    ),
  },
  address: {
    shape: "paper",
    color: "#2e9e5b",
    title: T("पते का सबूत", "Address proof", "ଠିକଣା ପ୍ରମାଣ"),
    features: ["lines", "table"],
    looks: T(
      "पते का सबूत: जैसे राशन कार्ड या बिजली का बिल, जिस पर आपका पूरा पता लिखा हो।",
      "Address proof: for example a ration card or electricity bill showing your full address.",
      "ଠିକଣା ପ୍ରମାଣ: ଯେପରି ରାସନ କାର୍ଡ ବା ବିଜୁଳି ବିଲ୍, ଯେଉଁଥିରେ ଆପଣଙ୍କ ପୂରା ଠିକଣା ଲେଖା ଥାଏ।",
    ),
  },
  medical: {
    shape: "paper",
    color: "#2f6fd6",
    title: T("इलाज के कागज़", "Medical papers", "ଚିକିତ୍ସା କାଗଜ"),
    features: ["lines", "signatures"],
    looks: T(
      "इलाज के पुराने कागज़: अस्पताल की पर्ची, जाँच की रिपोर्ट या डॉक्टर के लिखे कागज़ — जो भी आपके पास हों।",
      "Old medical papers: hospital slips, test reports or doctor's notes — whatever you have.",
      "ଚିକିତ୍ସାର ପୁରୁଣା କାଗଜ: ହସ୍ପିଟାଲ ସ୍ଲିପ୍, ପରୀକ୍ଷା ରିପୋର୍ଟ ବା ଡାକ୍ତରଙ୍କ ଲେଖା — ଯାହା ଅଛି।",
    ),
  },
  income: {
    shape: "paper",
    color: "#ff5a3c",
    title: T("आय प्रमाण पत्र", "Income certificate", "ଆୟ ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "आय प्रमाण पत्र: तहसील या CSC से मिलने वाला कागज़, जिस पर घर की सालाना आय और अधिकारी की मुहर और हस्ताक्षर होते हैं।",
      "Income certificate: a paper from the tehsil or a CSC showing the family's yearly income, with an officer's stamp and signature.",
      "ଆୟ ପ୍ରମାଣପତ୍ର: ତହସିଲ ବା CSC ରୁ ମିଳୁଥିବା କାଗଜ, ଯେଉଁଥିରେ ପରିବାରର ବାର୍ଷିକ ଆୟ ଓ ଅଧିକାରୀଙ୍କ ମୋହର ଓ ଦସ୍ତଖତ ଥାଏ।",
    ),
  },
  bpl: {
    shape: "booklet",
    color: "#b5532c",
    title: T("BPL कार्ड", "BPL card", "BPL କାର୍ଡ"),
    features: ["lines"],
    looks: T(
      "BPL / गरीबी रेखा कार्ड: पंचायत या राशन विभाग का कार्ड या पुस्तिका, जिसमें परिवार के सदस्यों के नाम होते हैं।",
      "BPL card: a card or booklet from the panchayat or food department listing the family members.",
      "BPL କାର୍ଡ: ପଞ୍ଚାୟତ ବା ଖାଦ୍ୟ ବିଭାଗର କାର୍ଡ ବା ପୁସ୍ତିକା, ଯେଉଁଥିରେ ପରିବାର ସଦସ୍ୟଙ୍କ ନାମ ଥାଏ।",
    ),
  },
  bank: {
    shape: "booklet",
    color: "#1f4e9c",
    title: T("पासबुक", "Passbook", "ପାସବୁକ"),
    features: ["lines", "number"],
    looks: T(
      "बैंक पासबुक: बैंक की छोटी किताब। पहले पन्ने पर आपका नाम, खाता नंबर और IFSC कोड लिखा होता है।",
      "Bank passbook: the bank's small book. The first page shows your name, account number and IFSC code.",
      "ବ୍ୟାଙ୍କ ପାସବୁକ: ବ୍ୟାଙ୍କର ଛୋଟ ବହି। ପ୍ରଥମ ପୃଷ୍ଠାରେ ଆପଣଙ୍କ ନାମ, ଖାତା ନମ୍ବର ଓ IFSC କୋଡ୍ ଲେଖା ଥାଏ।",
    ),
  },
  age: {
    shape: "paper",
    color: "#8a5cd6",
    title: T("जन्म प्रमाण पत्र", "Birth certificate", "ଜନ୍ମ ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp"],
    looks: T(
      "उम्र का सबूत: जन्म प्रमाण पत्र, जिस पर जन्म की तारीख और जारी करने वाले दफ़्तर की मुहर हो।",
      "Age proof: a birth certificate showing the date of birth and the issuing office's stamp.",
      "ବୟସ ପ୍ରମାଣ: ଜନ୍ମ ପ୍ରମାଣପତ୍ର, ଯେଉଁଥିରେ ଜନ୍ମ ତାରିଖ ଓ ଜାରି କରୁଥିବା ଅଫିସର ମୋହର ଥାଏ।",
    ),
  },
  school: {
    shape: "paper",
    color: "#6a4fd1",
    title: T("स्कूल की पर्ची", "School slip", "ସ୍କୁଲ ରସିଦ"),
    features: ["lines", "table", "stamp"],
    looks: T(
      "स्कूल या कॉलेज की पर्ची: दाख़िले या फ़ीस की रसीद, जिस पर कक्षा और स्कूल का नाम हो।",
      "School or college slip: an admission or fee receipt showing the class and the school's name.",
      "ସ୍କୁଲ ବା କଲେଜ ରସିଦ: ଆଡମିସନ୍ ବା ଫି ରସିଦ, ଯେଉଁଥିରେ ଶ୍ରେଣୀ ଓ ସ୍କୁଲର ନାମ ଥାଏ।",
    ),
  },
  prescription: {
    shape: "paper",
    color: "#2f6fd6",
    title: T("डॉक्टर की पर्ची", "Doctor's note", "ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପସନ"),
    features: ["rx", "lines", "signatures"],
    looks: T(
      "डॉक्टर की पर्ची: डॉक्टर ने लिखा हो कि कौन सा उपकरण चाहिए, साथ में डॉक्टर का नाम और हस्ताक्षर।",
      "Doctor's note: the doctor writes which device is needed, with their name and signature.",
      "ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପସନ: କେଉଁ ଉପକରଣ ଦରକାର ଡାକ୍ତର ଲେଖିଥିବେ, ସହିତ ତାଙ୍କ ନାମ ଓ ଦସ୍ତଖତ।",
    ),
  },
  land_record: {
    shape: "paper",
    color: "#2e9e5b",
    title: T("खतौनी / ROR", "Land record", "ଜମି ରେକର୍ଡ"),
    features: ["table", "stamp"],
    looks: T(
      "ज़मीन का कागज़ (खतौनी / पट्टा / ROR): तालिका वाला कागज़, जिसमें खसरा नंबर, रकबा और मालिक का नाम होता है।",
      "Land record (khatauni / patta / RoR): a paper with a table showing plot number, area and owner's name.",
      "ଜମି କାଗଜ (ପଟ୍ଟା / ROR / ଖତିୟାନ): ସାରଣୀ ଥିବା କାଗଜ, ଯେଉଁଥିରେ ପ୍ଲଟ ନମ୍ବର, ପରିମାଣ ଓ ମାଲିକଙ୍କ ନାମ ଥାଏ।",
    ),
  },
  crop_details: {
    shape: "paper",
    color: "#6b9e2e",
    title: T("फसल का विवरण", "Crop details", "ଫସଲ ବିବରଣୀ"),
    features: ["sprout", "table"],
    looks: T(
      "फसल का विवरण: कौन सी फसल बोई है और कितनी ज़मीन पर — पटवारी या कृषि दफ़्तर से पता चलता है।",
      "Crop details: which crop is sown and on how much land — from the patwari or agriculture office.",
      "ଫସଲ ବିବରଣୀ: କେଉଁ ଫସଲ ବୁଣାଯାଇଛି ଓ କେତେ ଜମିରେ — କୃଷି ଅଫିସରୁ ଜାଣିହେବ।",
    ),
  },
  tenancy: {
    shape: "paper",
    color: "#a0522d",
    title: T("बटाई समझौता", "Tenancy agreement", "ଭାଗଚାଷ ଚୁକ୍ତି"),
    features: ["lines", "signatures"],
    looks: T(
      "बटाई या किराये का समझौता: ज़मीन मालिक और किसान के बीच लिखा हुआ कागज़, दोनों के हस्ताक्षर के साथ।",
      "Tenancy agreement: a written paper between the landowner and the farmer, signed by both.",
      "ଭାଗଚାଷ ଚୁକ୍ତି: ଜମି ମାଲିକ ଓ ଚାଷୀଙ୍କ ମଧ୍ୟରେ ଲେଖା କାଗଜ, ଦୁହିଁଙ୍କ ଦସ୍ତଖତ ସହ।",
    ),
  },
  ration_card: {
    shape: "booklet",
    color: "#2e7d32",
    title: T("राशन कार्ड", "Ration card", "ରାସନ କାର୍ଡ"),
    features: ["lines"],
    looks: T(
      "राशन कार्ड: परिवार के सदस्यों के नाम वाला कार्ड या पुस्तिका।",
      "Ration card: a card or booklet listing the family members.",
      "ରାସନ କାର୍ଡ: ପରିବାର ସଦସ୍ୟଙ୍କ ନାମ ଥିବା କାର୍ଡ ବା ପୁସ୍ତିକା।",
    ),
  },
  job_card: {
    shape: "booklet",
    color: "#6d4c41",
    title: T("जॉब कार्ड", "Job card", "ଜବ କାର୍ଡ"),
    features: ["photo", "lines"],
    looks: T(
      "मनरेगा जॉब कार्ड: पुस्तिका जिसमें परिवार के काम करने वाले सदस्यों के नाम और फोटो होते हैं।",
      "MGNREGS job card: a booklet with the names and photos of the family's working members.",
      "ମନରେଗା ଜବ କାର୍ଡ: ପୁସ୍ତିକା, ଯେଉଁଥିରେ ପରିବାରର କାମ କରୁଥିବା ସଦସ୍ୟଙ୍କ ନାମ ଓ ଫଟୋ ଥାଏ।",
    ),
  },
};

export const SAMPLE_NOTE = T(
  "यह सिर्फ़ पहचानने के लिए नमूना चित्र है — असली कागज़ थोड़ा अलग दिख सकता है।",
  "This is only a sample picture to help you recognise it — the real paper may look a little different.",
  "ଏହା କେବଳ ଚିହ୍ନିବା ପାଇଁ ନମୁନା ଚିତ୍ର — ଅସଲ କାଗଜ ଟିକେ ଅଲଗା ଦେଖାଯାଇପାରେ।",
);
