/**
 * Which places on OpenStreetMap count as which kind of office. Used once, by scripts/build-nearby.ts.
 * The rules lean towards leaving a place out: sending someone to the wrong door costs them a day.
 */
import type { NearResult, OfficeKind } from "./core/nearby";

export interface RawPlace {
  /** The map's own tags. */
  t: Record<string, string>;
  p: [number, number];
}

interface Rule {
  /** The place must carry one of these tags ("amenity=bank"). */
  tag: RegExp;
  /** …and its name must say it is this kind of place. */
  is?: RegExp;
  not?: RegExp;
}

const OFFICE = /^(office=|amenity=(townhall|community_centre|social_facility)$|shop=)/;
const HEALTH = /^(amenity=(hospital|clinic|doctors)|healthcare=(hospital|clinic|centre|center|doctor))$/;
const GOVT =
  /\bgovt\b|government|\bdistrict\b|\bsadar\b|\bzil+a\b|civil hospital|sub-?\s?division|head\s?-?quarter|\ba\.?i\.?i\.?m\.?s\b|\b[pcus]\.?h\.?c\b|\bu\.?p\.?h\.?c\b|\bsub-?\s?cent(re|er)\b|(primary|community|urban|rural)\s+(primary\s+)?health|health\s+(and|&)\s+wellness|arogya mandir|\btaluka?\b.*hospital|\bbbmp\b|namma clinic|\brefer+al hospital|\bk\.?\s?c\.?\s?general|jayanagar general|bowring|vani\s?vilas|victoria hospital|राजकीय|शासकीय|सरकारी|जिला|ज़िला|सदर|सामुदायिक|प्राथमिक|आरोग्य मंदिर|ଜିଲ୍ଲା|ସରକାରୀ/i;
const NOT_GENERAL = /^dr\.?\s(?!.*\b(phc|chc|hospital|centre|center)\b)|(?<!namma |bbmp )\bclinic$|yoga|department|\bcghs\b|\besi(c|s)?\b|employees.? state|railway|military|police|air force|ayur|homo?eo|unani|yunani|\beye\b|netra|dental|dentist|veterin|animal|\bvet\b|blood\s?bank|pharmac|medical (store|shop|hall)|diagnos|patholog|\bquarters|\broad\b|nursing home|private|पशु|आयुर्वेद|होम्योपैथ/i;

export const RULES: Record<OfficeKind, Rule> = {
  district_hospital: { tag: HEALTH, is: /district (head\s?-?quarters? )?(govt\.? |government )?(male |joint |combined )*hospital|\bd\.?h\.?h\b|\bsadar (hospital|aspatal)|\b[zj]il+a (\w+ )?(hospital|aspatal|chikitsalay)|civil hospital|(govt\.?|government) medical college|जिला.*(अस्पताल|चिकित्सालय)|ज़िला.*अस्पताल|सदर अस्पताल|ଜିଲ୍ଲା/i, not: new RegExp(`sub-?\\s?district|women|female|mahila|maternity|${NOT_GENERAL.source}`, "i") },
  hospital: { tag: HEALTH, is: GOVT, not: NOT_GENERAL },
  bank: { tag: /^amenity=bank$/, not: /\batm\b|\bblood\b|fastag|payments? bank|finance|muthoot/i },
  post_office: { tag: /^amenity=post_office$/, not: /payments?\s.*bank|\bpwd\b|railway mail|business post|courier|dtdc|blue\s?dart/i },
  csc: { tag: /^(office=|shop=|amenity=(community_centre|social_facility|townhall)$)/, is: /common service|\bcsc\b|\bjana? ?se[vw]a\b|lok ?se[vw]a|\be-?\s?mitra|vasudha kendra|\b(bangalore|bengaluru|karnataka|mysore|mysuru|hub+al+i|shiva?mog+a|mangal(ore|uru)|belagavi|grama?)[\s-]?one\b|digital se[vw]a|जन\s?सेवा|लोक\s?सेवा|ई-?\s?मित्र|सीएससी|ଜନ\s?ସେବା/i, not: /kisan|aushadhi|medic|hospital|samiti|\bparty\b|commission|आयोग|औषधि/i },
  panchayat: { tag: OFFICE, is: /pa?u?n?cha?ya?th?[ai]?\b|\bg\.?p\.? office|पंचायत|ପଞ୍ଚାୟତ/i, not: /samiti|parishad|janpad|जनपद|\b[zj]il+a\b|nagar|block|district|bank|\bschool\b|taluk|\btown\b|\braj\b|engineer|नगर|जिला|समिति/i },
  block: { tag: OFFICE, is: /\bblock (development )?offi?c|\bb\.?d\.?o\.?\b|panchayat samiti|\btaluka? pancha?yath?i?|janpad panchayat|जनपद पंचायत|प्रखंड|ब्लॉक|विकास\s?खंड|ବ୍ଲକ/i, not: /education|agricult|training|forest|tube\s?well|engineer|शिक्षा/i },
  tehsil: { tag: OFFICE, is: /\bt(e|a)h?a?s(i|ee)l|\btaha?sil|sub-?\s?division(al)? (office|magistrate)|\btaluka? offices?\b|nada\s?kach?eri|तहसील|अंचल कार्यालय|ତହସିଲ/i, not: /court|bank|school|\bphe\b|\bpwd\b|engineer|electric/i },
  municipality: { tag: OFFICE, is: /municip|\bbbmp\b.*(office|cent(re|er)|branch|contact point)|\bbbmp$|bruhat bengaluru|\bward office|(?<!special )\bcity corporation|\btown panchaya?th?|\bnagar\s?(nigam|palika|parishad|panchayat)|\bn\.?a\.?c\.?\b|notified area|नगर\s?(निगम|पालिका|परिषद|पंचायत)/i, not: /school|hospital|health|market|park|quarters|yoga|light|waste|employee|society|bank|bavan|bhavan|clinic|maternity|party|\b(bjp|congress|aap|jds)\b/i },
  collector: { tag: OFFICE, is: /collect(or|orate)|\b(deputy|district) commissioner('?s)?\b.*office|district magistrate|\bd\.?m\.? office|समाहरणालय|कलेक्ट/i, not: /\bsub\b|sub-|\bbill\b|toll|quarters|tax|residence|bungalow|polic|excise|customs|labou?r|transport|food|gst|railway|court|post/i },
  welfare: { tag: OFFICE, is: /social welfare|\bd\.?s\.?s\.?o\b|\bddrc\b|disability rehabilitation|समाज कल्याण/i, not: /organi[sz]ation|institute|society|trust|\bngo\b/i },
  anganwadi: { tag: /./, is: /angan\s?-?[vw]a+[dr]i|आ[ंँ]?गनवा|ଅଙ୍ଗନ/i },
  aadhaar: { tag: OFFICE, is: /\ba+dha+r\b.*\b(kendra|cent(re|er)|se[vw]a|enrol)|आधार.*(केंद्र|सेवा|सेंटर)|ଆଧାର.*(କେନ୍ଦ୍ର|ସେବା)/i, not: /housing|foundation|trust|hospital|finance|generic|medic/i },
  ration: { tag: /^shop=|^office=/, is: /\bration (shop|dealer|dukan)|\buchit mul+ya|fair price|\bpds (shop|cent)|राशन|उचित (दर|मूल्य)/i, not: /general|kirana|किराना/i },
  one_stop: { tag: OFFICE, is: /one stop (cent|crisis)|\bsakhi\b.*(cent|one stop)|सखी (वन|केंद्र|सेंटर)/i, not: /salon|saloon|boutique|beauty|shop/i },
  legal: { tag: OFFICE, is: /legal (services? (authority|institution|committee)|aid)|\bd\.?l\.?s\.?a\b|विधिक सेवा/i, not: /associates|advocate/i },
  labour: { tag: /^office=/, is: /\blabou?r\b.*(office|department|commission|welfare|court)|श्रम/i, not: /union|contractor|supply|court/i },
  agriculture: { tag: /^office=(government|yes|administrative)$/, is: /agricultur|\bkrishi\b|\bkrushi\b|कृषि|କୃଷି/i, not: /universit|college|school|bank|institut|engineer|market|co-?operat|society|corporation|export|commis/i },
  gas: { tag: /^(shop=|office=)/, is: /\bindane\b|\b(bharat|hp|lpg|h\.p\.?)\s?gas|\bgas (agency|service|distribut)|गैस (एजेंसी|सर्विस)/i, not: /station|\bcng\b|petrol|weld|stove|repair|godown|loading|warehouse/i },
};

const CLOSED = /\b(old|purani|purana|former|closed|under construction)\b|पुरानी|पुराना/i;
const NAME_ONLY = /^(hospital|clinic|bank|post office|office|government|atm|private|yes)$/i;

/** The kinds one place on the map belongs to. */
export function kindsOf({ t }: RawPlace): OfficeKind[] {
  const names = [t.name, t["name:en"]].filter(Boolean).join(" | ");
  const tags = ["amenity", "healthcare", "office", "shop"].filter((k) => t[k]).map((k) => `${k}=${t[k]}`);
  if (!names || t.disused === "yes" || t.abandoned === "yes" || CLOSED.test(names)) return [];
  return (Object.keys(RULES) as OfficeKind[]).filter((k) => {
    const r = RULES[k];
    if (!tags.some((x) => r.tag.test(x))) return false;
    if (/^private$/i.test(t["operator:type"] ?? t.ownership ?? "") && (k === "hospital" || k === "district_hospital")) return false;
    const govt = k === "hospital" && /^(government|public)$/i.test(t["operator:type"] ?? "");
    return (!r.is || govt || r.is.test(names)) && !r.not?.test(names) && !(NAME_ONLY.test(t.name) && k !== "post_office");
  });
}

export function toResult({ t, p }: RawPlace): NearResult {
  const name = (t["name:en"] || t.name).replace(/\s+/g, " ").trim().slice(0, 90);
  const address = [t["addr:street"], t["addr:suburb"] || t["addr:place"], t["addr:city"] || t["addr:district"], t["addr:postcode"]]
    .filter((x, i, a) => x && a.indexOf(x) === i)
    .join(", ")
    .slice(0, 120);
  // Names written all in capitals are hard to read and are spelt out letter by letter when spoken.
  const calm = /[a-z]/.test(name) ? name : name.replace(/[A-Z]{4,}/g, (w) => w[0] + w.slice(1).toLowerCase());
  return { name: calm, address, lat: Math.round(p[0] * 1e4) / 1e4, lng: Math.round(p[1] * 1e4) / 1e4 };
}
