"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { pick } from "@/lib/core/i18n";
import { DOCUMENTS } from "@/lib/core/rules";
import type { Lang } from "@/lib/core/types";
import { cue } from "@/lib/feedback";
import type { PaperTile } from "@/lib/ui/doc-match";
import DocPicture from "./DocPicture";
import DocSheet from "./DocSheet";

/** The papers of a scheme as sample pictures; a tap shows the paper large and says how to recognise it. */
export default function DocTiles({ tiles, lang, onSpeak }: { tiles: PaperTile[]; lang: Lang; onSpeak: (text: string) => void }) {
  const L = pick(lang);
  const [open, setOpen] = useState<PaperTile | null>(null);
  const name = (t: PaperTile) => t.label[lang] || t.label.en;
  return (
    <>
      <p className="mb-1.5 text-[13px] text-ink-soft">{L("👆 दबाकर देखें कि कागज़ कैसा दिखता है", "👆 Tap to see what the paper looks like", "👆 ଦବାଇ ଦେଖନ୍ତୁ କାଗଜ କିପରି ଦେଖାଯାଏ")}</p>
      <ul className="grid grid-cols-3 gap-2" aria-label={L("कागज़ों के नमूने", "Sample pictures of the papers", "କାଗଜର ନମୁନା")}>
        {tiles.map((t) => (
          <li key={t.label.en}>
            <button
              onClick={() => {
                cue("tap");
                setOpen(t);
              }}
              className="press flex h-full w-full flex-col items-center gap-1 rounded-[18px] bg-cream px-1.5 pb-2 pt-2 text-center shadow-sm"
              aria-label={L(`${name(t)} — कैसा दिखता है`, `What ${name(t)} looks like`, `${name(t)} — କିପରି ଦେଖାଯାଏ`)}
            >
              {t.ids.length ? <DocPicture id={t.ids[0]} lang={lang} className="h-[68px] w-full" /> : <span className="grid h-[68px] place-items-center text-4xl">📄</span>}
              <span className="w-full text-[13px] font-semibold leading-tight text-ink [overflow-wrap:anywhere]">{name(t)}</span>
            </button>
          </li>
        ))}
      </ul>
      {open &&
        createPortal(
          <DocSheet
            id={open.ids[0] ?? ""}
            also={open.ids.slice(1)}
            info={{ icon: DOCUMENTS[open.ids[0]]?.icon ?? "📄", ...open.label }}
            source={DOCUMENTS[open.ids[0]]}
            lang={lang}
            onSpeak={onSpeak}
            onClose={() => setOpen(null)}
          />,
          document.body,
        )}
    </>
  );
}
