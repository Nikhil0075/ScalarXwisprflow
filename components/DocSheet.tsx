"use client";

import { useEffect } from "react";
import { loc, pick, tr } from "@/lib/core/i18n";
import type { DocumentInfo, Lang } from "@/lib/core/types";
import { cue } from "@/lib/feedback";
import { DOC_VISUALS, SAMPLE_NOTE, UDID_BANDS, type UdidBand } from "@/lib/ui/doc-visuals";
import DocPicture from "./DocPicture";

interface Props {
  id: string;
  info: DocumentInfo | { icon: string; hi: string; en: string; or?: string };
  /** Where this kind of paper is made, when known (scheme-card papers pass it separately). */
  source?: DocumentInfo;
  /** More pictures, when the card asks for two papers in one line. */
  also?: string[];
  lang: Lang;
  band?: UdidBand;
  have?: boolean;
  /** Absent on a scheme card: there is no checklist to tick. */
  onHave?: (v: boolean) => void;
  onSpeak: (text: string) => void;
  onClose: () => void;
}

/** "This is what the paper looks like" — big sample picture, spoken description, where to get it. */
export default function DocSheet({ id, info, source, also = [], lang, band, have, onHave, onSpeak, onClose }: Props) {
  const L = pick(lang);
  const v = DOC_VISUALS[id];
  const looks = v ? [v, ...also.map((x) => DOC_VISUALS[x])].map((x) => x.looks[lang]).join(" ") : tr(info, lang);
  const from = source ?? ("where_hi" in info ? info : undefined);
  const where = from ? loc<string>(from, "where", lang) : "";

  useEffect(() => {
    onSpeak(where ? `${looks} ${L("कहाँ से मिलेगा:", "Where to get it:", "କେଉଁଠୁ ମିଳିବ:")} ${where}` : looks);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm" role="dialog" aria-modal aria-label={tr(info, lang)} onClick={onClose}>
      <div className="rise-in relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[34px] bg-cream px-5 pb-8 pt-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="press absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-sm" aria-label={L("बंद करें", "Close", "ବନ୍ଦ କରନ୍ତୁ")}>
          ✕
        </button>
        <p className="pr-12 text-sm font-semibold text-ink-soft">{L("यह कागज़ ऐसा दिखता है", "This is what it looks like", "ଏହି କାଗଜ ଏପରି ଦେଖାଯାଏ")}</p>
        <h2 className="pr-12 text-[22px] font-extrabold leading-tight text-ink">
          {info.icon} {tr(info, lang)}
        </h2>

        <div className="mt-3 rounded-[24px] bg-white p-3 shadow-[0_10px_24px_-14px_rgba(122,90,69,0.5)]">
          <DocPicture id={id} lang={lang} band={band} className="mx-auto w-full max-w-[320px]" />
          {also.map((x) => (
            <DocPicture key={x} id={x} lang={lang} className="mx-auto mt-3 w-full max-w-[320px]" />
          ))}
        </div>

        {id === "udid" && (
          <div className="mt-3 grid grid-cols-3 gap-2" aria-label={L("कार्ड के रंग", "Card colours", "କାର୍ଡର ରଙ୍ଗ")}>
            {(Object.keys(UDID_BANDS) as UdidBand[]).map((b) => (
              <div key={b} className={`rounded-2xl bg-white p-1.5 text-center ${band === b ? "ring-3 ring-saffron" : "opacity-80"}`}>
                <DocPicture id="udid" lang={lang} band={b} className="w-full" />
                <p className="text-[12px] font-bold leading-tight text-ink">{UDID_BANDS[b].label[lang]}</p>
                {band === b && <p className="text-[11px] font-bold text-coral">{L("आपका", "Yours", "ଆପଣଙ୍କର")}</p>}
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => {
            cue("tap");
            onSpeak(looks);
          }}
          className="press mt-3 w-full rounded-[20px] bg-white px-4 py-3 text-left text-[17px] font-semibold leading-snug text-ink shadow-sm"
        >
          {looks} <span aria-hidden className="opacity-70">🔊</span>
        </button>

        {where && (
          <p className="mt-3 rounded-[20px] bg-leaf-soft px-4 py-3 text-[16px] text-ink">
            <b>{L("कहाँ से मिलेगा:", "Where to get it:", "କେଉଁଠୁ ମିଳିବ:")}</b> {where}
          </p>
        )}

        {v?.official && (
          <a href={v.official.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-ink-soft underline">
            📄 {v.official.label[lang]}
          </a>
        )}

        {onHave && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              cue("success");
              onHave(true);
              onClose();
            }}
            className={`press rounded-[20px] py-3.5 text-[18px] font-bold shadow-md ${have === true ? "bg-leaf text-white" : "bg-white text-ink"}`}
          >
            ✓ {L("मेरे पास है", "I have it", "ମୋ ପାଖରେ ଅଛି")}
          </button>
          <button
            onClick={() => {
              cue("tap");
              onHave(false);
              onClose();
            }}
            className={`press rounded-[20px] py-3.5 text-[18px] font-bold shadow-md ${have === false ? "bg-coral text-white" : "bg-white text-ink"}`}
          >
            ✕ {L("नहीं है", "Don't have it", "ନାହିଁ")}
          </button>
        </div>
        )}

        <p className="mt-3 text-center text-xs text-ink-soft">🧾 {SAMPLE_NOTE[lang]}</p>
      </div>
    </div>
  );
}
