"use client";

import { useEffect, useRef, useState } from "react";
import { decodeSecureQr, firstName, QrError } from "@/lib/aadhaar/secureQr";
import { decodeImageFile, scanCamera } from "@/lib/aadhaar/scanner";
import { loadUidaiKey, verifySignature, type VerifyStatus } from "@/lib/aadhaar/verify";
import type { ScanFacts } from "@/lib/core/session";
import { pick } from "@/lib/core/i18n";
import type { Lang } from "@/lib/core/types";
import { cue } from "@/lib/feedback";

type Stage =
  | { kind: "consent" }
  | { kind: "camera" }
  | { kind: "checking" }
  | { kind: "whose"; scan: ScanFacts; verify: VerifyStatus; sample: boolean }
  | { kind: "readback"; scan: ScanFacts; whose: Whose; verify: VerifyStatus; sample: boolean }
  | { kind: "error"; msg: [string, string, string] };

type Whose = "beneficiary" | "caregiver";

interface Props {
  lang: Lang;
  /** Show the "sample card" button (demo mode). */
  demo: boolean;
  onSay: (text: string) => void;
  onDone: (result: { scan: ScanFacts; whose: Whose } | null) => void;
}

const ERR: Record<string, [string, string, string]> = {
  old_format: ["यह पुराना QR है — इसे हम नहीं पढ़ते। कोई बात नहीं, बोलकर बताइए।", "This is an old-style QR we don't read. No problem — just tell me by voice.", "ଏହା ପୁରୁଣା QR — ଏହାକୁ ଆମେ ପଢ଼ୁନାହୁଁ। କିଛି ଅସୁବିଧା ନାହିଁ, କହି ଜଣାନ୍ତୁ।"],
  not_aadhaar: ["यह आधार का QR नहीं लगा। फिर कोशिश करें या बोलकर बताइए।", "That doesn't look like an Aadhaar QR. Try again, or just speak.", "ଏହା ଆଧାର QR ଲାଗୁନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ବା କହି ଜଣାନ୍ତୁ।"],
  corrupt: ["QR ठीक से नहीं पढ़ा गया। रोशनी में फिर कोशिश करें।", "Couldn't read the QR properly. Try again in better light.", "QR ଠିକ୍ ପଢ଼ାଗଲା ନାହିଁ। ଆଲୁଅରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"],
  denied: ["कैमरा की इजाज़त नहीं मिली। फोटो चुनें या बोलकर बताइए।", "Camera permission was denied. Pick a photo, or just speak.", "କ୍ୟାମେରା ଅନୁମତି ମିଳିଲା ନାହିଁ। ଫଟୋ ବାଛନ୍ତୁ ବା କହି ଜଣାନ୍ତୁ।"],
  unavailable: ["कैमरा नहीं मिला। फोटो चुनें या बोलकर बताइए।", "No camera found. Pick a photo, or just speak.", "କ୍ୟାମେରା ମିଳିଲା ନାହିଁ। ଫଟୋ ବାଛନ୍ତୁ ବା କହି ଜଣାନ୍ତୁ।"],
  no_qr: ["फोटो में QR नहीं मिला। QR को पास से, साफ़ फोटो लें।", "No QR found in that photo. Take a close, sharp photo of the QR.", "ଫଟୋରେ QR ମିଳିଲା ନାହିଁ। QR ର ପାଖରୁ, ସ୍ପଷ୍ଟ ଫଟୋ ନିଅନ୍ତୁ।"],
};

export default function AadhaarSheet({ lang, demo, onSay, onDone }: Props) {
  const hi = lang === "hi";
  const L = pick(lang);
  const [stage, setStage] = useState<Stage>({ kind: "consent" });
  const video = useRef<HTMLVideoElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController | null>(null);

  const consentLine = L(
    "आधार का QR दिखाइए। हम सिर्फ़ नाम, उम्र और ज़िला लेंगे — कुछ भी सेव नहीं होगा, फ़ोन से बाहर नहीं जाएगा।",
    "Show the Aadhaar QR. I'll take only the name, age and district — nothing is saved or leaves your phone.",
    "ଆଧାର QR ଦେଖାନ୍ତୁ। କେବଳ ନାମ, ବୟସ ଓ ଜିଲ୍ଲା ନେବୁ — କିଛି ସେଭ୍ ହେବ ନାହିଁ, ଫୋନ ବାହାରକୁ ଯିବ ନାହିଁ।",
  );

  useEffect(() => {
    onSay(consentLine);
    loadUidaiKey(); // warm up
    return () => abort.current?.abort();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function fail(code: string) {
    cue("error");
    const msg = ERR[code] ?? ERR.corrupt;
    setStage({ kind: "error", msg });
    onSay(L(msg[0], msg[1], msg[2]));
  }

  async function handleText(text: string, sample = false) {
    setStage({ kind: "checking" });
    try {
      const card = await decodeSecureQr(text);
      const verify = await verifySignature(card.signed, card.signature, await loadUidaiKey());
      const scan: ScanFacts = { firstName: firstName(card.name), age: card.age, state: card.state, district: card.district };
      // card (incl. signed bytes) goes out of scope here — only `scan` is kept.
      cue("success");
      setStage({ kind: "whose", scan, verify, sample });
      onSay(L(`${scan.firstName} जी का कार्ड मिला। यह कार्ड किसका है — जिन्हें मदद चाहिए, या आपका?`, `Found ${scan.firstName}'s card. Whose card is this — the person who needs help, or yours?`, `କାର୍ଡ ମିଳିଲା: ${scan.firstName}। ଏହି କାର୍ଡ କାହାର — ଯାହାଙ୍କୁ ସାହାଯ୍ୟ ଦରକାର, ନା ଆପଣଙ୍କର?`));
    } catch (e) {
      fail(e instanceof QrError ? e.code : "corrupt");
    }
  }

  async function openCamera() {
    cue("tap");
    setStage({ kind: "camera" });
    abort.current?.abort();
    const ac = new AbortController();
    abort.current = ac;
    // wait one frame so <video> is mounted
    await new Promise((r) => requestAnimationFrame(r));
    if (!video.current) return;
    try {
      const text = await scanCamera(video.current, ac.signal);
      cue("heard");
      handleText(text);
    } catch (e) {
      if (ac.signal.aborted) return;
      fail(e instanceof Error ? e.message : "unavailable");
    }
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setStage({ kind: "checking" });
    try {
      const text = await decodeImageFile(f);
      if (!text) return fail("no_qr");
      handleText(text);
    } catch {
      fail("no_qr");
    }
  }

  async function useSample() {
    cue("tap");
    const { sampleQrText } = await import("@/lib/aadhaar/sample");
    handleText(await sampleQrText(), true);
  }

  function pickWhose(scan: ScanFacts, whose: Whose, verify: VerifyStatus, sample: boolean) {
    cue("tap");
    setStage({ kind: "readback", scan, whose, verify, sample });
    onSay(readback(scan, whose) + " " + L("सही है?", "Is that right?", "ଠିକ୍ ତ?"));
  }

  function readback(scan: ScanFacts, whose: Whose) {
    const place = [scan.district, scan.state].filter(Boolean).join(", ");
    const age = whose === "beneficiary" && scan.age !== null ? L(`${scan.age} साल`, `${scan.age} years`, `${scan.age} ବର୍ଷ`) : "";
    return [scan.firstName, age, place].filter(Boolean).join(", ");
  }

  function close(result: { scan: ScanFacts; whose: Whose } | null) {
    abort.current?.abort();
    onDone(result);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm" role="dialog" aria-modal aria-label={L("आधार QR स्कैन", "Aadhaar QR scan", "ଆଧାର QR ସ୍କାନ")}>
      <div className="rise-in relative w-full max-w-md rounded-t-[34px] bg-cream px-5 pb-8 pt-5 shadow-2xl">
        <button onClick={() => close(null)} className="press absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow-sm" aria-label={L("बंद करें", "Close", "ବନ୍ଦ କରନ୍ତୁ")}>
          ✕
        </button>

        {stage.kind === "consent" && (
          <div className="text-center">
            <img src="/illustrations/id-card.svg" alt="" className="float mx-auto h-24 w-24" />
            <h2 className="mt-2 text-[24px] font-extrabold text-ink">{L("आधार QR से जल्दी", "Quick start with Aadhaar QR", "ଆଧାର QR ରେ ଶୀଘ୍ର")}</h2>
            <p className="mx-auto mt-2 max-w-xs text-[18px] font-semibold leading-snug text-ink">{L("सिर्फ़ नाम, उम्र और ज़िला लेंगे।", "Only name, age and district.", "କେବଳ ନାମ, ବୟସ ଓ ଜିଲ୍ଲା ନେବୁ।")}</p>
            <ul className="mx-auto mt-3 flex max-w-xs flex-col gap-1.5 text-left text-[15px] font-semibold text-ink-soft">
              <li>🔒 {L("कुछ भी सेव नहीं होता", "Nothing is saved", "କିଛି ବି ସେଭ୍ ହୁଏ ନାହିଁ")}</li>
              <li>📱 {L("सब कुछ इसी फ़ोन पर पढ़ा जाता है", "Read only on this phone", "ସବୁକିଛି ଏହି ଫୋନରେ ହିଁ ପଢ଼ାଯାଏ")}</li>
              <li>🙅 {L("आधार नंबर, फोटो, पता — कभी नहीं लेते", "Never the Aadhaar number, photo or address", "ଆଧାର ନମ୍ବର, ଫଟୋ, ଠିକଣା — କେବେ ନେଉନାହୁଁ")}</li>
            </ul>
            <div className="mt-5 grid gap-3">
              <button onClick={openCamera} className="press rounded-[24px] bg-gradient-to-r from-saffron to-coral py-4 text-[22px] font-bold text-white shadow-lg">
                📷 {L("कैमरा खोलें", "Open camera", "କ୍ୟାମେରା ଖୋଲନ୍ତୁ")}
              </button>
              <button onClick={() => file.current?.click()} className="press rounded-[24px] bg-white py-3.5 text-[19px] font-bold text-ink shadow-md">
                🖼 {L("फोटो से चुनें", "Choose a photo", "ଫଟୋରୁ ବାଛନ୍ତୁ")}
              </button>
              {demo && (
                <button onClick={useSample} className="press rounded-full border-2 border-dashed border-saffron/60 bg-white/60 py-2.5 text-[15px] font-semibold text-ink-soft">
                  🧪 {L("नमूना कार्ड (नकली, डेमो)", "Sample card (fictional, demo)", "ନମୁନା କାର୍ଡ (ନକଲି, ଡେମୋ)")}
                </button>
              )}
              <button onClick={() => close(null)} className="text-[15px] font-semibold text-ink-soft underline">
                {L("रहने दें — बोलकर बताऊँगा", "Skip — I'll just speak", "ଥାଉ — କହି ଜଣାଇବି")}
              </button>
            </div>
          </div>
        )}

        {stage.kind === "camera" && (
          <div className="text-center">
            <h2 className="text-[21px] font-extrabold text-ink">{L("QR को डिब्बे के अंदर रखिए", "Fit the QR inside the box", "QR କୁ ବାକ୍ସ ଭିତରେ ରଖନ୍ତୁ")}</h2>
            <div className="relative mx-auto mt-3 aspect-square w-full max-w-[320px] overflow-hidden rounded-[28px] bg-ink">
              <video ref={video} className="h-full w-full object-cover" playsInline muted />
              <div className="pointer-events-none absolute inset-6 rounded-2xl border-[3px] border-white/80 shadow-[0_0_0_999px_rgba(59,31,14,0.35)]" />
              <div className="scan-line pointer-events-none absolute inset-x-8 top-8 h-1 rounded-full bg-gradient-to-r from-saffron to-coral shadow-[0_0_16px_rgba(255,154,31,0.9)]" />
            </div>
            <p className="mt-3 text-[16px] font-semibold text-ink-soft">{L("फ़ोन को स्थिर रखें, रोशनी में।", "Hold steady, in good light.", "ଆଲୁଅରେ ଫୋନକୁ ସ୍ଥିର ରଖନ୍ତୁ।")}</p>
            <button onClick={() => file.current?.click()} className="press mt-3 rounded-full bg-white px-5 py-2.5 text-[16px] font-bold text-ink shadow-sm">
              🖼 {L("फोटो से चुनें", "Choose a photo", "ଫଟୋରୁ ବାଛନ୍ତୁ")}
            </button>
          </div>
        )}

        {stage.kind === "checking" && (
          <div className="py-10 text-center">
            <div className="mx-auto flex justify-center gap-2" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-3.5 w-3.5 rounded-full bg-saffron" style={{ animation: `dot-bounce 1s ${i * 0.15}s infinite` }} />
              ))}
            </div>
            <p className="mt-4 text-[20px] font-bold text-ink">{L("कार्ड पढ़ रही हूँ…", "Reading the card…", "କାର୍ଡ ପଢ଼ୁଛି…")}</p>
          </div>
        )}

        {(stage.kind === "whose" || stage.kind === "readback") && (
          <div className="flex justify-center">
            <VerifyBadge verify={stage.verify} sample={stage.sample} L={L} />
          </div>
        )}

        {stage.kind === "whose" && (
          <div className="mt-3 text-center">
            <p className="pop-in text-[44px]" aria-hidden>
              🪪
            </p>
            <h2 className="text-[23px] font-extrabold leading-snug text-ink">{L("यह कार्ड किसका है?", "Whose card is this?", "ଏହି କାର୍ଡ କାହାର?")}</h2>
            <div className="mt-4 grid gap-3">
              <button onClick={() => pickWhose(stage.scan, "beneficiary", stage.verify, stage.sample)} className="press pop-in flex items-center gap-3 rounded-[24px] bg-tile-peach px-4 py-4 text-left shadow-md">
                <span className="text-4xl" aria-hidden>
                  ♿
                </span>
                <span className="text-[19px] font-bold leading-tight text-ink">{L("जिन्हें मदद चाहिए, उनका", "The person who needs help", "ଯାହାଙ୍କୁ ସାହାଯ୍ୟ ଦରକାର, ତାଙ୍କର")}</span>
              </button>
              <button onClick={() => pickWhose(stage.scan, "caregiver", stage.verify, stage.sample)} className="press pop-in flex items-center gap-3 rounded-[24px] bg-tile-lilac px-4 py-4 text-left shadow-md" style={{ animationDelay: "60ms" }}>
                <span className="text-4xl" aria-hidden>
                  🙋
                </span>
                <span className="text-[19px] font-bold leading-tight text-ink">{L("मेरा — मैं मदद कर रहा/रही हूँ", "Mine — I'm helping them", "ମୋର — ମୁଁ ସାହାଯ୍ୟ କରୁଛି")}</span>
              </button>
            </div>
          </div>
        )}

        {stage.kind === "readback" && (
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold text-ink-soft">{L("मैंने यह पढ़ा", "I read this", "ମୁଁ ଏହା ପଢ଼ିଲି")}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <Chip icon="🙏">{stage.scan.firstName}</Chip>
              {stage.whose === "beneficiary" && stage.scan.age !== null && <Chip icon="🎂">{L(`${stage.scan.age} साल`, `${stage.scan.age} years`, `${stage.scan.age} ବର୍ଷ`)}</Chip>}
              {(stage.scan.district || stage.scan.state) && <Chip icon="📍">{[stage.scan.district, stage.scan.state].filter(Boolean).join(", ")}</Chip>}
            </div>
            <h2 className="mt-3 text-[23px] font-extrabold text-ink">{L("सही है?", "Is that right?", "ଠିକ୍ ତ?")}</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  cue("success");
                  close({ scan: stage.scan, whose: stage.whose });
                }}
                className="press pop-in rounded-[24px] bg-leaf py-4 text-[24px] font-bold text-white shadow-lg"
              >
                ✓ {L("हाँ, सही", "Yes", "ହଁ, ଠିକ୍")}
              </button>
              <button
                onClick={() => {
                  cue("tap");
                  close(null);
                }}
                className="press pop-in rounded-[24px] bg-white py-4 text-[24px] font-bold text-ink shadow-lg"
                style={{ animationDelay: "60ms" }}
              >
                ✕ {L("नहीं", "No", "ନାହିଁ")}
              </button>
            </div>
          </div>
        )}

        {stage.kind === "error" && (
          <div className="py-4 text-center">
            <p className="shake text-[44px]" aria-hidden>
              🤔
            </p>
            <p className="mx-auto mt-2 max-w-xs text-[19px] font-semibold leading-snug text-ink" role="status">
              {L(stage.msg[0], stage.msg[1], stage.msg[2])}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button onClick={() => setStage({ kind: "consent" })} className="press rounded-[22px] bg-white py-3.5 text-[18px] font-bold text-ink shadow-md">
                ↺ {L("फिर से", "Try again", "ପୁଣି")}
              </button>
              <button onClick={() => close(null)} className="press rounded-[22px] bg-gradient-to-r from-saffron to-coral py-3.5 text-[18px] font-bold text-white shadow-md">
                🎤 {L("बोलकर बताएँ", "Just speak", "କହି ଜଣାନ୍ତୁ")}
              </button>
            </div>
          </div>
        )}

        <input ref={file} type="file" accept="image/*" capture="environment" className="hidden" onChange={onFile} />
      </div>
    </div>
  );
}

function Chip({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="pop-in inline-flex items-center gap-1.5 rounded-2xl bg-leaf-soft px-3 py-2 text-[18px] font-bold text-ink">
      <span aria-hidden>{icon}</span>
      {children}
    </span>
  );
}

function VerifyBadge({ verify, sample, L }: { verify: VerifyStatus; sample: boolean; L: (hi: string, en: string, or?: string) => string }) {
  if (sample) return <span className="rounded-full bg-marigold/30 px-3 py-1 text-xs font-bold text-ink">🧪 {L("नमूना — नकली कार्ड", "Sample — fictional card", "ନମୁନା — ନକଲି କାର୍ଡ")}</span>;
  if (verify === "valid") return <span className="rounded-full bg-leaf px-3 py-1 text-xs font-bold text-white">✓ {L("UIDAI हस्ताक्षर सही", "UIDAI signature valid", "UIDAI ଦସ୍ତଖତ ଠିକ୍")}</span>;
  if (verify === "invalid") return <span className="rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">⚠ {L("हस्ताक्षर मेल नहीं खाता — ध्यान से जाँचें", "Signature mismatch — check carefully", "ଦସ୍ତଖତ ମେଳ ଖାଉନାହିଁ — ଧ୍ୟାନରେ ଯାଞ୍ଚ କରନ୍ତୁ")}</span>;
  return <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">{L("हस्ताक्षर जाँचा नहीं गया", "Signature not checked", "ଦସ୍ତଖତ ଯାଞ୍ଚ ହୋଇନି")}</span>;
}
