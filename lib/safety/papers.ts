/**
 * Papers check for free-form agent answers: a paper ("age proof", "Aadhaar card", "निवास प्रमाण पत्र") may be
 * named only if the scheme card or the official passages of this turn name it too, in any of the three
 * languages. Sending someone to an office with the wrong papers costs them a day's wage. Pure.
 */
const PROOF = "(?:proofs?|certificates?|evidence|documents?|bills?|प्रमाण|प्रमाणपत्र|सबूत|सुबूत|प्रूफ|प्रूफ़|सर्टिफिकेट|दस्तावेज|दस्तावेज़|ପ୍ରମାଣ|ସାର୍ଟିଫିକେଟ|ପ୍ରୁଫ)";
/** The subject and a word for "proof" close together, in either order. */
const proofOf = (subject: string, gap = 18) => `(?:${subject})[^.।]{0,${gap}}${PROOF}|${PROOF}\\s(?:of|for)\\s(?:the\\s|your\\s)?(?:${subject})`;

const PAPERS: Record<string, string> = {
  // "के आधार पर" / "ଆଧାରରେ" mean "on the basis of"; "Aadhaar number" is the app's own privacy line.
  aadhaar: "a+dha+r(?!\\s+(?:number|no\\b))|आधार(?!\\s+(?:पर|नंबर|नम्बर|संख्या))(?![\\u0900-\\u097F])|ଆଧାର(?!\\s+(?:ନମ୍ବର|ସଂଖ୍ୟା))(?:\\s|$|,)",
  pan_card: "\\bpan\\b(?!-)|पैन\\s*कार्ड|पैन(?=\\s*(?:,|और|$))|ପାନ୍?\\s*କାର୍ଡ",
  voter_card: "\\bvoters?\\b|मतदाता\\s*(?:पहचान|कार्ड)|वोटर|ଭୋଟର",
  ration_card: "ration\\s*cards?|राशन\\s*कार्ड|ରାସନ\\s*କାର୍ଡ",
  passbook: "pass\\s*-?book|bank\\s+statement|पासबुक|बैंक\\s*स्टेटमेंट|ପାସ୍?\\s*ବୁକ|ବ୍ୟାଙ୍କ\\s*ଷ୍ଟେଟମେଣ୍ଟ",
  photo: "\\bphoto(?:s|graphs?)?\\b|फोटो|फ़ोटो|ଫଟୋ",
  age_proof: `${proofOf("age|birth|उम्र|आयु|जन्म|ବୟସ|ଜନ୍ମ")}|date\\s+of\\s+birth|जन्म\\s*-?\\s*तिथि|ଜନ୍ମ\\s*ତାରିଖ`,
  address_proof: `${proofOf("address|residen\\w*|domicile|निवास|आवास|पते|पता|ଠିକଣା|ବାସିନ୍ଦା|ନିବାସ|ବାସସ୍ଥାନ")}|\\bdomicile\\b|मूल\\s*निवास`,
  income_proof: proofOf("income|आय|आमदनी|ଆୟ"),
  caste_proof: proofOf("caste|community|जाति|ଜାତି"),
  death_proof: proofOf("death|मृत्यु|ମୃତ୍ୟୁ"),
  marriage_proof: proofOf("marriage|विवाह|शादी|ବିବାହ"),
};

const RE = Object.entries(PAPERS).map(([id, src]) => [id, new RegExp(src.normalize("NFC"), "iu")] as const);

/** Every kind of paper a text names. */
export function papersIn(text: string): Set<string> {
  const t = text.normalize("NFC").replace(/\s+/g, " ");
  return new Set(RE.filter(([, re]) => re.test(t)).map(([id]) => id));
}

/** Papers named in the answer that no card or official passage names. */
export function unsupportedPapers(answer: string, sources: string[]): string[] {
  const named = papersIn(answer);
  if (!named.size) return [];
  const backed = new Set(sources.flatMap((s) => [...papersIn(s)]));
  return [...named].filter((p) => !backed.has(p));
}
