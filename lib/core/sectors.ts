import type { Need } from "./types";

/** The app serves several sectors; each is a set of needs + schemes + questions in data/. */
export type Sector = "disability" | "agriculture";

export const SECTOR_NEEDS: Record<Sector, Need[]> = {
  disability: ["udid", "device", "pension", "education"],
  agriculture: ["farm_income", "crop_insurance", "farm_credit", "farm_pension"],
};

export function sectorOfNeed(n: Need): Sector {
  return SECTOR_NEEDS.agriculture.includes(n) ? "agriculture" : "disability";
}

/** The sector a conversation is about (from its first need); undefined until a need is known. */
export function sectorOf(needs: Need[]): Sector | undefined {
  return needs.length ? sectorOfNeed(needs[0]) : undefined;
}

export const hasSector = (needs: Need[], s: Sector) => needs.some((n) => sectorOfNeed(n) === s);
