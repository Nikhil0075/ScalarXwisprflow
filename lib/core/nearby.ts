/**
 * "Where is the nearest office?": which kinds of office a card or paper sends people to, when a question
 * is about one nearby, and the district or town a person names. Pure functions, no network.
 */
import { tokenize } from "./normalize";
import { soundOf } from "./sound";
import type { Lang } from "./types";

type Words = Record<Lang, string>;

export const OFFICE_KINDS = [
  "csc", "district_hospital", "hospital", "bank", "post_office", "panchayat", "block", "tehsil", "municipality",
  "collector", "welfare", "anganwadi", "aadhaar", "ration", "one_stop", "legal", "labour", "agriculture", "gas",
] as const;
export type OfficeKind = (typeof OFFICE_KINDS)[number];

interface Office {
  icon: string;
  name: Words;
  /** What to look for on Google Maps. */
  maps: string;
  /** The card or paper names this office (official English line). */
  written: RegExp;
  /** The person names it. */
  said: RegExp;
}

export const OFFICES: Record<OfficeKind, Office> = {
  district_hospital: {
    icon: "🏥", name: { hi: "ज़िला अस्पताल", en: "District hospital", or: "ଜିଲ୍ଲା ହସ୍ପିଟାଲ" }, maps: "government district hospital",
    written: /district hospital/i, said: /\b(district|zil+a|jil+a|sadar)\s+(hospital|aspatal)\b|(जिला|सदर)\s*(अस्पताल|hospital|हॉस्पिटल)|ଜିଲ୍ଲା\s*(ହସ୍ପିଟାଲ|ଡାକ୍ତରଖାନା)/i,
  },
  hospital: {
    icon: "🏥", name: { hi: "सरकारी अस्पताल या स्वास्थ्य केंद्र", en: "Government hospital or health centre", or: "ସରକାରୀ ହସ୍ପିଟାଲ କିମ୍ବା ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର" }, maps: "government hospital",
    written: /public health facility|treating health provider|government facility/i, said: /\bhospitals?\b|\baspatal\b|\bhealth\s+(centre|center)\b|\b(phc|chc)\b|अस्पताल|हॉस्पिटल|स्वास्थ्य\s*केंद्र|ହସ୍ପିଟାଲ|ଡାକ୍ତରଖାନା|ସ୍ୱାସ୍ଥ୍ୟ\s*କେନ୍ଦ୍ର/i,
  },
  csc: {
    icon: "💻", name: { hi: "जन सेवा केंद्र (CSC)", en: "Common Service Centre (CSC)", or: "ଜନ ସେବା କେନ୍ଦ୍ର (CSC)" }, maps: "Common Service Centre CSC",
    written: /common service centre|\bcsc\b|lok seva kendra|e-mitra|service kiosk|state seva kendra/i, said: /\bcsc\b|\bcommon\s+service\b|\bjan\s*se[vw]a\b|\blok\s*se[vw]a\b|\be-?\s?mitra\b|\b(bangalore|bengaluru|karnataka|grama?)\s*one\b|(बैंगलोर|बेंगलुरु|कर्नाटक)\s*(वन|one)|सीएससी|जन\s*सेवा|लोक\s*सेवा|ई\s*-?\s*मित्र|ସିଏସସି|ଜନ\s*ସେବା|ସାଧାରଣ\s*ସେବା/i,
  },
  bank: {
    icon: "🏦", name: { hi: "बैंक", en: "Bank", or: "ବ୍ୟାଙ୍କ" }, maps: "bank branch",
    written: /\bbank\b(?! mitra)/i, said: /\bbanks?\b|बैंक|ବ୍ୟାଙ୍କ/i,
  },
  post_office: {
    icon: "📮", name: { hi: "डाकघर", en: "Post office", or: "ଡାକଘର" }, maps: "post office",
    written: /post office/i, said: /\bpost\s*office\b|\bdak\s*(ghar|khana)\b|डाक\s*(घर|खाना)|पोस्ट\s*(ऑफिस|आफिस)|ଡାକଘର|ପୋଷ୍ଟ\s*ଅଫିସ/i,
  },
  panchayat: {
    icon: "🏛", name: { hi: "ग्राम पंचायत", en: "Gram panchayat office", or: "ଗ୍ରାମ ପଞ୍ଚାୟତ" }, maps: "gram panchayat office",
    written: /gram panchayat|^panchayat|panchayat mukhiya|or panchayat/i, said: /\bpanchaya?th?\b|पंचायत|ପଞ୍ଚାୟତ/i,
  },
  block: {
    icon: "🏛", name: { hi: "ब्लॉक ऑफ़िस", en: "Block office", or: "ବ୍ଲକ ଅଫିସ" }, maps: "block development office",
    written: /block office|block development|panchayat samiti/i, said: /\bblock\b|\bbdo\b|ब्लॉक|प्रखंड|ବ୍ଲକ/i,
  },
  tehsil: {
    icon: "🏛", name: { hi: "तहसील", en: "Tehsil office", or: "ତହସିଲ ଅଫିସ" }, maps: "tehsil office",
    written: /tehsil|subdivision officer|sub-divisional/i, said: /\bte?ha?sil\b|\btaluka?\s*office\b|तालुका?\s*(ऑफिस|office|कार्यालय)|तहसील|अंचल\s*(कार्यालय|ऑफिस)|ତହସିଲ/i,
  },
  municipality: {
    icon: "🏛", name: { hi: "नगर पालिका", en: "Municipality office", or: "ପୌରପାଳିକା" }, maps: "municipal office",
    written: /municipality(?! lists)|urban local body|urban body|ward office/i, said: /\bmunicipal|\bbbmp\b|बीबीएमपी|\bnagar\s*(nigam|palika|parishad)\b|नगर\s*(निगम|पालिका|परिषद)|ପୌର/i,
  },
  collector: {
    icon: "🏛", name: { hi: "कलेक्टर ऑफ़िस", en: "Collector's office", or: "ଜିଲ୍ଲାପାଳ ଅଫିସ" }, maps: "district collector office",
    written: /collector(?!ates)|district magistrate/i, said: /\bcollect(or|orate)\b|\bd\.?[mc]\.?\s+office\b|\bdeputy\s+commissioner\b|कलेक्टर|कलेक्ट्रेट|डीएम\s*(ऑफिस|कार्यालय)|ଜିଲ୍ଲାପାଳ|କଲେକ୍ଟର/i,
  },
  welfare: {
    icon: "🏛", name: { hi: "समाज कल्याण दफ़्तर", en: "Social welfare office", or: "ସମାଜ କଲ୍ୟାଣ ଅଫିସ" }, maps: "district social welfare office",
    written: /social welfare|ddrc|probation officer/i, said: /\bsocial\s+welfare\b|\bsamaj\s*kalyan\b|समाज\s*कल्याण|ସମାଜ\s*କଲ୍ୟାଣ/i,
  },
  anganwadi: {
    icon: "👶", name: { hi: "आंगनवाड़ी", en: "Anganwadi centre", or: "ଅଙ୍ଗନୱାଡ଼ି" }, maps: "anganwadi centre",
    written: /anganwadi/i, said: /\ba+ngan\s*[vw]a+[dr]i\b|आ[ंँ]?गनवा[ड़ड]|ଅଙ୍ଗନ/i,
  },
  aadhaar: {
    icon: "🪪", name: { hi: "आधार केंद्र", en: "Aadhaar centre", or: "ଆଧାର କେନ୍ଦ୍ର" }, maps: "Aadhaar enrolment centre",
    written: /aadhaar centre/i, said: /\ba+dha+r\s*(centre|center|kendra|seva|sewa)\b|(आधार|aadhaar)\s*(केंद्र|सेवा|सेंटर)|ଆଧାର\s*(କେନ୍ଦ୍ର|ସେବା)/i,
  },
  ration: {
    icon: "🌾", name: { hi: "राशन दुकान", en: "Ration shop", or: "ରାସନ ଦୋକାନ" }, maps: "ration shop fair price shop",
    written: /fair price shop/i, said: /\bration\s*(shop|dukan|dukaan)\b|\bfair\s+price\b|(राशन|ration)\s*(की\s*)?(दुकान|shop)|कोटेदार|ରାସନ\s*ଦୋକାନ/i,
  },
  one_stop: {
    icon: "🤝", name: { hi: "वन स्टॉप सेंटर (सखी)", en: "One Stop Centre (Sakhi)", or: "ୱାନ ଷ୍ଟପ ସେଣ୍ଟର (ସଖୀ)" }, maps: "Sakhi One Stop Centre",
    written: /one stop centre/i, said: /\bone\s+stop\b|\bsakhi\b|वन\s*स्टॉप|सखी\s*(सेंटर|केंद्र)|ସଖୀ|ୱାନ\s*ଷ୍ଟପ/i,
  },
  legal: {
    icon: "⚖️", name: { hi: "मुफ़्त कानूनी सहायता दफ़्तर", en: "Free legal aid office", or: "ମାଗଣା ଆଇନ ସହାୟତା ଅଫିସ" }, maps: "District Legal Services Authority",
    written: /legal services (institution|authority)/i, said: /\blegal\s+(aid|service)|\bdlsa\b|कानूनी\s*(सहायता|मदद)|विधिक\s*सेवा|ଆଇନ\s*(ସହାୟତା|ସେବା)/i,
  },
  labour: {
    icon: "👷", name: { hi: "श्रम विभाग दफ़्तर", en: "Labour office", or: "ଶ୍ରମ ଅଫିସ" }, maps: "labour office",
    written: /labour department|labour welfare office|workers welfare board/i, said: /\blabou?r\s+(office|department)\b|श्रम\s*(विभाग|कार्यालय|दफ्तर|ऑफिस)|(लेबर|labour)\s*ऑफिस|ଶ୍ରମ\s*(ଅଫିସ|ବିଭାଗ)/i,
  },
  agriculture: {
    icon: "🌾", name: { hi: "कृषि दफ़्तर", en: "Agriculture office", or: "କୃଷି ଅଫିସ" }, maps: "agriculture office",
    written: /agriculture office/i, said: /\b(agriculture|krishi)\s+(office|department|kendra|vibhag)\b|कृषि\s*(कार्यालय|दफ्तर|ऑफिस|केंद्र|विभाग)|କୃଷି\s*(ଅଫିସ|ବିଭାଗ)/i,
  },
  gas: {
    icon: "🔥", name: { hi: "गैस एजेंसी", en: "LPG distributor", or: "ଗ୍ୟାସ ଏଜେନ୍ସି" }, maps: "LPG gas agency",
    written: /lpg distributor|gas agency/i, said: /\bgas\s+agency\b|गैस\s*एजेंसी|ଗ୍ୟାସ\s*ଏଜେନ୍ସି/i,
  },
};

/** Offices that serve one area only: the nearest is of no use unless it is their own. */
export const OWN_AREA: OfficeKind[] = ["panchayat", "block", "tehsil", "municipality", "collector", "welfare", "anganwadi", "ration"];

/** The office kinds an official "where to go" line names, in the order it names them. */
export function officesIn(whereEn: string | undefined | null): OfficeKind[] {
  if (!whereEn) return [];
  return OFFICE_KINDS.map((k) => ({ k, at: whereEn.search(OFFICES[k].written) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.k);
}

/**
 * Where a scheme card sends people. No office on the card: the same advice the card gives, block office or CSC.
 * An online-only scheme: a CSC, where forms are filled in for you. A helpline or a school: nothing to look for.
 */
export function officesForCard(whereEn: string | undefined | null): OfficeKind[] {
  if (!whereEn) return ["block", "csc"];
  const named = officesIn(whereEn);
  if (named.length) return named;
  return /\b(portal|online|app|website|digilocker|skill india|repository)\b/i.test(whereEn) ? ["csc"] : [];
}

/* ------------------------------------------------------------------ what was asked */

const NEAR =
  /\bnea?rest\b|\bnear\s*(by|me|here)\b|\bclosest\b|\bna[jz]+d[ie]+k|\ba+s\s*-?\s*pa+s\b|\bpa+s\s+(ka|ki|ke|wal[aie])\b|नजदीक|नज़दीक|करीब|आस\s*-?\s*पास|(?<!(?:मेरे|उनके|उसके|हमारे|इनके)\s)पास\s+(का|की|के|में|वाल[ाीे])(?=\s|$)|मेरे\s+पास\s+(का|की|के|वाल[ाीे])\s|ନିକଟ|ପାଖ(ରେ\s+ଥିବା|\s*ଆଖ)/i;
const WHERE = /कहाँ|कहां|किधर|\bkaha?an?\b|\bkidhar\b|\bwhere\b|କେଉଁଠି|କେଉଁଠାରେ|କୋଉଠି/i;
/** "कोरापुट में hospital कौन सी है?" */
const WHICH = /कौन\s*(सा|सी|से)|\bkau?n\s*s[aie]\b|\bwhich\b|କେଉଁ/i;
const ANY_OFFICE = /\boffice\b|\bcent(re|er)\b|\bkendra\b|\bda+ftar\b|\bkarya?laya?\b|दफ़?्तर|दफ्तर|ऑफ़?िस|ऑफिस|कार्यालय|केंद्र|सेंटर|ଅଫିସ|କେନ୍ଦ୍ର|କାର୍ଯ୍ୟାଳୟ/i;
/** All that may be left of "जन सेवा केंद्र कहाँ है?" once the office and the place are taken out. */
const SMALL = new Set(
  tokenize(
    "कौन सा सी से kaun kaunsa kaunsi sa si which କେଉଁ कहाँ कहां किधर है हैं पर में का की के बताओ बताइए बताइये मुझे सरकारी केंद्र सेंटर ऑफिस दफ्तर कार्यालय यहाँ यहां kaha kahan kahaan kidhar hai hain par mein me ka ki ke batao bataiye mujhe sarkari kendra center centre office daftar where is are the a an in at find show government govt କେଉଁଠି କେଉଁଠାରେ କୋଉଠି ଅଛି କୁହନ୍ତୁ ସରକାରୀ କେନ୍ଦ୍ର ଅଫିସ".normalize("NFC"),
  ),
);

/** Spelling only: nukta letters and the two ways to write them. */
const plain = (t: string) => t.normalize("NFC").replace(/़/g, "").replace(/केन्द्र/g, "केंद्र");

/** The offices a person names, a special one ("district hospital") before the general one. */
function officesSaid(t: string): OfficeKind[] {
  const found = OFFICE_KINDS.filter((k) => OFFICES[k].said.test(t));
  return found.includes("district_hospital") ? found.filter((k) => k !== "hospital") : found;
}

/** "सबसे नज़दीकी अस्पताल", "where is the post office?", "पास का दफ़्तर कहाँ है". Absent = the question is about something else. */
export function nearbyAsked(text: string): { kinds: OfficeKind[] } | undefined {
  const t = plain(text);
  const kinds = officesSaid(t);
  if (NEAR.test(t)) return kinds.length || ANY_OFFICE.test(t) || /\b(where|kaha?n?)\s+(do|should|can|to|ja)/i.test(t) ? { kinds } : undefined;
  if (kinds.length !== 1 || !(WHERE.test(t) || WHICH.test(t))) return undefined;
  const rest = tokenize(t.replace(new RegExp(OFFICES[kinds[0]].said.source, "gi"), " "));
  const left = rest.filter((w) => !SMALL.has(w)).length; // one word may be the place
  return left <= 1 && (left === 1 || WHERE.test(t)) ? { kinds } : undefined;
}

/* ------------------------------------------------------------------ places */

/** One row of public/data/districts.json: state, name in English, Hindi and Odia, latitude, longitude. */
export type DistrictRow = [string, string, string, string, number, number];
export interface NearPlace {
  lat: number;
  lng: number;
  /** The town they named; absent when it is the phone's own location. */
  name?: Words;
  /** Its state, ISO 3166-2. */
  state?: string;
}

/** Words that are also ordinary ones ("गया" = went, "पूरी" = whole): only as a place, "गया में", or as the whole answer. */
const IN_PLACE = /^(में|मे|जिला|जिले|शहर|के|से|mein|me|mai|district|zila|jila|ke|se|ରେ|ଜିଲ୍ଲା|ଜିଲ୍ଲାରେ|ସହର)$/;
const BEFORE = /^(in|near|from|at)$/;
const LATIN = /^[a-z ]+$/;

/**
 * The district or town in what they said, in any script and by sound ("मुज़फ़्फ़रपुर" = "Muzaffarpur").
 * Two places with one name: the one in their state. `answer`: they were asked for it, so a bare name counts.
 */
export function placeIn(text: string, rows: DistrictRow[], region?: string, answer = false): NearPlace | undefined {
  const toks = tokenize(plain(text));
  const sounds = toks.map(soundOf);
  let best: { row: DistrictRow; score: number } | undefined;
  for (const row of rows) {
    for (const name of [row[1], row[2], row[3]]) {
      const n = tokenize(plain(name ?? ""));
      if (!n.length) continue;
      for (let i = 0; i + n.length <= toks.length; i++) {
        const said = toks.slice(i, i + n.length);
        const exact = n.every((w, j) => said[j] === w || (!LATIN.test(w) && j === n.length - 1 && w.length >= 3 && said[j] === `${w}ରେ`));
        const size = n.map(soundOf).join("").length;
        const alike = exact || (size >= 4 && n.every((w, j) => !!sounds[i + j] && soundOf(w) === sounds[i + j] && Math.abs(w.length - said[j].length) <= 4));
        if (!alike) continue;
        const asPlace = said[n.length - 1].endsWith("ରେ") || IN_PLACE.test(toks[i + n.length] ?? "") || BEFORE.test(toks[i - 1] ?? "");
        if (!asPlace && !(answer && toks.length <= 8 && (toks.length === n.length || size >= 3))) continue;
        const score = (exact ? 100 : 50) + size * 2 + (asPlace ? 10 : 0) + (row[0] === region ? 30 : 0);
        if (!best || score > best.score) best = { row, score };
      }
    }
  }
  if (!best) return undefined;
  const [state, en, hi, or, lat, lng] = best.row;
  return { lat, lng, state, name: { en, hi: hi || en, or: or || en } };
}

/** Straight-line distance in kilometres. */
export function kmBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export const inIndia = (p: { lat: number; lng: number }) => p.lat > 6 && p.lat < 38 && p.lng > 68 && p.lng < 98;

/** The link holds the town they named, or just "near me": never the phone's coordinates. */
export const mapsSearch = (kind: OfficeKind, place: NearPlace) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${OFFICES[kind].maps} ${place.name ? `near ${place.name.en}, India` : "near me"}`)}`;
export const mapsRoute = (p: { lat: number; lng: number }) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;

export interface NearResult {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

/** "About 3 km". */
export function distanceWords(km: number, lang: Lang): string {
  const n = km < 1 ? 1 : Math.round(km);
  if (km < 1) return { hi: "1 किलोमीटर से कम", en: "under 1 km", or: "1 କିଲୋମିଟରରୁ କମ୍" }[lang];
  return { hi: `लगभग ${n} किलोमीटर`, en: `about ${n} km`, or: `ପ୍ରାୟ ${n} କିଲୋମିଟର` }[lang];
}
