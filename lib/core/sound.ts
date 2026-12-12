/**
 * Match scheme names by how they sound, whatever script they are written in.
 * Sarvam (mode=codemix) writes English words in Latin letters inside a Hindi or Odia sentence: people say
 * "मुद्रा लोन" and the app hears "मुद्रा loan". It also mixes up close sounds ("महतारी बंधन" for "वंदन").
 * Each word becomes its consonants, with close sounds folded together, so all of these agree:
 *   loan = लोन = ଲୋନ (ln), pension = पेंशन (pnsn), vandan = वंदन = बंधन (bndn)
 */
const DEV: Record<string, string> = {
  क: "k", ख: "k", ग: "g", घ: "g", ङ: "n", च: "c", छ: "c", ज: "j", झ: "j", ञ: "n", ट: "t", ठ: "t", ड: "d", ढ: "d", ण: "n",
  त: "t", थ: "t", द: "d", ध: "d", न: "n", प: "p", फ: "f", ब: "b", भ: "b", म: "m", य: "y", र: "r", ल: "l", ळ: "l", व: "b",
  श: "s", ष: "s", स: "s", ह: "h", "ं": "n",
};
const ODIA: Record<string, string> = {
  କ: "k", ଖ: "k", ଗ: "g", ଘ: "g", ଙ: "n", ଚ: "c", ଛ: "c", ଜ: "j", ଝ: "j", ଞ: "n", ଟ: "t", ଠ: "t", ଡ: "d", ଢ: "d", ଣ: "n",
  ତ: "t", ଥ: "t", ଦ: "d", ଧ: "d", ନ: "n", ପ: "p", ଫ: "f", ବ: "b", ଭ: "b", ମ: "m", ଯ: "y", ୟ: "y", ର: "r", ଲ: "l", ଳ: "l", ୱ: "b",
  ଶ: "s", ଷ: "s", ସ: "s", ହ: "h", "ଂ": "n",
};
const VOWEL_START = /^[aeiouअआइईउऊऋएऐऑओऔଅଆଇଈଉଊଋଏଐଓଔ]/;

function latin(w: string): string {
  return w
    .replace(/[ts]+ion/g, "sn")
    .replace(/sch/g, "sk")
    .replace(/ch+/g, "C")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/[cq]/g, "k")
    .replace(/C/g, "c")
    .replace(/ph/g, "f")
    .replace(/([bdgjkst])h/g, "$1")
    .replace(/x/g, "ks")
    .replace(/z/g, "j")
    .replace(/[vw]/g, "b")
    .replace(/[aeiou]/g, "");
}

/** The consonant skeleton of one word ("" when it has none). */
export function soundOf(word: string): string {
  const w = word.toLowerCase().normalize("NFC");
  if (/^[pc]m[a-z]/.test(w)) return w; // PMAY, PMJAY: letters, not a sound ("पीएम" is only PM)
  const body = /^[a-z]+$/.test(w) ? latin(w) : [...w].map((ch) => DEV[ch] ?? ODIA[ch] ?? (/[a-z0-9]/.test(ch) ? ch : "")).join("");
  // y is often written as a vowel: it counts only at the start of a word.
  const first = VOWEL_START.test(w) ? "a" : "";
  const skeleton = first + body.replace(/(?<=.)y/g, "");
  return skeleton.replace(/(.)\1+/g, "$1");
}

/**
 * Does the sentence contain this name by sound? Short names are skipped: two consonants fit too many words.
 * One word needs six consonants ("आवेदन" must not open the ABADANA scheme), a longer name five in all.
 */
export function soundsLike(heard: string[], name: string[]): boolean {
  if (!name.length || name.some((s) => !s)) return false;
  const size = name.join("").length;
  if (size < (name.length === 1 ? 6 : 5)) return false;
  for (let i = 0; i + name.length <= heard.length; i++) if (name.every((s, j) => heard[i + j] === s)) return true;
  return false;
}
