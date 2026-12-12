/**
 * "What does this paper look like?" — simplified sample pictures for every document the app asks for.
 * Drawn as plain SVG (components/DocPicture.tsx), always stamped "नमूना / SAMPLE", with placeholder numbers,
 * no government emblems or real logos: they help people recognise a paper, they are not replicas.
 * Facts here are generic; the UDID colour bands come from the UDID Rules 2024 Gazette (p. 19).
 */
import type { Lang } from "../core/types";

export type DocShape = "card" | "booklet" | "paper" | "photo" | "cheque" | "phone";
export type DocFeature = "photo" | "qr" | "lines" | "number" | "code" | "stamp" | "table" | "rx" | "signatures" | "sprout";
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
  // Papers of the scheme cards (see doc-match.ts).
  form: {
    shape: "paper",
    color: "#1f7a8c",
    title: T("आवेदन फ़ॉर्म", "Application form", "ଆବେଦନ ଫର୍ମ"),
    features: ["photo", "table"],
    looks: T(
      "आवेदन फ़ॉर्म: छपा हुआ फ़ॉर्म, जिसमें नाम, पता और बाकी जानकारी भरनी होती है। यह दफ़्तर या सरकारी वेबसाइट से मिलता है।",
      "Application form: a printed form where you fill in your name, address and other details. You get it from the office or the official website.",
      "ଆବେଦନ ଫର୍ମ: ଛପା ଫର୍ମ, ଯେଉଁଥିରେ ନାମ, ଠିକଣା ଓ ଅନ୍ୟ ତଥ୍ୟ ଭରିବାକୁ ହୁଏ। ଏହା ଅଫିସ ବା ସରକାରୀ ୱେବସାଇଟରୁ ମିଳେ।",
    ),
  },
  consent: {
    shape: "paper",
    color: "#1f7a8c",
    title: T("सहमति फ़ॉर्म", "Consent form", "ସମ୍ମତି ଫର୍ମ"),
    features: ["lines", "signatures"],
    looks: T(
      "सहमति फ़ॉर्म: छपा हुआ कागज़, जिस पर आप अपनी मंज़ूरी देकर हस्ताक्षर या अँगूठा लगाते हैं।",
      "Consent form: a printed paper on which you agree by signing or giving a thumbprint.",
      "ସମ୍ମତି ଫର୍ମ: ଛପା କାଗଜ, ଯେଉଁଥିରେ ଆପଣ ସମ୍ମତି ଦେଇ ଦସ୍ତଖତ ବା ଟିପଚିହ୍ନ ଦିଅନ୍ତି।",
    ),
  },
  id_card: {
    shape: "card",
    color: "#5b6abf",
    title: T("पहचान पत्र", "Identity card", "ପରିଚୟ ପତ୍ର"),
    features: ["photo", "lines", "number"],
    looks: T(
      "पहचान पत्र: सरकारी दफ़्तर का दिया कार्ड, जिस पर आपकी फोटो, नाम और एक नंबर हो।",
      "Identity card: a card given by a government office with your photo, name and a number.",
      "ପରିଚୟ ପତ୍ର: ସରକାରୀ ଅଫିସ ଦେଇଥିବା କାର୍ଡ, ଯେଉଁଥିରେ ଆପଣଙ୍କ ଫଟୋ, ନାମ ଓ ଏକ ନମ୍ବର ଥାଏ।",
    ),
  },
  pan: {
    shape: "card",
    color: "#2a6f97",
    title: T("पैन कार्ड", "PAN card", "ପାନ କାର୍ଡ"),
    features: ["photo", "lines", "code"],
    looks: T(
      "पैन कार्ड: आयकर विभाग का कार्ड, जिस पर फोटो, नाम और 10 अक्षर-अंकों का पैन नंबर होता है।",
      "PAN card: an Income Tax Department card with your photo, name and a 10-character PAN number.",
      "ପାନ କାର୍ଡ: ଆୟକର ବିଭାଗର କାର୍ଡ, ଯେଉଁଥିରେ ଫଟୋ, ନାମ ଓ 10 ଅକ୍ଷର-ଅଙ୍କର ପାନ ନମ୍ବର ଥାଏ।",
    ),
  },
  worker_card: {
    shape: "card",
    color: "#e07a1f",
    title: T("श्रमिक कार्ड", "Worker card", "ଶ୍ରମିକ କାର୍ଡ"),
    features: ["photo", "lines", "number"],
    looks: T(
      "श्रमिक पंजीयन कार्ड: श्रम विभाग या कर्मकार मंडल का कार्ड, जिस पर मज़दूर का नाम, फोटो और पंजीयन नंबर होता है।",
      "Worker registration card: a card from the labour department or workers' board with the worker's name, photo and registration number.",
      "ଶ୍ରମିକ ପଞ୍ଜୀକରଣ କାର୍ଡ: ଶ୍ରମ ବିଭାଗ ବା ଶ୍ରମିକ ବୋର୍ଡର କାର୍ଡ, ଯେଉଁଥିରେ ନାମ, ଫଟୋ ଓ ପଞ୍ଜୀକରଣ ନମ୍ବର ଥାଏ।",
    ),
  },
  eshram: {
    shape: "card",
    color: "#c2571a",
    title: T("ई-श्रम कार्ड", "e-Shram card", "ଇ-ଶ୍ରମ କାର୍ଡ"),
    features: ["photo", "lines", "number"],
    looks: T(
      "ई-श्रम कार्ड: फोटो वाला कार्ड, जिस पर 12 अंकों का UAN नंबर होता है।",
      "e-Shram card: a photo card with a 12-digit UAN number.",
      "ଇ-ଶ୍ରମ କାର୍ଡ: ଫଟୋ ଥିବା କାର୍ଡ, ଯେଉଁଥିରେ 12 ଅଙ୍କର UAN ନମ୍ବର ଥାଏ।",
    ),
  },
  death_cert: {
    shape: "paper",
    color: "#5f5a66",
    title: T("मृत्यु प्रमाण पत्र", "Death certificate", "ମୃତ୍ୟୁ ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "मृत्यु प्रमाण पत्र: नगरपालिका, पंचायत या अस्पताल के रजिस्ट्रार का कागज़, जिस पर नाम, मृत्यु की तारीख और मुहर होती है।",
      "Death certificate: a paper from the municipality, panchayat or hospital registrar showing the name, date of death and a stamp.",
      "ମୃତ୍ୟୁ ପ୍ରମାଣପତ୍ର: ପୌରସଂସ୍ଥା, ପଞ୍ଚାୟତ ବା ହସ୍ପିଟାଲ ରେଜିଷ୍ଟ୍ରାରଙ୍କ କାଗଜ, ଯେଉଁଥିରେ ନାମ, ମୃତ୍ୟୁ ତାରିଖ ଓ ମୋହର ଥାଏ।",
    ),
  },
  caste: {
    shape: "paper",
    color: "#b5532c",
    title: T("जाति प्रमाण पत्र", "Caste certificate", "ଜାତି ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "जाति प्रमाण पत्र: सरकारी अधिकारी का कागज़, जिस पर आपका नाम, जाति, मुहर और हस्ताक्षर होते हैं।",
      "Caste certificate: a paper from a government officer with your name, caste, a stamp and a signature.",
      "ଜାତି ପ୍ରମାଣପତ୍ର: ସରକାରୀ ଅଧିକାରୀଙ୍କ କାଗଜ, ଯେଉଁଥିରେ ନାମ, ଜାତି, ମୋହର ଓ ଦସ୍ତଖତ ଥାଏ।",
    ),
  },
  domicile: {
    shape: "paper",
    color: "#2e9e5b",
    title: T("निवास प्रमाण पत्र", "Residence proof", "ବାସସ୍ଥାନ ପ୍ରମାଣ"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "निवास प्रमाण पत्र: सरकारी अधिकारी का कागज़, जिसमें लिखा होता है कि आप किस राज्य और गाँव या शहर के रहने वाले हैं।",
      "Residence certificate: a paper from a government officer saying which state and village or town you live in.",
      "ବାସସ୍ଥାନ ପ୍ରମାଣପତ୍ର: ସରକାରୀ ଅଧିକାରୀଙ୍କ କାଗଜ, ଯେଉଁଥିରେ ଆପଣ କେଉଁ ରାଜ୍ୟ ଓ ଗାଁ ବା ସହରର ବାସିନ୍ଦା ଲେଖା ଥାଏ।",
    ),
  },
  marriage: {
    shape: "paper",
    color: "#c2315f",
    title: T("विवाह प्रमाण पत्र", "Marriage proof", "ବିବାହ ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "विवाह प्रमाण पत्र: कागज़ जिस पर पति-पत्नी के नाम, शादी की तारीख, मुहर और हस्ताक्षर होते हैं।",
      "Marriage certificate: a paper with the names of husband and wife, the wedding date, a stamp and signatures.",
      "ବିବାହ ପ୍ରମାଣପତ୍ର: କାଗଜ ଯେଉଁଥିରେ ସ୍ୱାମୀ-ସ୍ତ୍ରୀଙ୍କ ନାମ, ବିବାହ ତାରିଖ, ମୋହର ଓ ଦସ୍ତଖତ ଥାଏ।",
    ),
  },
  marksheet: {
    shape: "paper",
    color: "#6a4fd1",
    title: T("मार्कशीट", "Marksheet", "ମାର୍କସିଟ"),
    features: ["table", "stamp", "signatures"],
    looks: T(
      "मार्कशीट या पास होने का प्रमाण पत्र: बोर्ड या स्कूल का कागज़, जिसमें विषय और नंबर की तालिका होती है।",
      "Marksheet or pass certificate: a paper from the board or school with a table of subjects and marks.",
      "ମାର୍କସିଟ ବା ପାସ ପ୍ରମାଣପତ୍ର: ବୋର୍ଡ ବା ସ୍କୁଲର କାଗଜ, ଯେଉଁଥିରେ ବିଷୟ ଓ ନମ୍ବରର ସାରଣୀ ଥାଏ।",
    ),
  },
  certificate: {
    shape: "paper",
    color: "#b8860b",
    title: T("प्रमाण पत्र", "Certificate", "ପ୍ରମାଣପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "प्रमाण पत्र: संस्था या दफ़्तर का कागज़, जिस पर आपका नाम, मुहर और हस्ताक्षर होते हैं।",
      "Certificate: a paper from the institution or office with your name, a stamp and a signature.",
      "ପ୍ରମାଣପତ୍ର: ସଂସ୍ଥା ବା ଅଫିସର କାଗଜ, ଯେଉଁଥିରେ ଆପଣଙ୍କ ନାମ, ମୋହର ଓ ଦସ୍ତଖତ ଥାଏ।",
    ),
  },
  medical_cert: {
    shape: "paper",
    color: "#2f6fd6",
    title: T("मेडिकल प्रमाण पत्र", "Medical certificate", "ମେଡିକାଲ ପ୍ରମାଣ"),
    features: ["rx", "lines", "stamp", "signatures"],
    looks: T(
      "मेडिकल प्रमाण पत्र: डॉक्टर या मेडिकल बोर्ड का कागज़, जिस पर आपका नाम, डॉक्टर के हस्ताक्षर और मुहर होती है।",
      "Medical certificate: a paper from a doctor or medical board with your name, the doctor's signature and a stamp.",
      "ମେଡିକାଲ ପ୍ରମାଣପତ୍ର: ଡାକ୍ତର ବା ମେଡିକାଲ ବୋର୍ଡର କାଗଜ, ଯେଉଁଥିରେ ନାମ, ଡାକ୍ତରଙ୍କ ଦସ୍ତଖତ ଓ ମୋହର ଥାଏ।",
    ),
  },
  declaration: {
    shape: "paper",
    color: "#7a5a45",
    title: T("घोषणा पत्र", "Declaration", "ଘୋଷଣାପତ୍ର"),
    features: ["lines", "signatures"],
    looks: T(
      "घोषणा या शपथ पत्र: कागज़ जिस पर आप लिखकर बताते हैं कि दी गई जानकारी सच है, और हस्ताक्षर करते हैं। दफ़्तर से पूछिए कि सादा कागज़ चलेगा या स्टाम्प पेपर चाहिए।",
      "Declaration or affidavit: a paper where you state in writing that your details are true, and sign it. Ask the office if plain paper is fine or stamp paper is needed.",
      "ଘୋଷଣା ବା ଶପଥପତ୍ର: କାଗଜ ଯେଉଁଥିରେ ଆପଣ ଲେଖନ୍ତି ଯେ ଦେଇଥିବା ତଥ୍ୟ ସତ, ଏବଂ ଦସ୍ତଖତ କରନ୍ତି। ସାଦା କାଗଜ ଚଳିବ ନା ଷ୍ଟାମ୍ପ ପେପର ଦରକାର, ଅଫିସରେ ପଚାରନ୍ତୁ।",
    ),
  },
  cheque: {
    shape: "cheque",
    color: "#1f4e9c",
    title: T("रद्द चेक", "Cancelled cheque", "ବାତିଲ ଚେକ"),
    features: [],
    looks: T(
      "रद्द चेक: आपकी चेकबुक का एक चेक, जिस पर दो लकीरें खींचकर CANCELLED लिखा हो। इससे खाता नंबर और IFSC पता चलता है। इस पर हस्ताक्षर न करें।",
      "Cancelled cheque: one cheque from your chequebook with two lines across it and CANCELLED written on it. It shows the account number and IFSC. Do not sign it.",
      "ବାତିଲ ଚେକ: ଚେକବହିର ଗୋଟିଏ ଚେକ, ଯାହା ଉପରେ ଦୁଇଟି ଗାର ଟାଣି CANCELLED ଲେଖାଯାଇଥାଏ। ଏଥିରୁ ଖାତା ନମ୍ବର ଓ IFSC ଜଣାପଡ଼େ। ଏଥିରେ ଦସ୍ତଖତ କରନ୍ତୁ ନାହିଁ।",
    ),
  },
  statement: {
    shape: "paper",
    color: "#1f4e9c",
    title: T("बैंक स्टेटमेंट", "Bank statement", "ବ୍ୟାଙ୍କ ଷ୍ଟେଟମେଣ୍ଟ"),
    features: ["lines", "table"],
    looks: T(
      "बैंक स्टेटमेंट: बैंक से छपा कागज़, जिसमें तारीख के साथ खाते में आए और निकाले गए पैसों की तालिका होती है।",
      "Bank statement: a paper printed by the bank with a dated table of money paid in and taken out.",
      "ବ୍ୟାଙ୍କ ଷ୍ଟେଟମେଣ୍ଟ: ବ୍ୟାଙ୍କରୁ ଛପା କାଗଜ, ଯେଉଁଥିରେ ତାରିଖ ସହ ଜମା ଓ ଉଠା ଟଙ୍କାର ସାରଣୀ ଥାଏ।",
    ),
  },
  transgender: {
    shape: "card",
    color: "#8a5cd6",
    title: T("ट्रांसजेंडर पहचान पत्र", "Transgender ID", "ଟ୍ରାନ୍ସଜେଣ୍ଡର ପରିଚୟ"),
    features: ["photo", "lines", "number"],
    looks: T(
      "ट्रांसजेंडर प्रमाण पत्र और पहचान पत्र: ज़िला मजिस्ट्रेट का दिया कागज़ या कार्ड, जिस पर नाम और फोटो होती है।",
      "Transgender certificate and identity card: given by the District Magistrate, with your name and photo.",
      "ଟ୍ରାନ୍ସଜେଣ୍ଡର ପ୍ରମାଣପତ୍ର ଓ ପରିଚୟ ପତ୍ର: ଜିଲ୍ଲା ମାଜିଷ୍ଟ୍ରେଟଙ୍କ ଦେଇଥିବା କାଗଜ ବା କାର୍ଡ, ଯେଉଁଥିରେ ନାମ ଓ ଫଟୋ ଥାଏ।",
    ),
  },
  mch_card: {
    shape: "booklet",
    color: "#d6457a",
    title: T("जच्चा-बच्चा", "MCP card", "ମା ଓ ଶିଶୁ"),
    features: ["lines"],
    looks: T(
      "जच्चा-बच्चा (MCP) कार्ड: आँगनवाड़ी, आशा या अस्पताल से मिली पुस्तिका, जिसमें गर्भ की जाँच और बच्चे के टीके लिखे जाते हैं।",
      "Mother and child (MCP) card: a booklet from the anganwadi, ASHA or hospital recording pregnancy check-ups and the child's vaccines.",
      "ମା ଓ ଶିଶୁ (MCP) କାର୍ଡ: ଅଙ୍ଗନୱାଡ଼ି, ଆଶା ବା ହସ୍ପିଟାଲରୁ ମିଳିଥିବା ପୁସ୍ତିକା, ଯେଉଁଥିରେ ଗର୍ଭ ପରୀକ୍ଷା ଓ ଶିଶୁର ଟିକା ଲେଖାଯାଏ।",
    ),
  },
  vending: {
    shape: "card",
    color: "#3f8f5f",
    title: T("वेंडिंग प्रमाण पत्र", "Vending certificate", "ଭେଣ୍ଡିଂ ପ୍ରମାଣପତ୍ର"),
    features: ["photo", "lines", "number"],
    looks: T(
      "वेंडिंग प्रमाण पत्र या सिफ़ारिश पत्र: नगर निकाय का कागज़ या कार्ड, जिस पर रेहड़ी-पटरी वाले का नाम और काम की जगह हो।",
      "Vending certificate or recommendation letter: a paper or card from the town body with the street vendor's name and place of work.",
      "ଭେଣ୍ଡିଂ ପ୍ରମାଣପତ୍ର ବା ସୁପାରିଶ ପତ୍ର: ପୌରସଂସ୍ଥାର କାଗଜ ବା କାର୍ଡ, ଯେଉଁଥିରେ ଉଠା ଦୋକାନୀଙ୍କ ନାମ ଓ କାମର ଜାଗା ଥାଏ।",
    ),
  },
  report: {
    shape: "booklet",
    color: "#31708f",
    title: T("प्रोजेक्ट रिपोर्ट", "Project report", "ପ୍ରୋଜେକ୍ଟ ରିପୋର୍ଟ"),
    features: ["lines"],
    looks: T(
      "प्रोजेक्ट रिपोर्ट: कुछ पन्ने, जिनमें लिखा हो कि आप कौन सा काम शुरू करेंगे, कितना खर्च और कितनी कमाई होगी।",
      "Project report: a few pages saying what business you will start, what it will cost and what it may earn.",
      "ପ୍ରୋଜେକ୍ଟ ରିପୋର୍ଟ: କିଛି ପୃଷ୍ଠା, ଯେଉଁଥିରେ କେଉଁ କାମ ଆରମ୍ଭ କରିବେ, କେତେ ଖର୍ଚ୍ଚ ଓ କେତେ ଆୟ ହେବ ଲେଖାଥାଏ।",
    ),
  },
  receipt: {
    shape: "paper",
    color: "#607d3b",
    title: T("रसीद / बिल", "Receipt / bill", "ରସିଦ / ବିଲ"),
    features: ["table", "signatures"],
    looks: T(
      "रसीद या बिल: दुकान या संस्था का कागज़, जिसमें तारीख, सामान या फ़ीस और रकम लिखी होती है।",
      "Receipt or bill: a paper from the shop or institution with the date, the item or fee and the amount.",
      "ରସିଦ ବା ବିଲ: ଦୋକାନ ବା ସଂସ୍ଥାର କାଗଜ, ଯେଉଁଥିରେ ତାରିଖ, ଜିନିଷ ବା ଫି ଓ ଟଙ୍କା ଲେଖାଥାଏ।",
    ),
  },
  office_letter: {
    shape: "paper",
    color: "#8c3b2e",
    title: T("सरकारी पत्र", "Official letter", "ସରକାରୀ ପତ୍ର"),
    features: ["lines", "stamp", "signatures"],
    looks: T(
      "दफ़्तर का पत्र: संबंधित दफ़्तर या काम देने वाले का कागज़, जिस पर आपका नाम, तारीख, मुहर और हस्ताक्षर होते हैं।",
      "Official letter: a paper from the office concerned or the employer with your name, the date, a stamp and a signature.",
      "ଅଫିସ ପତ୍ର: ସମ୍ପୃକ୍ତ ଅଫିସ ବା କାମ ଦେଇଥିବା ବ୍ୟକ୍ତିଙ୍କ କାଗଜ, ଯେଉଁଥିରେ ନାମ, ତାରିଖ, ମୋହର ଓ ଦସ୍ତଖତ ଥାଏ।",
    ),
  },
  fir: {
    shape: "paper",
    color: "#33415c",
    title: T("FIR की कॉपी", "FIR copy", "FIR ନକଲ"),
    features: ["table", "stamp", "signatures"],
    looks: T(
      "FIR की कॉपी: थाने से मिला कागज़, जिस पर FIR नंबर, तारीख और पुलिस की मुहर होती है।",
      "FIR copy: a paper from the police station with the FIR number, date and police stamp.",
      "FIR ନକଲ: ଥାନାରୁ ମିଳିଥିବା କାଗଜ, ଯେଉଁଥିରେ FIR ନମ୍ବର, ତାରିଖ ଓ ପୋଲିସ ମୋହର ଥାଏ।",
    ),
  },
  lease: {
    shape: "paper",
    color: "#a0522d",
    title: T("लीज़ पत्र", "Lease deed", "ଲିଜ ଦଲିଲ"),
    features: ["lines", "signatures"],
    looks: T(
      "लीज़ या किरायानामा: ज़मीन या जगह किराये पर लेने का लिखा समझौता, दोनों पक्षों के हस्ताक्षर के साथ।",
      "Lease deed: a written agreement to rent land or a place, signed by both sides.",
      "ଲିଜ ଦଲିଲ: ଜମି ବା ଜାଗା ଭଡ଼ାରେ ନେବାର ଲେଖା ଚୁକ୍ତି, ଦୁଇ ପକ୍ଷଙ୍କ ଦସ୍ତଖତ ସହ।",
    ),
  },
  enrol_slip: {
    shape: "paper",
    color: "#ff9a1f",
    title: T("पंजीकरण पर्ची", "Registration slip", "ପଞ୍ଜୀକରଣ ସ୍ଲିପ"),
    features: ["number", "lines"],
    looks: T(
      "पंजीकरण पर्ची: नाम दर्ज कराने पर मिली पर्ची या मैसेज, जिस पर नामांकन या रजिस्ट्रेशन नंबर होता है।",
      "Registration slip: the slip or message you get on registering, with your enrolment or registration number.",
      "ପଞ୍ଜୀକରଣ ସ୍ଲିପ: ନାମ ଲେଖାଇଲେ ମିଳୁଥିବା ସ୍ଲିପ ବା ମେସେଜ, ଯେଉଁଥିରେ ପଞ୍ଜୀକରଣ ନମ୍ବର ଥାଏ।",
    ),
  },
  mobile: {
    shape: "phone",
    color: "#3b1f0e",
    title: T("मोबाइल नंबर", "Mobile number", "ମୋବାଇଲ ନମ୍ବର"),
    features: [],
    looks: T(
      "मोबाइल: अपना चालू फ़ोन साथ रखें, उस पर OTP आ सकता है। OTP किसी अनजान को न बताएँ।",
      "Mobile: keep your working phone with you, an OTP may come on it. Never tell the OTP to a stranger.",
      "ମୋବାଇଲ: ନିଜର ଚାଲୁ ଫୋନ ସାଥିରେ ରଖନ୍ତୁ, ସେଥିରେ OTP ଆସିପାରେ। OTP କୌଣସି ଅଜଣା ଲୋକଙ୍କୁ କୁହନ୍ତୁ ନାହିଁ।",
    ),
  },
  rail_concession: {
    shape: "paper",
    color: "#8b1e3f",
    title: T("रेल रियायत पत्र", "Rail concession", "ରେଳ ରିହାତି ପତ୍ର"),
    features: ["photo", "lines", "stamp", "signatures"],
    looks: T(
      "रेल रियायत प्रमाण पत्र: तय फ़ॉर्म पर डॉक्टर का भरा कागज़, जिस पर डॉक्टर के हस्ताक्षर और अस्पताल की मुहर होती है।",
      "Railway concession certificate: the set form filled in by a doctor, with the doctor's signature and the hospital stamp.",
      "ରେଳ ରିହାତି ପ୍ରମାଣପତ୍ର: ନିର୍ଦ୍ଧାରିତ ଫର୍ମରେ ଡାକ୍ତରଙ୍କ ଭରା କାଗଜ, ଯେଉଁଥିରେ ଡାକ୍ତରଙ୍କ ଦସ୍ତଖତ ଓ ହସ୍ପିଟାଲ ମୋହର ଥାଏ।",
    ),
  },
};

export const SAMPLE_NOTE = T(
  "यह सिर्फ़ पहचानने के लिए नमूना चित्र है — असली कागज़ थोड़ा अलग दिख सकता है।",
  "This is only a sample picture to help you recognise it — the real paper may look a little different.",
  "ଏହା କେବଳ ଚିହ୍ନିବା ପାଇଁ ନମୁନା ଚିତ୍ର — ଅସଲ କାଗଜ ଟିକେ ଅଲଗା ଦେଖାଯାଇପାରେ।",
);
