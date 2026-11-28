import { requiredFields } from "../core/rules";
import type { Session } from "../core/session";
import type { Lang } from "../core/types";
import { matchesWord, tokenize } from "../core/normalize";
import { pick } from "../core/i18n";

export interface Chip {
  key: string;
  icon: string;
  label: string;
  confirmed: boolean;
}

const DEVICE: Record<string, [string, string, string]> = {
  wheelchair: ["व्हीलचेयर", "Wheelchair", "ହୁଇଲଚେୟାର"],
  tricycle: ["ट्राईसाइकिल", "Tricycle", "ଟ୍ରାଇସାଇକେଲ"],
  hearing_aid: ["सुनने की मशीन", "Hearing aid", "ଶ୍ରବଣ ଯନ୍ତ୍ର"],
  crutches: ["बैसाखी", "Crutches", "କ୍ରଚ"],
  prosthesis: ["कृत्रिम अंग", "Artificial limb", "କୃତ୍ରିମ ଅଙ୍ଗ"],
  walker: ["वॉकर", "Walker", "ୱାକର"],
};

const t = (lang: Lang, hi: string, en: string, or: string) => pick(lang)(hi, en, or);

/** What the app has understood so far, as pop-in chips. */
export function factChips(s: Session): Chip[] {
  const L = s.lang;
  const chips: Chip[] = [];
  for (const n of s.needs) {
    if (n === "device") {
      const d = s.device ? DEVICE[s.device] : undefined;
      chips.push({ key: "need-device", icon: "♿", label: d ? t(L, d[0], d[1], d[2]) : t(L, "उपकरण", "Device", "ଉପକରଣ"), confirmed: true });
    }
    if (n === "pension") chips.push({ key: "need-pension", icon: "💰", label: t(L, "पेंशन", "Pension", "ପେନସନ"), confirmed: true });
    if (n === "education") chips.push({ key: "need-education", icon: "🎓", label: t(L, "पढ़ाई", "Education", "ପାଠପଢ଼ା"), confirmed: true });
    const FARM: Partial<Record<string, [string, string, string, string]>> = {
      farm_income: ["🌾", "किसान सम्मान निधि", "Farmer income support", "କୃଷକ ସହାୟତା"],
      crop_insurance: ["🌧", "फसल बीमा", "Crop insurance", "ଫସଲ ବୀମା"],
      farm_credit: ["💳", "किसान क्रेडिट कार्ड", "Kisan Credit Card", "କିଷାନ କ୍ରେଡିଟ କାର୍ଡ"],
      farm_pension: ["👴", "किसान पेंशन", "Farmer pension", "କୃଷକ ପେନସନ"],
    };
    const fc = FARM[n];
    if (fc) chips.push({ key: `need-${n}`, icon: fc[0], label: t(L, fc[1], fc[2], fc[3]), confirmed: true });
    if (n === "udid" && !s.facts.certificate) chips.push({ key: "need-udid", icon: "🪪", label: t(L, "प्रमाण पत्र", "Certificate", "ପ୍ରମାଣପତ୍ର"), confirmed: true });
  }
  const f = s.facts;
  if (f.age) chips.push({ key: "age", icon: "🎂", label: f.age.display ?? String(f.age.value), confirmed: f.age.confirmed });
  if (f.certificate) {
    const v = f.certificate.value;
    const label =
      v === "yes"
        ? t(L, "प्रमाण पत्र है", "Has certificate", "ପ୍ରମାଣପତ୍ର ଅଛି")
        : v === "applied"
          ? t(L, "आवेदन किया", "Applied", "ଆବେଦନ କରିଛୁ")
          : t(L, "प्रमाण पत्र नहीं", "No certificate", "ପ୍ରମାଣପତ୍ର ନାହିଁ");
    chips.push({ key: "certificate", icon: v === "yes" ? "✅" : v === "applied" ? "⏳" : "📝", label, confirmed: f.certificate.confirmed });
  }
  if (f.disabilityPercent) chips.push({ key: "pct", icon: "📊", label: f.disabilityPercent.display ?? "", confirmed: f.disabilityPercent.confirmed });
  if (f.studyClass) chips.push({ key: "class", icon: "📚", label: f.studyClass.display ?? "", confirmed: f.studyClass.confirmed });
  if (f.monthlyIncome) chips.push({ key: "income", icon: "🪙", label: f.monthlyIncome.display ?? "", confirmed: f.monthlyIncome.confirmed });
  // agriculture sector
  if (f.farmerType) {
    const ft: Record<string, [string, string, string, string]> = {
      owner: ["🌾", "अपनी ज़मीन", "Own land", "ନିଜ ଜମି"],
      tenant: ["🤝", "बटाईदार", "Tenant / sharecropper", "ଭାଗଚାଷୀ"],
      labourer: ["👷", "खेत मज़दूर", "Farm labourer", "କୃଷି ଶ୍ରମିକ"],
    };
    const x = ft[String(f.farmerType.value)];
    if (x) chips.push({ key: "farmerType", icon: x[0], label: t(L, x[1], x[2], x[3]), confirmed: f.farmerType.confirmed });
  }
  if (f.landHectares) chips.push({ key: "land", icon: "📐", label: f.landHectares.display ?? "", confirmed: f.landHectares.confirmed });
  if (f.inOdisha && s.needs.some((n) => n.startsWith("farm_") || n === "crop_insurance"))
    chips.push({ key: "inOdisha", icon: "📍", label: f.inOdisha.value === true ? t(L, "ओडिशा", "Odisha", "ଓଡ଼ିଶା") : t(L, "ओडिशा से बाहर", "Outside Odisha", "ଓଡ଼ିଶା ବାହାରେ"), confirmed: true });
  if (f.hasKcc) chips.push({ key: "kcc", icon: "💳", label: f.hasKcc.value === true ? t(L, "KCC है", "Has KCC", "KCC ଅଛି") : t(L, "KCC नहीं", "No KCC", "KCC ନାହିଁ"), confirmed: true });
  if (f.incomeTaxPayer) chips.push({ key: "tax", icon: "🧾", label: f.incomeTaxPayer.value === true ? t(L, "टैक्स भरते हैं", "Pays income tax", "ଆୟକର ଦିଅନ୍ତି") : t(L, "टैक्स नहीं", "No income tax", "ଆୟକର ନାହିଁ"), confirmed: true });
  if (f.bpl) chips.push({ key: "bpl", icon: "📒", label: f.bpl.value === true ? t(L, "BPL कार्ड है", "Has BPL card", "BPL କାର୍ଡ ଅଛି") : t(L, "BPL नहीं", "No BPL card", "BPL ନାହିଁ"), confirmed: true });
  if (s.place?.district || s.place?.state) chips.push({ key: "place", icon: "📍", label: s.place.district || s.place.state, confirmed: true });
  return chips;
}

/** Questions done vs total, for the progress dots. */
export function progress(s: Session): { done: number; total: number } {
  if (!s.needs.length) return { done: 0, total: 0 };
  const req = requiredFields(s.needs, s.facts);
  const done = req.filter((f) => s.facts[f]?.confirmed || s.asked.includes(f)).length;
  return { done, total: req.length };
}

const KEY = new Set([
  "wheelchair", "व्हीलचेयर", "pension", "पेंशन", "certificate", "सर्टिफिकेट", "praman", "प्रमाण", "udid", "school", "स्कूल",
  "padhai", "पढ़ाई", "scholarship", "class", "कक्षा", "saal", "साल", "pratishat", "प्रतिशत", "%", "hazaar", "हज़ार", "हजार",
  "lakh", "लाख", "bpl", "kamai", "कमाई", "haan", "हाँ", "हां", "nahi", "नहीं", "machine", "मशीन", "card", "कार्ड", "college",
  "ହୁଇଲଚେୟାର", "ପେନସନ", "ପ୍ରମାଣପତ୍ର", "ସାର୍ଟିଫିକେଟ", "ଶ୍ରେଣୀ", "ବର୍ଷ", "ବୟସ", "ପ୍ରତିଶତ", "ହଜାର", "ଲକ୍ଷ", "ରୋଜଗାର", "ମାସ",
  "ହଁ", "ନା", "ନାହିଁ", "କାର୍ଡ", "ସ୍କୁଲ", "ଛାତ୍ରବୃତ୍ତି", "ଉପକରଣ", "ପାଠପଢ଼ା",
  "kisan", "किसान", "ଚାଷୀ", "କିଷାନ", "acre", "एकड़", "ଏକର", "hectare", "हेक्टेयर", "zameen", "ज़मीन", "ଜମି", "bima", "बीमा", "ବୀମା", "fasal", "फसल", "ଫସଲ",
  "kcc", "loan", "लोन", "batai", "बटाई", "ଭାଗଚାଷୀ", "odisha", "ओडिशा", "ଓଡ଼ିଶା",
].map((w) => w.normalize("NFC")));

/** Highlight the words the app actually picked up on. */
export function isKeyword(word: string): boolean {
  const tok = tokenize(word);
  return tok.some((x) => KEY.has(x) || /^\d/.test(x) || [...KEY].some((k) => matchesWord(x, k)));
}
