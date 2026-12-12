"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/core/types";

export interface SectorTile {
  id: string;
  hi: string;
  en: string;
  or: string;
  img: string;
}

/** Tiles on a phone before "all": two rows of four, the last place being the "all" tile. */
const FIRST = 7;

/**
 * The kinds of help, as picture tiles with no sideways scrolling (many people never find what is off the
 * edge). A phone shows two rows and an "all" tile that opens every kind at once; wider screens show them
 * all. Choosing one closes the grid again, with the chosen tile always among those shown.
 */
export default function SectorGrid({ lang, tiles, selected, onPick }: { lang: Lang; tiles: SectorTile[]; selected: string; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const closed = useRef(false);
  const L = (hi: string, en: string, or: string) => (lang === "hi" ? hi : lang === "or" ? or : en);
  const at = tiles.findIndex((t) => t.id === selected);
  // A chosen kind from further down takes the last place, so the person always sees what they picked.
  const shown = (i: number) => open || (at >= FIRST ? i < FIRST - 1 || i === at : i < FIRST);
  const rest = tiles.filter((_, i) => !shown(i));

  // The page gets shorter when the grid closes: bring the choice and its schemes back into view.
  useEffect(() => {
    if (open || !closed.current) return;
    closed.current = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.current?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }, [open]);

  const close = () => {
    closed.current = open;
    setOpen(false);
  };
  const tile = "press min-h-[92px] flex-col items-center gap-1 rounded-[20px] px-1 py-2 text-center text-[13px] font-bold leading-tight";

  return (
    <div ref={box} role="group" aria-label={L("मदद का प्रकार", "Kind of help", "ସାହାଯ୍ୟର ପ୍ରକାର")} className="mb-4 grid scroll-mt-20 grid-cols-4 gap-2 max-[359px]:grid-cols-3 md:grid-cols-6 lg:grid-cols-5 xl:grid-cols-6">
      {tiles.map((t, i) => (
        <button
          key={t.id}
          aria-pressed={selected === t.id}
          onClick={() => {
            onPick(t.id);
            close();
          }}
          className={`${tile} ${shown(i) ? "flex" : "hidden md:flex"} ${selected === t.id ? "bg-gradient-to-b from-saffron to-coral text-white shadow-md" : "bg-white/80 text-ink shadow-sm"}`}
        >
          <img src={t.img} alt="" className="h-12 w-12 rounded-xl bg-white/90 object-contain p-0.5" />
          {L(t.hi, t.en, t.or)}
        </button>
      ))}
      <button aria-expanded={open} onClick={() => (open ? close() : setOpen(true))} className={`${tile} flex border-2 border-dashed border-saffron/60 bg-saffron/10 text-ink md:hidden`}>
        {open ? (
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/90 text-2xl" aria-hidden>
            ▲
          </span>
        ) : (
          <span className="grid h-12 w-12 grid-cols-2 gap-0.5 rounded-xl bg-white/90 p-1" aria-hidden>
            {rest.slice(0, 4).map((t) => (
              <img key={t.id} src={t.img} alt="" className="h-full w-full object-contain" />
            ))}
          </span>
        )}
        {open ? L("कम देखें", "Show less", "କମ୍ ଦେଖନ୍ତୁ") : L(`सब देखें +${rest.length}`, `See all +${rest.length}`, `ସବୁ ଦେଖନ୍ତୁ +${rest.length}`)}
      </button>
    </div>
  );
}
