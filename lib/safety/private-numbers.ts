/**
 * Aadhaar, bank and phone numbers must not travel: any run of 10 or more digits is replaced before the words
 * are shown, sent to a server or given to the AI model, however it is written: spaces, dots, slashes, commas,
 * any kind of dash, invisible characters, and digits of any script mixed together.
 * Amounts ("10,00,000"), dates and year ranges written the normal way are left alone.
 */
const SEP = "[\\s\\p{P}\\p{Cf}\\p{Sm}\\p{Sk}]{0,4}";
const run = (min: number) => new RegExp(`\\p{Nd}(?:${SEP}\\p{Nd}){${min - 1},}`, "gu");
const LONG_NUMBER = run(10);
/** While a person is still speaking a number is not whole yet: hide it from the 7th digit. */
const LIVE_NUMBER = run(7);

/** "₹15,000, 20,000" or "01/04/2024 - 31/03/2025": every part is an ordinary amount or date. */
const AMOUNT = "\\d{1,3}(?:,\\d{2,3})*,\\d{3}(?:\\.\\d{1,2})?";
const DATE = "\\d{1,2}([/.-])\\d{1,2}\\1\\d{4}";
const ORDINARY = new RegExp(`^(?:${AMOUNT}(?:[\\s,;/–—-]+${AMOUNT})*|${DATE}(?:[\\s,–—-]+\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{4})*)$`, "u");

/** Digits of any script as 0-9 (each script's digits are ten code points in a row). */
function ascii(s: string): string {
  return s.replace(/\p{Nd}/gu, (d) => {
    let zero = d.codePointAt(0)!;
    for (let i = 0; i < 9 && /\p{Nd}/u.test(String.fromCodePoint(zero - 1)); i++) zero--;
    return String(d.codePointAt(0)! - zero);
  });
}

/** A number read out digit by digit and written as words ("एक दो तीन…"). */
const DIGIT_WORD =
  "(?:शून्य|ज़ीरो|जीरो|एक|दो|तीन|चार|पाँच|पांच|छह|छः|छे|सात|आठ|नौ|ଶୂନ|ଶୂନ୍ୟ|ଏକ|ଦୁଇ|ତିନି|ଚାରି|ପାଞ୍ଚ|ଛଅ|ସାତ|ଆଠ|ନଅ|zero|oh|one|two|three|four|five|six|seven|eight|nine|shunya|ek|do|teen|char|chaar|paanch|panch|chhah|chhe|saat|aath|nau)";
const spoken = (min: number) => new RegExp(`(?<![\\p{L}\\p{M}])${DIGIT_WORD.normalize("NFC")}(?:[\\s,.-]+${DIGIT_WORD.normalize("NFC")}){${min - 1},}(?![\\p{L}\\p{M}])`, "giu");
const SPOKEN = spoken(10);
const LIVE_SPOKEN = spoken(7);

const hide = (text: string, digits: RegExp, words: RegExp) => text.replace(digits, (m) => (ORDINARY.test(ascii(m)) ? m : "••••")).normalize("NFC").replace(words, "••••");

export const hidePrivateNumbers = (text: string): string => hide(text, LONG_NUMBER, SPOKEN);
export const hideLiveNumbers = (text: string): string => hide(text, LIVE_NUMBER, LIVE_SPOKEN);
