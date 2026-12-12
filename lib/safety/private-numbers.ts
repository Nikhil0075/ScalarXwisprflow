/**
 * Aadhaar, bank and phone numbers must not travel: anything with 10 or more digits in a row (spaces and
 * hyphens allowed) is replaced before the words are shown, sent to a server or given to the AI model.
 * Rupee amounts, ages and years are far shorter.
 */
const LONG_NUMBER = /[0-9०-९୦-୯](?:[\s-]{0,2}[0-9०-९୦-୯]){9,}/gu;

export const hidePrivateNumbers = (text: string): string => text.replace(LONG_NUMBER, "••••");
