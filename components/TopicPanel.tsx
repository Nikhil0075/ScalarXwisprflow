"use client";

import { pick } from "@/lib/core/i18n";
import { openSectorName, REGIONS } from "@/lib/core/open";
import type { Lang } from "@/lib/core/types";
import { cardTiles } from "@/lib/ui/doc-match";
import { cardFor, cardsFor, type OpenCard, type OpenCatalog } from "@/lib/ui/open-catalog";
import { officesForCard, type OfficeKind } from "@/lib/core/nearby";
import DocTiles from "./DocTiles";

const TILE_BG = ["bg-tile-yellow", "bg-tile-peach", "bg-tile-green", "bg-tile-lilac"];

const t3 = (v: { en: string; hi: string; or: string } | null | undefined, lang: Lang) => (v ? v[lang] || v.en : "");

/** The person's state: picks which state schemes are shown and which passages answers come from. */
function RegionPicker({ lang, region, onRegion }: { lang: Lang; region: string; onRegion: (r: string) => void }) {
  const L = pick(lang);
  return (
    <div className="mb-3">
      <p className="mb-1.5 text-sm font-semibold text-ink-soft">📍 {L("आपका राज्य", "Your state", "ଆପଣଙ୍କ ରାଜ୍ୟ")}</p>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="radiogroup" aria-label={L("आपका राज्य", "Your state", "ଆପଣଙ୍କ ରାଜ୍ୟ")}>
        {REGIONS.map((r) => (
          <button
            key={r.id}
            role="radio"
            aria-checked={region === r.id}
            onClick={() => onRegion(r.id)}
            className={`press shrink-0 rounded-full px-3.5 py-1.5 text-[15px] font-bold shadow-sm ${region === r.id ? "bg-ink text-white" : "bg-white text-ink"}`}
          >
            {L(r.hi, r.en, r.or)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Scheme pictures of one sector (central + the person's state). */
export function SchemeTiles({ lang, cards, onPick }: { lang: Lang; cards: OpenCard[]; onPick: (id: string) => void }) {
  const L = pick(lang);
  if (!cards.length) return <p className="py-6 text-center text-[17px] font-semibold text-ink-soft">{L("जानकारी आ रही है…", "Loading…", "ତଥ୍ୟ ଆସୁଛି…")}</p>;
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {cards.slice(0, 12).map((c, i) => (
        <button
          key={c.id}
          onClick={() => onPick(c.id)}
          className={`press rise-in relative flex flex-col items-start overflow-hidden rounded-[26px] ${TILE_BG[i % 4]} p-3 text-left shadow-[0_10px_24px_-14px_rgba(122,90,69,0.5)]`}
          style={{ animationDelay: `${80 + i * 50}ms` }}
        >
          {c.img ? <img src={c.img} alt="" loading="lazy" className="mx-auto h-20 w-20 rounded-2xl object-contain" /> : <span className="mx-auto grid h-20 w-20 place-items-center text-5xl">📄</span>}
          <span className="mt-1 text-[16px] font-bold leading-tight text-ink">{t3(c.name, lang)}</span>
          {c.state !== "IN" && <span className="mt-0.5 rounded-full bg-white/70 px-2 py-0.5 text-[11px] font-bold text-ink-soft">{L("राज्य योजना", "State scheme", "ରାଜ୍ୟ ଯୋଜନା")}</span>}
        </button>
      ))}
    </div>
  );
}

/** One scheme's official card: only fields that have official evidence are shown. */
function SchemeCard({ lang, card, onSpeak, onSay, onBack, onNearby }: { lang: Lang; card: OpenCard; onSpeak: () => void; onSay: (text: string) => void; onBack: () => void; onNearby: (kinds: OfficeKind[]) => void }) {
  const L = pick(lang);
  const offices = officesForCard(card.where?.en);
  const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
  return (
    <article className="rise-in overflow-hidden rounded-[28px] bg-white shadow-[0_12px_30px_-14px_rgba(122,90,69,0.55)]">
      <div className="flex items-center gap-3 bg-tile-yellow px-4 py-3">
        {card.img && <img src={card.img} alt="" className="h-16 w-16 shrink-0 rounded-2xl object-contain" />}
        <div className="min-w-0 flex-1">
          <h2 className="text-[21px] font-extrabold leading-tight text-ink">{t3(card.name, lang)}</h2>
          {card.state !== "IN" && <p className="text-[13px] font-semibold text-ink-soft">{L("राज्य सरकार की योजना", "State government scheme", "ରାଜ୍ୟ ସରକାରଙ୍କ ଯୋଜନା")}</p>}
        </div>
        <button onClick={onSpeak} className="press grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-xl shadow-sm" aria-label={L("सुनिए", "Listen", "ଶୁଣନ୍ତୁ")}>
          🔊
        </button>
      </div>
      <div className="flex flex-col gap-3 px-4 py-3 text-[17px] leading-snug text-ink">
        {card.benefit && (
          <section>
            <h3 className="text-sm font-bold text-ink-soft">🎁 {L("क्या मिलता है", "What you get", "କଣ ମିଳେ")}</h3>
            <p className="font-semibold">{t3(card.benefit, lang)}</p>
          </section>
        )}
        {card.who_en.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-ink-soft">👥 {L("किसे मिलता है (सरकारी नियम, अंग्रेज़ी में)", "Who can get it (official rule)", "କିଏ ପାଇପାରିବେ (ସରକାରୀ ନିୟମ, ଇଂରାଜୀରେ)")}</h3>
            <ul className="list-disc pl-5 text-[16px]" lang="en">
              {card.who_en.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </section>
        )}
        {card.docs.length === 0 && (
          <section>
            <h3 className="text-sm font-bold text-ink-soft">📎 {L("कागज़", "Papers", "କାଗଜ")}</h3>
            <p className="font-semibold">
              {L("कौन से कागज़ लगेंगे, यह दफ़्तर में पूछ लीजिए।", "Ask the office which papers to bring.", "କେଉଁ କାଗଜ ଦରକାର, ଅଫିସରେ ପଚାରି ନିଅନ୍ତୁ।")}
            </p>
          </section>
        )}
        {card.docs.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-ink-soft">📎 {L("ये कागज़ साथ ले जाएँ", "Papers to take", "ଏହି କାଗଜ ନେଇଯାଆନ୍ତୁ")}</h3>
            <DocTiles tiles={cardTiles(card.docs)} lang={lang} onSpeak={onSay} />
          </section>
        )}
        <section>
          <h3 className="text-sm font-bold text-ink-soft">📍 {L("कहाँ जाएँ", "Where to go", "କେଉଁଠି ଯିବେ")}</h3>
          <p className="font-semibold">
            {card.where
              ? t3(card.where, lang)
              : L("अपने ब्लॉक ऑफिस या नज़दीकी जन सेवा केंद्र (CSC) पर पूछिए।", "Ask at your block office or the nearest Common Service Centre (CSC).", "ଆପଣଙ୍କ ବ୍ଲକ ଅଫିସ କିମ୍ବା ନିକଟସ୍ଥ ସାଧାରଣ ସେବା କେନ୍ଦ୍ର (CSC)ରେ ପଚାରନ୍ତୁ।")}
          </p>
          {offices.length > 0 && (
            <button onClick={() => onNearby(offices)} className="press no-print mt-2 rounded-full bg-leaf px-4 py-2.5 text-[16px] font-bold text-white shadow-sm">
              📍 {L("सबसे नज़दीकी जगह दिखाइए", "Find the nearest one", "ସବୁଠାରୁ ପାଖ ସ୍ଥାନ ଦେଖାନ୍ତୁ")}
            </button>
          )}
        </section>
        <div className="flex flex-wrap gap-2">
          {card.helpline && (
            <a href={`tel:${card.helpline.number.replace(/[^\d+]/g, "")}`} className="press rounded-full bg-leaf px-3.5 py-2 text-[15px] font-bold text-white shadow-sm">
              📞 {card.helpline.number}
            </a>
          )}
          {card.portal && (
            <a href={card.portal} target="_blank" rel="noreferrer" className="press rounded-full bg-cream-2 px-3.5 py-2 text-[15px] font-bold text-ink shadow-sm">
              🌐 {host(card.portal)}
            </a>
          )}
        </div>
        <p className="text-[12px] text-ink-soft">
          📄{" "}
          <a href={card.source_url} target="_blank" rel="noreferrer" className="underline">
            {L("सरकारी स्रोत", "Official source", "ସରକାରୀ ଉତ୍ସ")} · {host(card.source_url)}
          </a>
          {card.last_verified && ` · ${L("जाँचा", "checked", "ଯାଞ୍ଚ")} ${card.last_verified}`}
          {card.status === "unverified" && ` · ${L("योजना अभी चल रही है या नहीं, दफ़्तर में पक्का करें", "confirm at the office that it is still running", "ଯୋଜନା ଏବେ ଚାଲୁଛି କି ନାହିଁ ଅଫିସରେ ନିଶ୍ଚିତ କରନ୍ତୁ")}`}
        </p>
      </div>
      <button onClick={onBack} className="press w-full border-t border-cream-2 py-3 text-[16px] font-bold text-ink-soft">
        ‹ {L("दूसरी योजनाएँ देखें", "See other schemes", "ଅନ୍ୟ ଯୋଜନା ଦେଖନ୍ତୁ")}
      </button>
    </article>
  );
}

export default function TopicPanel(props: {
  lang: Lang;
  sector: string;
  scheme?: string;
  region: string;
  catalog: OpenCatalog | null;
  onPick: (scheme: string | undefined) => void;
  onRegion: (region: string) => void;
  onSpeakCard: (card: OpenCard) => void;
  onSay: (text: string) => void;
  /** Open the list of nearby offices of these kinds. */
  onNearby: (kinds: OfficeKind[]) => void;
}) {
  const { lang, sector, scheme, region, catalog } = props;
  const L = pick(lang);
  const cards = cardsFor(catalog, sector, region);
  const card = cardFor(catalog, scheme, region);
  return (
    <section className="no-print" aria-label={openSectorName(sector, lang)}>
      {card ? (
        <SchemeCard lang={lang} card={card} onSpeak={() => props.onSpeakCard(card)} onSay={props.onSay} onBack={() => props.onPick(undefined)} onNearby={props.onNearby} />
      ) : (
        <>
          <RegionPicker lang={lang} region={region} onRegion={props.onRegion} />
          <p className="mb-2 text-sm font-semibold text-ink-soft">{L("योजना चुनिए", "Pick a scheme", "ଯୋଜନା ବାଛନ୍ତୁ")}</p>
          <SchemeTiles lang={lang} cards={cards} onPick={(id) => props.onPick(id)} />
        </>
      )}
    </section>
  );
}
