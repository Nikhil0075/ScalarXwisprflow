import fs from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import TopicPanel from "../components/TopicPanel";
import type { Lang } from "../lib/core/types";
import type { OpenCatalog } from "../lib/ui/open-catalog";

const catalog = JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as OpenCatalog;
const noop = () => {};
/** The card's visible text, as a person from `region` sees it. */
const shown = (scheme: string, region: string, lang: Lang = "en") =>
  renderToStaticMarkup(
    createElement(TopicPanel, { lang, sector: catalog.schemes.find((s) => s.id === scheme)!.sector, scheme, region, catalog, onPick: noop, onRegion: noop, onSpeakCard: noop, onSay: noop, onNearby: () => {} }),
  )
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

describe("the scheme card on screen", () => {
  it("PMEGP in Odisha: no Goa or UP list, says to ask the office", () => {
    const t = shown("pmegp", "IN-OR");
    expect(t).not.toContain("Goa");
    expect(t).toContain("Ask the office which papers to bring.");
  });
  it("JSY in Odisha: no Goa papers, Buldhana office or Maharashtra helpline; CSC fallback shown", () => {
    const t = shown("jsy", "IN-OR");
    expect(t).not.toMatch(/Goa|Buldhana|Maharashtra|📞/);
    expect(t).toContain("Common Service Centre");
  });
  it("NFSA shows Odisha's list in Odisha only, and Hindi/Odia fallbacks elsewhere", () => {
    expect(shown("nfsa", "IN-OR")).toContain("Odisha One");
    expect(shown("nfsa", "IN-BR", "hi")).toContain("कौन से कागज़ लगेंगे");
    expect(shown("nfsa", "IN-BR", "or")).toContain("କେଉଁ କାଗଜ ଦରକାର");
  });
  it("PMAY-G sends only Madhya Pradesh people to its Janpad Panchayat", () => {
    expect(shown("pmay_g", "IN-MP")).toContain("Janpad Panchayat");
    expect(shown("pmay_g", "IN-OR")).not.toContain("Madhya Pradesh");
  });
});
