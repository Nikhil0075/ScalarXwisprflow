"use client";

import { useEffect, useRef, useState } from "react";
import { pick } from "@/lib/core/i18n";
import { distanceWords, inIndia, kmBetween, mapsRoute, mapsSearch, OFFICES, OWN_AREA, type NearPlace, type NearResult, type OfficeKind } from "@/lib/core/nearby";
import type { Lang } from "@/lib/core/types";
import { cue } from "@/lib/feedback";
import { fetchNearby, phoneLocation } from "@/lib/ui/nearby";

interface Props {
  lang: Lang;
  kinds: OfficeKind[];
  kind: OfficeKind;
  onKind: (k: OfficeKind) => void;
  place: NearPlace | null;
  /** null = choose another place. */
  onPlace: (p: NearPlace | null) => void;
  /** A typed district or town. */
  onPlaceText: (text: string) => void;
  /** Something to tell them, e.g. "I don't know that place". */
  note: string | null;
  /** Looking up the place they named. */
  finding: boolean;
  listening: boolean;
  /** Words as they are heard. */
  heard?: string;
  /** Absent when there is no mic. */
  onMic?: () => void;
  onSay: (text: string) => void;
  onClose: () => void;
}

/** "Where do I go?": the nearest offices of the kind the card names, from the phone's location or a named district. */
export default function NearbySheet({ lang, kinds, kind, onKind, place, onPlace, onPlaceText, note, finding, listening, heard, onMic, onSay, onClose }: Props) {
  const L = pick(lang);
  const office = OFFICES[kind];
  const name = office.name[lang];
  const [typed, setTyped] = useState("");
  const [locating, setLocating] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [found, setFound] = useState<{ key: string; places: NearResult[] | null; instead?: boolean } | null>(null);
  const [again, setAgain] = useState(0);
  const key = place ? `${kind}:${place.lat}:${place.lng}:${again}` : "";
  const onSayRef = useRef(onSay);
  onSayRef.current = onSay;
  const open = useRef(true);

  useEffect(() => {
    open.current = true;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      open.current = false;
      window.removeEventListener("keydown", esc);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const insteadNote = L(
    "ज़िला अस्पताल पास के नक्शे पर नहीं मिला। ये सरकारी अस्पताल हैं। जाने से पहले पूछ लीजिए कि आपका काम यहाँ होता है या नहीं।",
    "No district hospital on the map near you. These are government hospitals. Ask first whether they can do your work.",
    "ପାଖ ମାନଚିତ୍ରରେ ଜିଲ୍ଲା ହସ୍ପିଟାଲ ମିଳିଲା ନାହିଁ। ଏଗୁଡ଼ିକ ସରକାରୀ ହସ୍ପିଟାଲ। ଯିବା ପୂର୍ବରୁ ପଚାରନ୍ତୁ ଆପଣଙ୍କ କାମ ଏଠାରେ ହୁଏ କି ନାହିଁ।",
  );
  const line = (p: NearResult, at: NearPlace) => `${p.name}, ${distanceWords(kmBetween(at, p), lang)}`;

  useEffect(() => {
    if (!place) return;
    let live = true;
    void fetchNearby(kind, place).then((res) => {
      if (!live) return;
      // Sorted again here: the phone knows the exact spot, the server only a rounded one.
      const sorted = res?.places.slice().sort((a, b) => kmBetween(place, a) - kmBetween(place, b)) ?? null;
      setFound({ key, places: sorted, instead: res?.instead });
      const top = sorted?.[0];
      onSayRef.current(
        top && res?.instead
          ? `${insteadNote} ${L("सबसे पास", "Nearest", "ସବୁଠାରୁ ପାଖ")}: ${line(top, place)}.`
          : top
          ? L(`नक्शे पर सबसे नज़दीक: ${line(top, place)} दूर। जाने से पहले पूछ लीजिए कि खुला है।`, `Nearest on the map: ${line(top, place)} away. Check that it is open before you go.`, `ମାନଚିତ୍ରରେ ସବୁଠାରୁ ପାଖ: ${line(top, place)} ଦୂର। ଯିବା ପୂର୍ବରୁ ଖୋଲା ଅଛି କି ପଚାରି ନିଅନ୍ତୁ।`)
          : L(`${name} इस नक्शे पर नहीं मिला। गूगल मैप्स वाला बटन दबाकर देखिए।`, `I couldn't find it on this map: ${name}. Tap the Google Maps button to look there.`, `${name} ଏହି ମାନଚିତ୍ରରେ ମିଳିଲା ନାହିଁ। ଗୁଗଲ ମ୍ୟାପ୍ସ ବଟନ ଦବାଇ ଦେଖନ୍ତୁ।`),
      );
    });
    return () => {
      live = false;
    };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  async function locate() {
    cue("tap");
    setProblem(null);
    setLocating(true);
    const p = await phoneLocation();
    if (!open.current) return;
    setLocating(false);
    if (typeof p !== "string" && inIndia(p)) return onPlace(p);
    const text =
      p === "denied"
        ? L("लोकेशन की अनुमति नहीं मिली। अपने ज़िले या शहर का नाम बताइए।", "Location is not allowed. Tell me your district or town instead.", "ଲୋକେସନ ଅନୁମତି ମିଳିଲା ନାହିଁ। ଆପଣଙ୍କ ଜିଲ୍ଲା କିମ୍ବା ସହରର ନାମ କୁହନ୍ତୁ।")
        : L("लोकेशन नहीं मिली। अपने ज़िले या शहर का नाम बताइए।", "I couldn't get your location. Tell me your district or town instead.", "ଲୋକେସନ ମିଳିଲା ନାହିଁ। ଆପଣଙ୍କ ଜିଲ୍ଲା କିମ୍ବା ସହରର ନାମ କୁହନ୍ତୁ।");
    setProblem(text);
    onSay(text);
  }

  const ready = found?.key === key ? found : null;
  const places = ready?.places;
  const tell = note ?? problem;

  return (
    <div className="no-print fixed inset-0 z-40 flex items-end justify-center bg-ink/50 backdrop-blur-sm" role="dialog" aria-modal aria-label={L("नज़दीकी दफ़्तर", "Nearby offices", "ନିକଟସ୍ଥ ଅଫିସ")} onClick={onClose}>
      <div className="rise-in relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[34px] bg-cream px-5 pb-8 pt-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="press absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-lg shadow-sm" aria-label={L("बंद करें", "Close", "ବନ୍ଦ କରନ୍ତୁ")}>
          ✕
        </button>
        <p className="pr-12 text-sm font-semibold text-ink-soft">{L("आपके नज़दीक", "Near you", "ଆପଣଙ୍କ ପାଖରେ")}</p>
        <h2 className="pr-12 text-[22px] font-extrabold leading-tight text-ink">
          {office.icon} {name}
        </h2>

        {kinds.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={L("कौन सा दफ़्तर", "Which office", "କେଉଁ ଅଫିସ")}>
            {kinds.map((k) => (
              <button
                key={k}
                role="radio"
                aria-checked={k === kind}
                onClick={() => {
                  cue("tap");
                  onKind(k);
                }}
                className={`press rounded-full px-3.5 py-2 text-[15px] font-bold shadow-sm ${k === kind ? "bg-ink text-white" : "bg-white text-ink"}`}
              >
                {OFFICES[k].icon} {OFFICES[k].name[lang]}
              </button>
            ))}
          </div>
        )}

        {tell && (
          <p className="mt-3 rounded-2xl bg-coral/10 px-4 py-2 text-[16px] font-semibold text-coral" role="status">
            {tell}
          </p>
        )}

        {!place ? (
          <div className="mt-4 flex flex-col gap-3">
            <button onClick={locate} disabled={locating} className="press rounded-[24px] bg-gradient-to-r from-saffron to-coral px-4 py-4 text-[19px] font-bold text-white shadow-lg">
              📍 {locating ? L("लोकेशन देख रही हूँ…", "Finding your location…", "ଲୋକେସନ ଦେଖୁଛି…") : L("मेरी लोकेशन से ढूँढिए", "Use my location", "ମୋ ଲୋକେସନରୁ ଖୋଜନ୍ତୁ")}
            </button>
            <p className="text-center text-[15px] font-semibold text-ink-soft">{L("या अपने ज़िले या शहर का नाम बताइए", "or tell me your district or town", "କିମ୍ବା ଆପଣଙ୍କ ଜିଲ୍ଲା ବା ସହରର ନାମ କୁହନ୍ତୁ")}</p>
            {onMic && (
              <button onClick={onMic} className={`press rounded-[24px] px-4 py-3.5 text-[18px] font-bold shadow-md ${listening ? "bg-coral text-white" : "bg-white text-ink"}`}>
                {listening ? `● ${heard || L("सुन रही हूँ…", "Listening…", "ଶୁଣୁଛି…")}` : finding ? L("देख रही हूँ…", "Checking…", "ଦେଖୁଛି…") : `🎤 ${L("बोलकर बताइए", "Say it", "କହି ଜଣାନ୍ତୁ")}`}
              </button>
            )}
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!typed.trim()) return;
                setProblem(null);
                onPlaceText(typed.trim());
              }}
            >
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                maxLength={60}
                className="min-w-0 flex-1 rounded-2xl border-2 border-cream-2 bg-white px-4 py-3 text-[17px] outline-none focus:border-saffron"
                placeholder={L("ज़िला या शहर", "District or town", "ଜିଲ୍ଲା କିମ୍ବା ସହର")}
                aria-label={L("ज़िला या शहर लिखिए", "Type your district or town", "ଜିଲ୍ଲା କିମ୍ବା ସହର ଲେଖନ୍ତୁ")}
              />
              <button className="press rounded-2xl bg-ink px-4 text-[16px] font-bold text-white">{L("ढूँढें", "Find", "ଖୋଜନ୍ତୁ")}</button>
            </form>
            <p className="text-[12px] leading-snug text-ink-soft">
              🔒{" "}
              {L(
                "लोकेशन सेव नहीं होती और किसी दूसरी कंपनी को नहीं जाती। हमारे सर्वर को भी सिर्फ़ मोटा इलाक़ा (लगभग 1 किमी) जाता है।",
                "Your location is not saved and not given to any other company. Even our own server only gets a rough area (about 1 km).",
                "ଲୋକେସନ ସେଭ୍ ହୁଏ ନାହିଁ ଏବଂ ଅନ୍ୟ କୌଣସି କମ୍ପାନୀକୁ ଯାଏ ନାହିଁ। ଆମ ସର୍ଭରକୁ ମଧ୍ୟ କେବଳ ମୋଟାମୋଟି ଅଞ୍ଚଳ (ପ୍ରାୟ 1 କିମି) ଯାଏ।",
              )}
            </p>
          </div>
        ) : (
          <div className="mt-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 text-[15px] font-semibold text-ink-soft">
              <span>📍 {place.name ? place.name[lang] : L("आपकी लोकेशन", "Your location", "ଆପଣଙ୍କ ଲୋକେସନ")}</span>
              <button
                onClick={() => {
                  cue("tap");
                  setProblem(null);
                  onPlace(null);
                }}
                className="press rounded-full bg-white px-3 py-1.5 font-bold text-ink shadow-sm"
              >
                {L("जगह बदलें", "Change place", "ସ୍ଥାନ ବଦଳାନ୍ତୁ")}
              </button>
            </div>

            {!ready && <p className="py-6 text-center text-[17px] font-semibold text-ink-soft" role="status">{L("ढूँढ रही हूँ…", "Looking…", "ଖୋଜୁଛି…")}</p>}

            {places && places.length > 0 && OWN_AREA.includes(kind) && (
              <p className="rounded-2xl bg-tile-yellow px-4 py-2 text-[15px] font-semibold text-ink">
                {L("ध्यान दें: काम आपके अपने इलाक़े के दफ़्तर में होगा।", "Note: your own area's office is the one that can help you.", "ଧ୍ୟାନ ଦିଅନ୍ତୁ: କାମ ଆପଣଙ୍କ ନିଜ ଅଞ୍ଚଳର ଅଫିସରେ ହେବ।")}
              </p>
            )}

            {places && places.length > 0 && ready?.instead && <p className="rounded-2xl bg-tile-yellow px-4 py-2 text-[15px] font-semibold text-ink">{insteadNote}</p>}

            {places && places.length > 0 && (
              <ol className="flex flex-col gap-2.5">
                {places.map((p, i) => (
                  <li key={`${p.lat},${p.lng},${p.name}`} className={`rounded-[22px] bg-white p-3.5 shadow-sm ${i === 0 ? "ring-2 ring-leaf" : ""}`}>
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[18px] font-bold leading-tight text-ink [overflow-wrap:anywhere]">{p.name}</p>
                        <p className="text-[15px] font-semibold text-leaf">
                          {distanceWords(kmBetween(place, p), lang)}
                          {place.name ? ` · ${L(`${place.name.hi} से`, `from ${place.name.en}`, `${place.name.or}ରୁ`)}` : ""}
                        </p>
                        {p.address && <p className="text-[14px] text-ink-soft">{p.address}</p>}
                      </div>
                      <button onClick={() => onSay(line(p, place))} className="press grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-2 text-lg" aria-label={L(`${p.name} सुनिए`, `Listen: ${p.name}`, `${p.name} ଶୁଣନ୍ତୁ`)}>
                        🔊
                      </button>
                    </div>
                    <a href={mapsRoute(p)} target="_blank" rel="noreferrer" className="press mt-2 block rounded-full bg-leaf px-4 py-2.5 text-center text-[16px] font-bold text-white">
                      🧭 {L("रास्ता देखिए", "Show the way", "ବାଟ ଦେଖନ୍ତୁ")}
                    </a>
                  </li>
                ))}
              </ol>
            )}

            {ready && !places?.length && (
              <div className="rounded-[22px] bg-tile-yellow p-4 text-[17px] font-semibold text-ink">
                {places
                  ? L(`${name} इस नक्शे पर नहीं मिला। इसका मतलब यह नहीं कि पास में है ही नहीं, नक्शा अधूरा है। नीचे गूगल मैप्स पर देखिए।`, `Not found on this map: ${name}. That doesn't mean there is none nearby: the map is incomplete. Look on Google Maps below.`, `${name} ଏହି ମାନଚିତ୍ରରେ ମିଳିଲା ନାହିଁ। ଏହାର ଅର୍ଥ ନୁହେଁ ଯେ ପାଖରେ ନାହିଁ, ମାନଚିତ୍ର ଅସମ୍ପୂର୍ଣ୍ଣ। ତଳେ ଗୁଗଲ ମ୍ୟାପ୍ସରେ ଦେଖନ୍ତୁ।`)
                  : L("नक्शा अभी नहीं खुला। दोबारा कोशिश कीजिए, या नीचे गूगल मैप्स पर देखिए।", "The map did not answer. Try again, or look on Google Maps below.", "ମାନଚିତ୍ର ଏବେ ଖୋଲିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ, କିମ୍ବା ତଳେ ଗୁଗଲ ମ୍ୟାପ୍ସରେ ଦେଖନ୍ତୁ।")}
                {!places && (
                  <button onClick={() => setAgain((n) => n + 1)} className="press mt-2 block rounded-full bg-white px-4 py-2 text-[15px] font-bold shadow-sm">
                    ↻ {L("दोबारा", "Try again", "ପୁଣି ଥରେ")}
                  </button>
                )}
              </div>
            )}

            {ready && (
              <a href={mapsSearch(kind, place)} target="_blank" rel="noreferrer" className={`press rounded-full px-4 py-3 text-center text-[16px] font-bold shadow-sm ${places?.length ? "bg-white text-ink" : "bg-leaf text-white"}`}>
                🗺 {L("गूगल मैप्स पर और देखिए", "See more on Google Maps", "ଗୁଗଲ ମ୍ୟାପ୍ସରେ ଅଧିକ ଦେଖନ୍ତୁ")}
              </a>
            )}
            <p className="text-[12px] leading-snug text-ink-soft">
              {L("दूरी सीधी रेखा में है, सड़क से ज़्यादा होगी। यह सरकारी सूची नहीं है: जाने से पहले पक्का कर लीजिए।", "Distances are in a straight line; by road it is further. This is not an official list: check before you go.", "ଦୂରତା ସିଧା ରେଖାରେ, ରାସ୍ତାରେ ଅଧିକ ହେବ। ଏହା ସରକାରୀ ତାଲିକା ନୁହେଁ: ଯିବା ପୂର୍ବରୁ ନିଶ୍ଚିତ କରନ୍ତୁ।")}{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline">
                © OpenStreetMap contributors
              </a>
            </p>
          </div>
        )}

        {(kind === "hospital" || kind === "district_hospital") && (
          <p className="mt-3 flex items-center gap-2 text-[15px] font-semibold text-ink">
            {L("अभी कोई गंभीर हालत में है?", "Is it an emergency?", "ଏବେ କେହି ଗୁରୁତର ଅବସ୍ଥାରେ ଅଛନ୍ତି?")}
            {["108", "112"].map((n) => (
              <a key={n} href={`tel:${n}`} className="press rounded-full bg-ink px-3.5 py-1.5 font-bold text-white">
                📞 {n}
              </a>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
