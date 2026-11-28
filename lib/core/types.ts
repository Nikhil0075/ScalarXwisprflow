export type Lang = "hi" | "en" | "or";

export type Need =
  | "udid"
  | "device"
  | "pension"
  | "education"
  // agriculture sector
  | "farm_income"
  | "crop_insurance"
  | "farm_credit"
  | "farm_pension";

/** Facts we may ask the user about. `annualIncome` is derived, never asked. */
export type FieldId =
  | "age"
  | "certificate"
  | "disabilityPercent"
  | "studyClass"
  | "monthlyIncome"
  | "bpl"
  | "annualIncome"
  // agriculture sector
  | "farmerType" // "owner" | "tenant" | "labourer"
  | "landHectares" // derived 0 for tenants/labourers when not stated
  | "inOdisha"
  | "incomeTaxPayer"
  | "hasKcc";

export type CertStatus = "yes" | "no" | "applied";

/** A closed numeric range, used when the user taps a range chip instead of saying a number. */
export type Range = [number, number];

export type FactValue = number | Range | boolean | string;

export interface Fact {
  value: FactValue;
  /** Only confirmed facts are used by the rules engine. */
  confirmed: boolean;
  source: "voice" | "tap" | "scan";
  /** Human read-back text, e.g. "₹1,50,000 saal (₹12,500 mahina)". */
  display?: string;
}

export type Facts = Partial<Record<FieldId, Fact>>;

export type Truth = true | false | "unknown";

export type RuleOp = "eq" | "gte" | "lte" | "in";

export interface Rule {
  field: FieldId;
  op: RuleOp;
  value: FactValue | FactValue[];
  fail_hi: string;
  fail_en: string;
  fail_or?: string;
}

export interface PolicyVersion {
  id: string;
  verified: boolean;
  rules: Rule[];
  note_hi: string;
  note_en: string;
  note_or?: string;
  source_url: string;
}

export interface Scheme {
  id: string;
  /** Defaults to "disability". */
  sector?: "disability" | "agriculture";
  /** Already has it (e.g. a KCC) → outcome "have_it". */
  have?: { field: FieldId; value: FactValue };
  /** Hide the card (instead of "not eligible") when one of these fields fails, e.g. a state scheme outside that state. */
  hideWhenFails?: FieldId[];
  needs: Need[];
  icon: string;
  name_hi: string;
  name_en: string;
  name_or?: string;
  /** Substantive eligibility rules (AND). */
  rules: Rule[];
  /** Evidence rules: affect readiness, never a hard "no". */
  documentRules: Rule[];
  /** Alternative rule sets (e.g. an approved but not yet verified revision). Evaluated separately. */
  policyVersions?: PolicyVersion[];
  /** Schemes sharing a group key: when one matches on `groupField`, the others are hidden. */
  group?: { id: string; field: FieldId };
  benefit_hi: string;
  benefit_en: string;
  benefit_or?: string;
  documents: string[];
  where_hi: string;
  where_en: string;
  where_or?: string;
  portal: string;
  helpline?: string;
  source_url: string;
  last_verified: string;
}

export interface DocumentInfo {
  icon: string;
  hi: string;
  en: string;
  or?: string;
  where_hi: string;
  where_en: string;
  where_or?: string;
}

export type Outcome =
  | "have_it"
  | "potentially_eligible"
  | "after_udid"
  | "needs_information"
  | "criteria_not_met"
  | "policy_review_required";

export interface SchemeResult {
  scheme: Scheme;
  outcome: Outcome;
  reasons_hi: string[];
  reasons_en: string[];
  reasons_or: string[];
  missing: FieldId[];
  /** Extra line, e.g. ADIP subsidy slab. */
  extra_hi?: string;
  extra_en?: string;
  extra_or?: string;
}
