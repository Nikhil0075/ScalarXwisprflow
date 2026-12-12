/**
 * The "ask about a scheme" catalog on the server (same file the phone loads: public/data/open-schemes.json,
 * built by scripts/build_open_catalog.py from the official catalog). Gives the agent the scheme card the
 * person is looking at, so answers about papers, office and helpline come from the card's official fields.
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Lang } from "../core/types";
import { cardInRegion, type LocalLines, type SchemeNames } from "../core/open";

export interface OpenScheme extends SchemeNames {
  state: string;
  minor: boolean;
  status: string;
  benefit: { en: string; hi: string; or: string } | null;
  benefit_url?: string;
  where: { en: string; hi: string; or: string } | null;
  /** url: the official page this paper is listed on, when it is not source_url. */
  docs: { en: string; hi: string; or: string; url?: string }[];
  who_en: string[];
  portal: string;
  helpline: { number: string; label: string } | null;
  source_url: string;
  local?: Record<string, LocalLines>;
  img: string | null;
}

let cache: OpenScheme[] | null = null;

export function openSchemes(): OpenScheme[] {
  if (cache) return cache;
  try {
    const j = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/open-schemes.json"), "utf8")) as { schemes: OpenScheme[] };
    cache = j.schemes;
  } catch {
    cache = [];
  }
  return cache;
}

export const openScheme = (id: string | undefined) => (id ? openSchemes().find((s) => s.id === id) : undefined);

/** True when this scheme (or sector) must stay off the AI model: scholarships and child schemes. */
export const isMinorScheme = (id: string | undefined) => !!openScheme(id)?.minor;

/** The card as plain lines for the agent (only fields with official evidence, and only lines valid in the person's state). */
export function cardLines(scheme: OpenScheme, lang: Lang, region: string | undefined): string[] {
  const s = cardInRegion(scheme, region);
  const t = (v: { en: string; hi: string; or: string } | null) => (v ? v[lang] || v.en : "");
  const out = [`scheme=${s.id}: ${s.name[lang] || s.name.en}${s.state !== "IN" ? ` (state scheme, ${s.state})` : ""}`];
  if (s.benefit) out.push(`benefit: ${t(s.benefit)}`);
  if (s.who_en.length) out.push(`who can get it (official, English): ${s.who_en.join(" | ")}`);
  if (s.docs.length) out.push(`papers: ${s.docs.map((d) => t(d)).join(", ")}`);
  else out.push("papers: no confirmed list for this person's state; say to ask the office which papers to bring");
  if (s.where) out.push(`where to apply: ${t(s.where)}`);
  if (s.portal) out.push(`official website: ${s.portal}`);
  if (s.helpline) out.push(`helpline: ${s.helpline.number} (${s.helpline.label})`);
  if (s.status === "unverified") out.push("note: current status not yet confirmed on an official page");
  return out;
}
