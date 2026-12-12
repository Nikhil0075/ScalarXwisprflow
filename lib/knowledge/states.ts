/** Which states' documents a question may use. Plain data, safe for the browser. */

// Short forms (UP, MP) count only in capitals: "up" is an ordinary English word.
const STATE_WORDS: [string, RegExp][] = [
  ["IN-OR", /odisha|orissa|ओडिशा|ओड़िशा|उड़ीसा|ଓଡ଼ିଶା|ଓଡ଼ିଶା/i],
  ["IN-UP", /uttar\s*pradesh|उत्तर\s*प्रदेश|यूपी|ଉତ୍ତର\s*ପ୍ରଦେଶ|ୟୁପି/i],
  ["IN-BR", /\bbihar\b|बिहार|ବିହାର/i],
  ["IN-MP", /madhya\s*pradesh|मध्य\s*प्रदेश|एमपी|ମଧ୍ୟ\s*ପ୍ରଦେଶ/i],
  ["IN-RJ", /rajasthan|राजस्थान|ରାଜସ୍ଥାନ/i],
  ["IN-JH", /jharkhand|झारखंड|झारखण्ड|ଝାଡ଼ଖଣ୍ଡ|ଝାଡ଼ଖଣ୍ଡ/i],
  ["IN-CT", /chh?att?isgarh|छत्तीसगढ़|छत्तीसगढ़|ଛତିଶଗଡ଼|ଛତିଶଗଡ଼/i],
  ["IN-HP", /himachal|हिमाचल|ହିମାଚଳ/i],
  ["IN-TN", /tamil\s*nadu|तमिलनाडु|ତାମିଲନାଡୁ/i],
  ["IN-DL", /\bdelhi\b|दिल्ली|ଦିଲ୍ଲୀ/i],
  ["IN-MH", /maharashtra|महाराष्ट्र|ମହାରାଷ୍ଟ୍ର/i],
  ["IN-GJ", /gujarat|गुजरात|ଗୁଜରାଟ/i],
  ["IN-WB", /west\s*bengal|पश्चिम\s*बंगाल|ପଶ୍ଚିମ\s*ବଙ୍ଗ/i],
  // "Punjab National Bank" is not the state.
  ["IN-PB", /\bpunjab\b(?!\s*(?:national|and|&))|पंजाब(?!\s*नेशनल)|ପଞ୍ଜାବ(?!\s*ନ୍ୟାସନାଲ)/i],
  ["IN-HR", /haryana|हरियाणा|ହରିୟାଣା/i],
  ["IN-UK", /uttarakhand|उत्तराखंड|उत्तराखण्ड|ଉତ୍ତରାଖଣ୍ଡ/i],
  ["IN-AS", /\bassam\b|असम|ଆସାମ/i],
  ["IN-KA", /karnataka|कर्नाटक|କର୍ଣ୍ଣାଟକ/i],
  ["IN-KL", /\bkerala\b|केरल|କେରଳ/i],
  ["IN-TG", /telangana|तेलंगाना|ତେଲେଙ୍ଗାନା/i],
  ["IN-AP", /andhra|आंध्र|ଆନ୍ଧ୍ର/i],
];
const SHORT: [string, RegExp][] = [["IN-UP", /\bU\.?P\b/], ["IN-MP", /\bM\.?P\b/]];

/** The states a question names, e.g. "Bihar widow pension" → IN-BR. */
export const statesNamed = (query: string): string[] => [
  ...new Set([...STATE_WORDS, ...SHORT].filter(([, re]) => re.test(query)).map(([id]) => id)),
];

/** The same question about the state named in `said` ("… in Bihar?" → "… in Uttar Pradesh?"), or with no state. */
export function swapState(question: string, said?: string): string {
  const word = said && [...STATE_WORDS, ...SHORT].map(([, re]) => said.match(re)?.[0]).find(Boolean);
  let q = question;
  for (const [, re] of [...STATE_WORDS, ...SHORT]) q = q.replace(re, word || "");
  return q.replace(/\s+/g, " ").trim();
}

/**
 * May a document from `state` answer this question? National documents always may. Another state's may only
 * when the person lives there or asked about it by name. "IN" is the picker's "Other state": we hold no
 * state documents for them, so they hear national rules only. No region yet = no filter. A question that names
 * only other states ("my Bihar ration card, in Delhi") does not get the person's own state's documents.
 */
export function stateAllowed(state: string | undefined, region: string | undefined, named: string[]): boolean {
  return !region || !state || state === "IN" || named.includes(state) || (state === region && !named.length);
}
