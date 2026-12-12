/**
 * Which sample picture belongs to a paper named on a scheme card. Cards name papers in their own official
 * words ("Self-attested proof of age for the Jharkhand old-age pension"), so the picture is found from the
 * English label: first match wins, specific papers before general ones. tests/doc-match.test.ts checks that
 * every paper on every card has one.
 */
import { papersIn } from "../safety/papers";
import { DOC_VISUALS } from "./doc-visuals";

export type PaperLabel = { en: string; hi: string; or: string };
export type PaperTile = { ids: string[]; label: PaperLabel };

const RULES: [RegExp, string[]][] = [
  [/one time registration/i, ["enrol_slip"]],
  [/worker registration/i, ["worker_card"]],
  [/electricity bill generally/i, ["address"]],
  [/aadhaar and pan\b/i, ["aadhaar", "pan"]],
  [/identity and address/i, ["id_card", "address"]],
  [/form and passport photo/i, ["form", "photo"]],
  [/salary statement/i, ["office_letter", "statement"]],
  [/^passport-size|family group photo/i, ["photo"]],
  [/date of birth|child.s age/i, ["age"]],
  [/enrolment slips/i, ["enrol_slip", "bank"]],
  [/aadhaar and residence certificate/i, ["aadhaar", "domicile"]],
  [/\bration card or aadhaar/i, ["ration_card", "aadhaar"]],
  [/mother and child (health|protection)/i, ["mch_card"]],
  [/aadhaar-linked|bank account|passbook/i, ["bank"]],
  [/aadhaar number and registered mobile/i, ["aadhaar", "mobile"]],
  [/railway concession certificate for/i, ["rail_concession"]],
  [/udid or railway/i, ["udid", "rail_concession"]],
  [/consent form/i, ["consent"]],
  [/aadhaar/i, ["aadhaar"]],
  [/\bfir\b/i, ["fir", "medical"]],
  [/medical board|disability certificate|fit to travel|medical (fitness )?certificate/i, ["medical_cert"]],
  [/prescription/i, ["prescription"]],
  [/hospital registration/i, ["medical"]],
  [/\bpan\b/i, ["pan"]],
  [/birth certificate, bpl card/i, ["age", "bpl"]],
  [/proof of age|age proof|birth certificate/i, ["age"]],
  [/death certificate/i, ["death_cert"]],
  [/income affidavit|affidavit that|undertaking|declaration|details of other assistance/i, ["declaration"]],
  [/income certificate/i, ["income"]],
  [/caste|community certificate|sc or st status/i, ["caste"]],
  [/domicile|residence certificate|rural area certificate/i, ["domicile"]],
  [/marriage/i, ["marriage"]],
  [/transgender/i, ["transgender"]],
  [/cancelled cheque/i, ["cheque"]],
  [/bank statement/i, ["statement"]],
  [/job card/i, ["job_card"]],
  [/\bration card/i, ["ration_card"]],
  [/e-shram/i, ["eshram"]],
  [/vending/i, ["vending"]],
  [/project report/i, ["report"]],
  [/land owner|house record|ownership or occupancy/i, ["land_record"]],
  [/lease deed/i, ["lease"]],
  [/purchase receipt|fee schedule|fee certificate/i, ["receipt"]],
  [/admission|enrolled at|course enrolment|bonafide/i, ["school"]],
  [/class 10|marksheet/i, ["marksheet"]],
  [/training certificate|sports achievement/i, ["certificate"]],
  [/employment certificate|occupation proof|legal heir|release certificate/i, ["office_letter"]],
  [/photo/i, ["photo"]],
  [/address/i, ["address"]],
  [/identity|id card/i, ["id_card"]],
  [/mobile/i, ["mobile"]],
  [/\bform\b/i, ["form"]],
];

/** Picture ids for a paper, by its English label ([] = none known). */
export const pictureFor = (en: string): string[] => RULES.find(([re]) => re.test(en))?.[1] ?? [];

/** One tile per paper on a card, in the card's order; the same paper listed twice is shown once. */
export function cardTiles(docs: PaperLabel[]): PaperTile[] {
  const seen = new Set<string>();
  return docs.filter((d) => !seen.has(d.en) && seen.add(d.en)).map((label) => ({ ids: pictureFor(label.en), label }));
}

/** Kinds of paper safety/papers.ts recognises in a sentence → their pictures. */
const NAMED: Record<string, string> = {
  aadhaar: "aadhaar",
  pan_card: "pan",
  voter_card: "id_card",
  ration_card: "ration_card",
  passbook: "bank",
  photo: "photo",
  age_proof: "age",
  address_proof: "address",
  income_proof: "income",
  caste_proof: "caste",
  death_proof: "death_cert",
  marriage_proof: "marriage",
};

/** Tiles for the papers an answer names, when no scheme card lists them. */
export function tilesInAnswer(answer: string): PaperTile[] {
  return [...papersIn(answer)].flatMap((k) => {
    const v = DOC_VISUALS[NAMED[k]];
    return v ? [{ ids: [NAMED[k]], label: v.title }] : [];
  });
}
