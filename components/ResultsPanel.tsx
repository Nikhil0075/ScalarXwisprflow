"use client";

import { OUTCOME_STYLE, headline, type Summary } from "@/lib/core/explain";
import { loc, pick, tr } from "@/lib/core/i18n";
import type { Lang } from "@/lib/core/types";
import { useState } from "react";
import type { UdidBand } from "@/lib/ui/doc-visuals";
import DocPicture from "./DocPicture";
import DocSheet from "./DocSheet";
import { checklist, officeScript } from "@/lib/conversation/next-steps";
import type { Sector } from "@/lib/core/sectors";
import { officesIn, type OfficeKind } from "@/lib/core/nearby";

const TONE: Record<string, { card: string; badge: string }> = {
  green: { card: "bg-leaf-soft", badge: "bg-leaf text-white" },
  amber: { card: "bg-tile-yellow", badge: "bg-saffron text-white" },
  blue: { card: "bg-sky-100", badge: "bg-sky-600 text-white" },
  gray: { card: "bg-stone-100", badge: "bg-stone-500 text-white" },
  orange: { card: "bg-tile-peach", badge: "bg-coral text-white" },
};

interface Props {
  summary: Summary;
  lang: Lang;
  docState: Record<string, boolean | undefined>;
  onToggleDoc: (id: string) => void;
  /** Set a document's state directly (from the picture sheet). */
  onSetDoc: (id: string, have: boolean) => void;
  /** UDID card colour that matches this person's disability %, if known. */
  udidBand?: UdidBand;
  onSpeak: (text: string) => void;
  onRestart: () => void;
  speaking: boolean;
  /** Sector of this result, for the household offer. */
  sector?: Sector;
  /** Start the other sector, keeping household facts (only on tap). */
  onOtherSector?: (s: Sector) => void;
  /** Open the list of nearby offices of these kinds. */
  onNearby: (kinds: OfficeKind[]) => void;
}

function Pin() {
  return (
    <svg width="46" height="60" viewBox="0 0 46 60" aria-hidden className="float drop-shadow-md">
      <path d="M23 58C23 58 44 35 44 22A21 21 0 1 0 2 22C2 35 23 58 23 58Z" fill="#FF5A3C" />
      <circle cx="23" cy="22" r="8.5" fill="white" />
    </svg>
  );
}

export default function ResultsPanel({ summary, lang, docState, onToggleDoc, onSetDoc, udidBand, onSpeak, onRestart, speaking, sector, onOtherSector, onNearby }: Props) {
  const [viewDoc, setViewDoc] = useState<string | null>(null);
  const hi = lang === "hi";
  const L = pick(lang);
  const missingDocs = summary.documents.filter((d) => docState[d.id] === false);
  const ready = summary.documents.filter((d) => docState[d.id] === true).length;
  const nextOffices = officesIn(summary.results.find((r) => r.scheme.id === summary.nextStep?.schemeId)?.scheme.where_en);
  const missingOffices = [...new Set(missingDocs.flatMap((d) => officesIn(d.info.where_en)))];
  const allGood = summary.results.some((r) => r.outcome === "potentially_eligible" || r.outcome === "have_it");

  return (
    <section className="mt-4 flex flex-col gap-5" aria-label={L("नतीजा", "Results", "ଫଳାଫଳ")}>
      <header className="rise-in text-center">
        <p className="text-[40px] font-extrabold leading-none text-ink">
          <span className="mr-2 text-saffron">›</span>
          {allGood ? L("बहुत अच्छा!", "Great news!", "ବହୁତ ଭଲ!") : L("आपका रास्ता", "Your path", "ଆପଣଙ୍କ ବାଟ")}
          <span className="ml-2 text-saffron">‹</span>
        </p>
        <p className="mt-1 text-[19px] font-semibold text-ink">{L("आपके लिए यह आगे का रास्ता है", "Here is your way forward", "ଆପଣଙ୍କ ପାଇଁ ଆଗକୁ ଏହି ବାଟ")}</p>
      </header>

      {/* Next step — the hero card, with fanned cards behind it */}
      {summary.nextStep && (
        <div className="rise-in relative mx-1 mt-2" style={{ animationDelay: "120ms" }}>
          <div className="absolute inset-0 -rotate-6 rounded-[30px] bg-tile-peach" aria-hidden />
          <div className="absolute inset-0 rotate-3 rounded-[30px] bg-tile-lilac" aria-hidden />
          <div id="yatra-card" className="relative overflow-hidden rounded-[30px] bg-leaf-soft p-5 shadow-[0_18px_40px_-18px_rgba(46,158,91,0.6)]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf px-4 py-1.5 text-[17px] font-bold text-white">
              ✓ {L("अगला कदम", "Next step", "ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ")}
            </span>
            <p className="mt-3 text-[24px] font-bold leading-tight text-leaf">{summary.nextStep.where}</p>
            {summary.nextStep.place && <p className="mt-1 text-[17px] font-semibold text-ink">📍 {summary.nextStep.place}</p>}
            {nextOffices.length > 0 && (
            <button onClick={() => onNearby(nextOffices)} className="press no-print mt-2 rounded-full bg-leaf px-4 py-2.5 text-[16px] font-bold text-white shadow-sm">
              📍 {L("सबसे नज़दीकी जगह दिखाइए", "Find the nearest one", "ସବୁଠାରୁ ପାଖ ସ୍ଥାନ ଦେଖାନ୍ତୁ")}
            </button>
            )}
            <div className="relative mt-3 h-28">
              <img src="/illustrations/village.svg" alt="" className="absolute inset-x-0 bottom-0 w-full rounded-2xl object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
              <div className="absolute left-1/2 top-0 -translate-x-1/2">
                <Pin />
              </div>
            </div>
            <p className="mt-2 break-all text-sm font-semibold text-ink">
              🌐{" "}
              <a className="underline" href={summary.nextStep.portal} target="_blank" rel="noreferrer">
                {summary.nextStep.portal.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
              {summary.nextStep.helpline && (
                <>
                  {"  ·  "}📞 <a href={`tel:${summary.nextStep.helpline.replace(/\s/g, "")}`}>{summary.nextStep.helpline}</a>
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Every scheme, as a numbered journey */}
      <ol className="flex flex-col gap-3">
        {summary.results.map((r, i) => {
          const firstStep = r.scheme.id === "udid" && r.outcome === "potentially_eligible";
          const style = firstStep ? { icon: "👉", tone: "amber", hi: "पहला कदम", en: "First step", or: "ପ୍ରଥମ ପଦକ୍ଷେପ" } : OUTCOME_STYLE[r.outcome];
          const tone = TONE[style.tone];
          const h = headline(r, lang);
          return (
            <li key={r.scheme.id} className={`rise-in relative rounded-[24px] ${tone.card} p-4`} style={{ animationDelay: `${240 + i * 110}ms` }}>
              <div className="flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-3xl shadow-sm" aria-hidden>
                  {r.scheme.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-bold ${tone.badge}`}>
                    {style.icon} {tr(style, lang)}
                  </span>
                  <p className="mt-1 text-[17px] font-semibold leading-snug text-ink">{h.full}</p>
                  <a className="mt-1 inline-block text-xs text-ink-soft underline" href={r.scheme.source_url} target="_blank" rel="noreferrer">
                    {L("सरकारी स्रोत", "Official source", "ସରକାରୀ ଉତ୍ସ")} · {r.scheme.last_verified}
                  </a>
                </div>
                <button
                  onClick={() => onSpeak(h.full)}
                  className="press no-print grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-xl shadow-sm"
                  aria-label={L("सुनिए", "Listen", "ଶୁଣନ୍ତୁ")}
                >
                  🔊
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Documents */}
      {(() => {
        const script = officeScript(summary.nextStep?.schemeId, lang);
        const steps = checklist(summary, lang);
        return (
          <>
            {script && (
              <section className="rise-in rounded-[24px] bg-ink p-4 text-white shadow-lg" style={{ animationDelay: "420ms" }}>
                <p className="text-sm font-semibold text-white/70">🗣 {L("दफ़्तर में यह बोलिए", "Say this at the office", "ଅଫିସରେ ଏହା କୁହନ୍ତୁ")}</p>
                <button
                  onClick={() => onSpeak(script)}
                  className="press mt-1 w-full text-left text-[18px] font-semibold leading-snug"
                  aria-label={L("दफ़्तर वाली बात सुनिए", "Play what to say at the office", "ଅଫିସରେ କହିବା କଥା ଶୁଣନ୍ତୁ")}
                >
                  “{script}” <span aria-hidden className="opacity-70">🔊</span>
                </button>
                <p className="mt-1 text-xs text-white/60">{L("दफ़्तर में यह बटन दबाकर सुना भी सकते हैं।", "You can also play this to the officer.", "ଅଫିସରେ ଏହି ବଟନ ଦବାଇ ଶୁଣାଇପାରିବେ।")}</p>
              </section>
            )}
            {steps.length > 0 && (
              <section className="rise-in" style={{ animationDelay: "460ms" }} aria-label={L("आपके अगले कदम", "Your next steps", "ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ")}>
                <p className="mb-2 text-[20px] font-bold text-ink">{L("आपके अगले कदम", "Your next steps", "ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ")}</p>
                <ol className="space-y-2">
                  {steps.map((st, i) => (
                    <li key={i}>
                      <button onClick={() => onSpeak(st.text)} className="press flex w-full items-start gap-3 rounded-[20px] bg-white p-3 text-left shadow-sm">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-saffron to-coral text-[15px] font-bold text-white">{i + 1}</span>
                        <span className="flex-1 text-[16px] leading-snug text-ink">
                          {st.icon} {st.text}
                        </span>
                        <span aria-hidden className="text-lg opacity-70">
                          🔊
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </>
        );
      })()}

      {summary.documents.length > 0 && (
        <section className="rise-in" style={{ animationDelay: "500ms" }}>
          <div className="mb-2 flex items-end justify-between">
            <p className="text-[20px] font-bold text-ink">{L("ज़रूरी कागज़ (तैयार रखें)", "Papers to keep ready", "ଜରୁରୀ କାଗଜ (ପ୍ରସ୍ତୁତ ରଖନ୍ତୁ)")}</p>
            <p className="text-sm font-bold text-leaf">
              {ready}/{summary.documents.length}
            </p>
          </div>
          <p className="no-print mb-3 text-sm text-ink-soft">
            {L("जो पास है उसे दबाएँ ✓ · दोबारा दबाएँ अगर नहीं है ✕ · 👁 दबाकर देखें कागज़ कैसा दिखता है", "Tap if you have it ✓ · again if not ✕ · 👁 to see what it looks like", "ଯାହା ଅଛି ଦବାନ୍ତୁ ✓ · ନ ଥିଲେ ପୁଣି ✕ · 👁 ଦବାଇ ଦେଖନ୍ତୁ କାଗଜ କିପରି")}
          </p>
          <ul className="grid grid-cols-3 gap-2.5">
            {summary.documents.map(({ id, info }) => {
              const state = docState[id];
              return (
                <li key={id} className="relative">
                  <button
                    onClick={() => {
                      onToggleDoc(id);
                      onSpeak(`${tr(info, lang)}. ${loc(info, "where", lang)}`);
                    }}
                    className={`press relative flex h-full w-full flex-col items-center gap-1 rounded-[20px] bg-white p-2.5 pt-3 text-center shadow-[0_6px_16px_-10px_rgba(122,90,69,0.5)] ${
                      state === false ? "ring-2 ring-coral" : state === true ? "ring-2 ring-leaf" : ""
                    }`}
                  >
                    <DocPicture id={id} lang={lang} band={id === "udid" ? udidBand : undefined} className="h-14 w-full" />
                    <span className="text-[13px] font-semibold leading-tight text-ink">{tr(info, lang)}</span>
                    {state !== undefined && (
                      <span className={`pop-in absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full text-xs font-bold text-white ${state ? "bg-leaf" : "bg-coral"}`}>
                        {state ? "✓" : "✕"}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setViewDoc(id)}
                    className="press no-print absolute -left-1.5 -top-1.5 grid h-8 w-8 place-items-center rounded-full bg-ink text-sm text-white shadow-md"
                    aria-label={L(`${tr(info, lang)} — कैसा दिखता है`, `What ${tr(info, lang)} looks like`, `${tr(info, lang)} — କିପରି ଦେଖାଯାଏ`)}
                  >
                    👁
                  </button>
                </li>
              );
            })}
          </ul>
          {missingDocs.length > 0 && (
            <div className="pop-in mt-3 rounded-[20px] bg-tile-peach p-3">
              <p className="font-bold text-ink">{L("जो नहीं है, यहाँ से बनेगा:", "Where to get what's missing:", "ଯାହା ନାହିଁ, ଏଠାରୁ ମିଳିବ:")}</p>
              <ul className="mt-1 space-y-1 text-[15px]">
                {missingDocs.map(({ id, info }) => (
                  <li key={id}>
                    {info.icon} {tr(info, lang)} → <b>{loc(info, "where", lang)}</b>
                  </li>
                ))}
              </ul>
              {missingOffices.length > 0 && (
            <button onClick={() => onNearby(missingOffices)} className="press no-print mt-2 rounded-full bg-leaf px-4 py-2.5 text-[16px] font-bold text-white shadow-sm">
              📍 {L("सबसे नज़दीकी जगह दिखाइए", "Find the nearest one", "ସବୁଠାରୁ ପାଖ ସ୍ଥାନ ଦେଖାନ୍ତୁ")}
            </button>
              )}
            </div>
          )}
        </section>
      )}

      {onOtherSector && sector && (
        <button
          onClick={() => onOtherSector(sector === "disability" ? "agriculture" : "disability")}
          className="press no-print flex w-full items-center gap-3 rounded-[22px] border-2 border-dashed border-saffron/60 bg-white/70 p-3 text-left shadow-sm"
        >
          <span className="text-3xl" aria-hidden>
            {sector === "disability" ? "🌾" : "♿"}
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[17px] font-bold text-ink">
              {sector === "disability"
                ? L("घर में कोई किसान है?", "Is there a farmer in the family?", "ପରିବାରରେ କେହି ଚାଷୀ ଅଛନ୍ତି କି?")
                : L("घर में कोई दिव्यांग है?", "Is anyone in the family disabled?", "ପରିବାରରେ କେହି ଦିବ୍ୟାଙ୍ଗ ଅଛନ୍ତି କି?")}
            </span>
            <span className="block text-[13px] text-ink-soft">
              {sector === "disability"
                ? L("किसान योजनाएँ भी देखें — राज्य और आय की जानकारी साथ रहेगी", "Check farmer schemes too — state and income stay filled in", "କୃଷକ ଯୋଜନା ମଧ୍ୟ ଦେଖନ୍ତୁ — ରାଜ୍ୟ ଓ ଆୟ ତଥ୍ୟ ରହିବ")
                : L("उनकी मदद भी देखें — राज्य और आय की जानकारी साथ रहेगी", "Check their support too — state and income stay filled in", "ତାଙ୍କ ସାହାଯ୍ୟ ମଧ୍ୟ ଦେଖନ୍ତୁ — ରାଜ୍ୟ ଓ ଆୟ ତଥ୍ୟ ରହିବ")}
            </span>
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-saffron text-white" aria-hidden>
            ›
          </span>
        </button>
      )}

      {viewDoc && (() => {
        const d = summary.documents.find((x) => x.id === viewDoc);
        return d ? (
          <DocSheet
            id={d.id}
            info={d.info}
            lang={lang}
            band={d.id === "udid" ? udidBand : undefined}
            have={docState[d.id]}
            onHave={(v) => onSetDoc(d.id, v)}
            onSpeak={onSpeak}
            onClose={() => setViewDoc(null)}
          />
        ) : null;
      })()}

      <p className="text-center text-xs text-ink-soft">
        {L("यह सरकारी मंज़ूरी नहीं है — सिर्फ़ जानकारी। अंतिम फ़ैसला सरकारी ऑफ़िस करेगा।", "This is guidance, not government approval. The office makes the final decision.", "ଏହା ସରକାରୀ ମଞ୍ଜୁରୀ ନୁହେଁ — କେବଳ ତଥ୍ୟ। ଶେଷ ନିଷ୍ପତ୍ତି ସରକାରୀ ଅଫିସ ନେବ।")}
      </p>

      {/* Sticky actions */}
      <div className="no-print fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-md flex-col gap-2 bg-gradient-to-t from-cream via-cream/95 to-transparent px-4 pb-4 pt-8 md:max-w-2xl lg:static lg:mx-0 lg:max-w-none lg:bg-none lg:px-0 lg:pt-2">
        <button
          onClick={() => onSpeak(summary.spoken)}
          className="press flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-saffron to-coral py-4 text-white shadow-[0_14px_30px_-12px_rgba(255,90,60,0.8)]"
        >
          <span className={`text-3xl ${speaking ? "animate-pulse" : ""}`} aria-hidden>
            🔊
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[24px] font-bold">{L("सुनिए", "Listen", "ଶୁଣନ୍ତୁ")}</span>
            <span className="block text-sm opacity-90">{L("(फिर से सुनें)", "(hear it again)", "(ପୁଣି ଶୁଣନ୍ତୁ)")}</span>
          </span>
        </button>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="press flex-1 rounded-full bg-white py-3 text-[17px] font-bold text-ink shadow-sm">
            🖨 {L("सेव / प्रिंट", "Save / print", "ସେଭ୍ / ପ୍ରିଣ୍ଟ")}
          </button>
          <button onClick={onRestart} className="press flex-1 rounded-full bg-white py-3 text-[17px] font-bold text-ink shadow-sm">
            ↺ {L("नया सवाल", "New question", "ନୂଆ ପ୍ରଶ୍ନ")}
          </button>
        </div>
      </div>
    </section>
  );
}
