/**
 * Farmer-sector speech understanding: who farms the land, land size in local units, state, needs.
 * Pure functions (browser + tests). Unit factors come from the sourced table in
 * knowledge/glossary/land_units.json (LBSNAA Glossary of Revenue Terms); bigha is NOT converted
 * because it differs by state/district.
 */
import { findNumbers, matchesWord, tokenize } from "./normalize";
import type { Lang, Need } from "./types";

const nfc = (ws: string[]) => ws.map((w) => w.normalize("NFC"));
const isAny = (t: string, words: string[]) => words.some((w) => matchesWord(t, w));
const hasAny = (tokens: string[], words: string[]) => tokens.some((t) => isAny(t, words));

export type FarmerType = "owner" | "tenant" | "labourer";

const FARMER_CONTEXT = nfc(["kisan", "kisaan", "farmer", "farmers", "kheti", "khet", "zameen", "jameen", "fasal", "किसान", "खेती", "खेत", "ज़मीन", "जमीन", "फसल", "ଚାଷୀ", "କୃଷକ", "କିଷାନ", "ଚାଷ", "ଜମି", "ଫସଲ"]);
const PM_CM = nfc(["pm", "cm", "पीएम", "सीएम", "ପିଏମ", "ସିଏମ"]);
const KISAN = nfc(["kisan", "kisaan", "किसान", "କିଷାନ", "କୃଷକ"]);

const NEED_WORDS: Partial<Record<Need, string[]>> = {
  farm_income: nfc(["pmkisan", "samman", "nidhi", "kist", "kisht", "installment", "instalment", "kalia", "cmkisan", "सम्मान", "निधि", "किस्त", "ସମ୍ମାନ", "କିସ୍ତି", "କାଳିଆ"]),
  crop_insurance: nfc(["bima", "beema", "insurance", "pmfby", "fasal", "बीमा", "फसल", "ବୀମା", "ଫସଲ"]),
  farm_credit: nfc(["kcc", "loan", "karz", "karza", "karj", "credit", "लोन", "कर्ज", "कर्ज़", "क्रेडिट", "ଋଣ", "କ୍ରେଡିଟ", "ଲୋନ"]),
  farm_pension: nfc(["maandhan", "mandhan", "मानधन", "ମାନଧନ"]),
};
const MONEY = nfc(["paisa", "paise", "paisey", "rupaye", "rupay", "पैसा", "पैसे", "रुपये", "रुपए", "ଟଙ୍କା"]);
const STOPPED = nfc(["band", "ruk", "ruka", "ruke", "rukh", "atak", "atka", "atke", "बंद", "रुक", "रुका", "रुके", "अटक", "अटका", "अटके", "ବନ୍ଦ", "ଅଟକି"]);
const PENSION = nfc(["pension", "pention", "पेंशन", "ପେନସନ"]);

/** Farmer needs in one utterance. Returns also whether "pension" here means the farmer pension. */
export function farmNeeds(tokens: string[]): { needs: Need[]; farmerPension: boolean; farmerContext: boolean } {
  const needs: Need[] = [];
  const farmerContext = hasAny(tokens, FARMER_CONTEXT);
  for (const [need, words] of Object.entries(NEED_WORDS) as [Need, string[]][]) if (hasAny(tokens, words)) needs.push(need);
  // "PM Kisan" / "CM Kisan" as two words
  for (let i = 0; i < tokens.length - 1; i++) if (PM_CM.includes(tokens[i]) && KISAN.includes(tokens[i + 1]) && !needs.includes("farm_income")) needs.push("farm_income");
  // "fasal" alone also appears in "fasal bima" — fine; but "fasal" + "kist/samman" → income, not insurance
  if (needs.includes("crop_insurance") && !hasAny(tokens, nfc(["bima", "beema", "insurance", "pmfby", "बीमा", "ବୀମା", "kharab", "barbad", "नुकसान", "खराब", "बर्बाद", "ନଷ୍ଟ", "କ୍ଷତି"])) && needs.length > 1) {
    needs.splice(needs.indexOf("crop_insurance"), 1);
  }
  // "paise aane band ho gaye" / "kist nahi aayi" → the PM-KISAN / CM-KISAN money
  if (!needs.includes("farm_income") && hasAny(tokens, MONEY) && hasAny(tokens, STOPPED)) needs.push("farm_income");
  const farmerPension = farmerContext && hasAny(tokens, PENSION);
  if (farmerPension && !needs.includes("farm_pension")) needs.push("farm_pension");
  return { needs, farmerPension, farmerContext };
}

const POSSESSIVE = nfc(["apni", "apna", "meri", "mera", "hamari", "hamara", "own", "my", "अपनी", "अपना", "मेरी", "मेरा", "हमारी", "हमारा", "ନିଜ", "ମୋ", "ମୋର", "ଆମ", "ଆମର"]);
const LAND = nfc(["zameen", "jameen", "zamin", "khet", "land", "ज़मीन", "जमीन", "खेत", "ଜମି"]);
const TENANT = nfc(["batai", "bataidar", "bataai", "kiraye", "kiraya", "theke", "theka", "tenant", "sharecropper", "lease", "बटाई", "बटाईदार", "किराये", "किराए", "ठेके", "ठेका", "ଭାଗଚାଷ", "ଭାଗଚାଷୀ", "ଭଡ଼ା"]);
const LABOURER = nfc(["majdoor", "mazdoor", "majduri", "mazdoori", "labourer", "laborer", "landless", "मजदूर", "मज़दूर", "मजदूरी", "मज़दूरी", "भूमिहीन", "ଶ୍ରମିକ", "ମୂଲିଆ", "ଭୂମିହୀନ"]);

export function parseFarmerType(input: string): FarmerType | null {
  const t = tokenize(input);
  if (hasAny(t, TENANT)) return "tenant";
  if (hasAny(t, LABOURER)) return "labourer";
  for (let i = 0; i < t.length - 1; i++) if (isAny(t[i], POSSESSIVE) && isAny(t[i + 1], LAND)) return "owner";
  if (hasAny(t, nfc(["owner", "malik", "मालिक", "ମାଲିକ"]))) return "owner";
  return null;
}

interface Unit {
  id: string;
  words: string[];
  ha: number | null; // null = varies, don't convert
  label: Record<Lang, string>;
}
const UNITS: Unit[] = [
  { id: "hectare", words: nfc(["hectare", "hectares", "hectre", "ha", "हेक्टेयर", "हेक्टर", "ହେକ୍ଟର", "ହେକ୍ଟେୟାର"]), ha: 1, label: { hi: "हेक्टेयर", en: "hectare", or: "ହେକ୍ଟର" } },
  { id: "acre", words: nfc(["acre", "acres", "ekad", "ekar", "एकड़", "एकड", "ଏକର"]), ha: 0.4047, label: { hi: "एकड़", en: "acre", or: "ଏକର" } },
  { id: "decimal", words: nfc(["decimal", "decimals", "dismil", "dismal", "डिसमिल", "डेसिमल", "ଡିସମିଲ", "ଡେସିମିଲ"]), ha: 0.004047, label: { hi: "डिसमिल", en: "decimal", or: "ଡିସମିଲ" } },
  { id: "guntha", words: nfc(["guntha", "gunta", "गुंठा", "गुंठे"]), ha: 0.0101175, label: { hi: "गुंठा", en: "guntha", or: "ଗୁଣ୍ଠା" } },
  { id: "cent", words: nfc(["cent", "cents"]), ha: 0.0040468, label: { hi: "सेंट", en: "cent", or: "ସେଣ୍ଟ" } },
  { id: "bigha", words: nfc(["bigha", "bigaha", "बीघा", "बिघा", "ବିଘା"]), ha: null, label: { hi: "बीघा", en: "bigha", or: "ବିଘା" } },
];

export interface Land {
  amount: number;
  unit: string;
  hectares: number | null;
  display: string;
}

const round = (n: number) => Math.round(n * 100) / 100;

function landDisplay(amount: number, u: Unit, lang: Lang): string {
  const a = `${round(amount)} ${u.label[lang]}`;
  if (u.ha === null || u.id === "hectare") return a;
  return `${a} (≈ ${round(amount * u.ha)} ${UNITS[0].label[lang]})`;
}

/** "dhai acre" → 1.01 ha; "50 decimal" → 0.2 ha; "2 bigha" → hectares null (varies). `assumeAcre` for a bare number answering the land question. */
export function parseLand(input: string, lang: Lang, assumeAcre = false): Land | null {
  const tokens = tokenize(input);
  for (const p of findNumbers(tokens)) {
    const next = tokens.slice(p.end, p.end + 2);
    const u = UNITS.find((x) => next.some((t) => isAny(t, x.words)));
    if (u) return { amount: p.value, unit: u.id, hectares: u.ha === null ? null : round(p.value * u.ha), display: landDisplay(p.value, u, lang) };
  }
  if (assumeAcre) {
    const p = findNumbers(tokens)[0];
    const acre = UNITS[1];
    if (p) return { amount: p.value, unit: "acre", hectares: round(p.value * acre.ha!), display: landDisplay(p.value, acre, lang) };
  }
  return null;
}

const ODISHA = nfc(["odisha", "orissa", "ओडिशा", "ओड़िशा", "उड़ीसा", "ଓଡ଼ିଶା", "ଓଡିଶା"]);
export const mentionsOdisha = (input: string) => hasAny(tokenize(input), ODISHA);
