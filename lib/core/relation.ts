/**
 * Who the help is for ("mera beta", "meri maa", "ମୋ ସ୍ୱାମୀ"…) — remembered for the whole conversation so
 * answers stay personal ("आपके बेटे के लिए…") and follow-up questions keep the context.
 */
import { tokenize } from "./normalize";
import type { Lang } from "./types";

export type Relation = "son" | "daughter" | "child" | "mother" | "father" | "husband" | "wife" | "brother" | "sister" | "grandparent" | "self";

const WORDS: [Relation, string[]][] = [
  ["son", ["beta", "bete", "betaa", "ladka", "ladke", "putra", "son", "बेटा", "बेटे", "लड़का", "लड़के", "पुत्र", "ପୁଅ", "pua"]],
  ["daughter", ["beti", "betiya", "ladki", "putri", "daughter", "बेटी", "लड़की", "पुत्री", "ଝିଅ", "jhia"]],
  ["child", ["bachcha", "bacha", "bachche", "bachchi", "child", "kid", "बच्चा", "बच्चे", "बच्ची", "ପିଲା"]],
  ["mother", ["maa", "ma", "mummy", "mataji", "mata", "amma", "mother", "mom", "माँ", "मां", "माता", "माताजी", "मम्मी", "अम्मा", "ମା", "ବୋଉ", "bou"]],
  ["father", ["papa", "pitaji", "pita", "babuji", "father", "dad", "पिता", "पिताजी", "पापा", "बाबूजी", "ବାପା", "bapa"]],
  ["husband", ["pati", "gharwale", "husband", "पति", "घरवाले", "ସ୍ୱାମୀ", "swami"]],
  ["wife", ["patni", "biwi", "gharwali", "wife", "पत्नी", "बीवी", "घरवाली", "ସ୍ତ୍ରୀ", "stri"]],
  ["brother", ["bhai", "bhaiya", "brother", "भाई", "भैया", "ଭାଇ"]],
  ["sister", ["behen", "bahan", "behan", "didi", "sister", "बहन", "दीदी", "ଭଉଣୀ", "bhauni", "ଦିଦି"]],
  ["grandparent", ["dada", "dadi", "nana", "nani", "grandfather", "grandmother", "दादा", "दादी", "नाना", "नानी", "ଜେଜେ", "ଆଈ"]],
];
const SELF = ["main khud", "mai khud", "mere liye", "mujhe khud", "मैं खुद", "मेरे लिए", "for myself", "myself", "for me", "ମୋ ପାଇଁ", "ମୁଁ ନିଜେ"];

const nfc = (s: string) => s.normalize("NFC").toLowerCase();
const LOOKUP = new Map<string, Relation>(WORDS.flatMap(([r, ws]) => ws.map((w) => [nfc(w), r] as const)));

/** "पति नहीं रहे", "papa guzar gaye", "my husband died", "ସ୍ୱାମୀ ମରିଗଲେ": that person is not who needs the help. */
const DIED = new RegExp(
  "^(ji |जी |का |की |के |ka |ki |ke |ab |अब |has |is |ଆଉ |ଙ୍କ )*(nahi rah[ei]n?( |$)|nahin rah[ei]n?( |$)|नहीं रह[ेी]ं?( |$)|नही रह[ेी]ं?( |$)|gu[zj]ar (ga|chuk)|gujar (ga|chuk)|गु[जज़]़?र (ग|चुक)|mar (ga|chuk)|मर (ग|चुक)|maut|mrityu|dehant|swargwas|मौत|मृत्यु|देहांत|देहान्त|निधन|स्वर्गवास|died|passed away|expired|dead|no more|death|ନାହାନ୍ତି|ମରିଗ|ମରି ଯାଇ|ମୃତ୍ୟୁ|ଦେହାନ୍ତ|ଚାଲିଗଲେ)".normalize("NFC"),
  "u",
);

/** The first relation word in what the person said, or "self" when they clearly speak about themselves. */
export function detectRelation(text: string): Relation | undefined {
  const tokens = tokenize(text).map(nfc);
  let lostSpouse = false;
  for (const [i, w] of tokens.entries()) {
    // Odia attaches case endings to the noun: ସ୍ୱାମୀଙ୍କୁ, ପୁଅକୁ, ମାଙ୍କର, ଝିଅର…
    const r = LOOKUP.get(w) ?? LOOKUP.get(w.replace(/(ଙ୍କୁ|ଙ୍କର|ଙ୍କ|କୁ|ର|ରେ)$/u, ""));
    if (!r) continue;
    if (!DIED.test(tokens.slice(i + 1, i + 6).join(" "))) return r;
    lostSpouse ||= r === "husband" || r === "wife";
  }
  if (lostSpouse) return "self"; // "मेरे पति नहीं रहे, पेंशन चाहिए": the widow herself
  const n = ` ${nfc(text).replace(/\s+/g, " ")} `;
  return SELF.some((p) => n.includes(` ${nfc(p)} `) || n.includes(` ${nfc(p)}`)) ? "self" : undefined;
}

const LABEL: Record<Relation, Record<Lang, string>> = {
  son: { hi: "बेटा", en: "son", or: "ପୁଅ" },
  daughter: { hi: "बेटी", en: "daughter", or: "ଝିଅ" },
  child: { hi: "बच्चा", en: "child", or: "ପିଲା" },
  mother: { hi: "माँ", en: "mother", or: "ମା" },
  father: { hi: "पिता", en: "father", or: "ବାପା" },
  husband: { hi: "पति", en: "husband", or: "ସ୍ୱାମୀ" },
  wife: { hi: "पत्नी", en: "wife", or: "ସ୍ତ୍ରୀ" },
  brother: { hi: "भाई", en: "brother", or: "ଭାଇ" },
  sister: { hi: "बहन", en: "sister", or: "ଭଉଣୀ" },
  grandparent: { hi: "दादा/दादी", en: "grandparent", or: "ଜେଜେ/ଆଈ" },
  self: { hi: "खुद के लिए", en: "yourself", or: "ନିଜ ପାଇଁ" },
};
export const relationLabel = (r: Relation, lang: Lang) => LABEL[r][lang];

/** For the agent prompt (English, unambiguous). */
export const relationForPrompt = (r: Relation) => (r === "self" ? "the person themself" : `the person's ${LABEL[r].en}`);
