"use client";
import { useEffect, useState } from "react";
import type { Lang } from "../core/types";
import { cardInRegion, openSectorName, type LocalLines } from "../core/open";

/** One scheme card of an "ask about a scheme" sector (public/data/open-schemes.json). */
export interface OpenCard {
  id: string;
  sector: string;
  state: string;
  minor: boolean;
  status: string;
  name: { en: string; hi: string; or: string };
  aliases: string[];
  benefit: { en: string; hi: string; or: string } | null;
  /** The official page the amount was read from, when it is not source_url. */
  benefit_url?: string;
  where: { en: string; hi: string; or: string } | null;
  /** url: the official page this paper is listed on, when it is not source_url. */
  docs: { en: string; hi: string; or: string; url?: string }[];
  who_en: string[];
  portal: string;
  helpline: { number: string; label: string } | null;
  source_url: string;
  last_verified: string;
  /** State-only lines of a national card, by state; read them through cardFor(). */
  local?: Record<string, LocalLines>;
  img: string | null;
}

export interface OpenCatalog {
  sectors: { id: string; hi: string; en: string; or: string; img: string | null }[];
  schemes: OpenCard[];
}

let cached: Promise<OpenCatalog | null> | null = null;

/** Loaded once, only when a new-sector screen is first needed (~25 KB gzipped). */
export function loadOpenCatalog(): Promise<OpenCatalog | null> {
  cached ??= fetch("/data/open-schemes.json")
    .then((r) => (r.ok ? (r.json() as Promise<OpenCatalog>) : null))
    .catch(() => {
      cached = null; // try again next time (e.g. offline for a moment)
      return null;
    });
  return cached;
}

export function useOpenCatalog(enabled: boolean): OpenCatalog | null {
  const [cat, setCat] = useState<OpenCatalog | null>(null);
  useEffect(() => {
    if (enabled && !cat) void loadOpenCatalog().then(setCat);
  }, [enabled, cat]);
  return cat;
}

/** Central schemes plus the person's own state's (another state's scheme is never offered). */
export function cardsFor(cat: OpenCatalog | null, sector: string, region: string | undefined): OpenCard[] {
  if (!cat) return [];
  return cat.schemes.filter((s) => s.sector === sector && (s.state === "IN" || (region && region !== "IN" && s.state === region)));
}

/** One card as the person's state sees it (another state's papers or office are never shown). */
export function cardFor(cat: OpenCatalog | null, id: string | undefined, region: string | undefined): OpenCard | undefined {
  const c = id ? cat?.schemes.find((s) => s.id === id) : undefined;
  return c && cardInRegion(c, region);
}

const t3 = (v: { en: string; hi: string; or: string } | null | undefined, lang: Lang) => (v ? v[lang] || v.en : "");

/** What the app says when a card opens: name, what it gives, where to go. Only official card fields. */
export function cardSpeech(c: OpenCard, lang: Lang): string[] {
  const name = t3(c.name, lang);
  const out = [name + "."];
  if (c.benefit) out.push(t3(c.benefit, lang));
  if (c.where) out.push(t3(c.where, lang));
  if (!c.docs.length) {
    out.push(
      lang === "hi"
        ? "कौन से कागज़ लगेंगे, यह दफ़्तर में पूछ लीजिए। कुछ भी पूछिए।"
        : lang === "or"
          ? "କେଉଁ କାଗଜ ଦରକାର, ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ। କିଛି ବି ପଚାରନ୍ତୁ।"
          : "Ask the office which papers to bring. Ask me anything.",
    );
    return out;
  }
  out.push(
    lang === "hi"
      ? "कागज़ों की सूची स्क्रीन पर है। कुछ भी पूछिए।"
      : lang === "or"
        ? "କାଗଜ ତାଲିକା ସ୍କ୍ରିନରେ ଅଛି। କିଛି ବି ପଚାରନ୍ତୁ।"
        : "The list of papers is on the screen. Ask me anything.",
  );
  return out;
}

/** Starter questions on a card (tapped, they go through the same path as speech). */
export function cardQuestions(c: OpenCard | undefined, sector: string, lang: Lang): string[] {
  const n = c ? t3(c.name, lang) : openSectorName(sector, lang);
  if (lang === "hi") return [`${n} किसे मिलता है?`, `${n} के लिए कौन से कागज़ चाहिए?`, `${n} के लिए कहाँ आवेदन करें?`];
  if (lang === "or") return [`${n} କିଏ ପାଇପାରିବେ?`, `${n} ପାଇଁ କେଉଁ କାଗଜ ଦରକାର?`, `${n} ପାଇଁ କେଉଁଠି ଆବେଦନ କରିବି?`];
  return [`Who can get ${n}?`, `What papers do I need for ${n}?`, `Where do I apply for ${n}?`];
}
