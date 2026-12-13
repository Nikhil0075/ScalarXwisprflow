"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import demoData from "@/data/demo.json";
import { summarize } from "@/lib/core/explain";
import { FIELDS, T, type Choice } from "@/lib/core/fields";
import { LANG_LABEL, LANGS, pick, tr } from "@/lib/core/i18n";
import { sectorOf, type Sector } from "@/lib/core/sectors";
import { udidBand } from "@/lib/ui/doc-visuals";
import { applyInput, applyScan, defaultRegion, newSession, nextStep, promptFor, type Input, type ScanFacts, type Session } from "@/lib/core/session";
import type { Lang, Need } from "@/lib/core/types";
import { askAgent, askSummary, detectAgent, LOCAL_ONLY_NEEDS, looksLikeQuestion, searchLocal, warmAgent, type HistoryItem } from "@/lib/agent/client";
import { detectLang } from "@/lib/core/normalize";
import { udidPapers } from "@/lib/core/udid-papers";
import { fakePaperWarning, toutWarning } from "@/lib/safety/fake-papers";
import { detectUrgent, liveWords, URGENT_HELP, type Urgent } from "@/lib/safety/urgent";
import { hidePrivateNumbers } from "@/lib/safety/private-numbers";
import { asksPapers, detectOpenScheme, isOpenSector, MINOR_SECTORS, OPEN_SECTORS, REGIONS } from "@/lib/core/open";
import { planTurn, type Plan } from "@/lib/core/workflow";
import { cardTiles, tilesInAnswer, type PaperTile } from "@/lib/ui/doc-match";
import { cardFor, cardQuestions, cardsFor, cardSpeech, loadOpenCatalog, useOpenCatalog, type OpenCatalog } from "@/lib/ui/open-catalog";
import TopicPanel, { SchemeTiles } from "./TopicPanel";
import { cue } from "@/lib/feedback";
import { ACKS, ackFor } from "@/lib/conversation/acks";
import { isSimpleAnswer, voiceCommand, type VoiceCommand } from "@/lib/conversation/fast-path";
import { endpointFor } from "@/lib/conversation/endpoint-policy";
import { relationLabel } from "@/lib/core/relation";
import { detectSarvam, finishListening, holdListening, listen, playFiller, speak, SpeechError, speechInputAvailable, releaseMic, stopListening, stopSpeaking, watchForBargeIn } from "@/lib/speech";
import { keytermsFor } from "@/lib/speech/keyterms";
import { factChips, isKeyword, progress } from "@/lib/ui/chips";
import { followUpInvite, followUps } from "@/lib/core/followups";
import { nearbyAsked, officesForCard, officesIn, placeIn, type NearPlace, type OfficeKind } from "@/lib/core/nearby";
import { fetchPlace, loadDistricts } from "@/lib/ui/nearby";
import AadhaarSheet from "./AadhaarSheet";
import NearbySheet from "./NearbySheet";
import Logo from "./Logo";
import DocTiles from "./DocTiles";
import Orb, { type OrbStatus } from "./Orb";
import ResultsPanel from "./ResultsPanel";
import SectorGrid from "./SectorGrid";

const NEED_TILES: { id: Need; sector: Sector; img: string; emoji?: string; bg: string; hi: string; en: string; or: string; sub_hi: string; sub_en: string; sub_or: string; dot: string }[] = [
  { id: "udid", sector: "disability", img: "/illustrations/id-card.svg", bg: "bg-tile-yellow", dot: "bg-marigold", hi: "प्रमाण पत्र", en: "Certificate", or: "ପ୍ରମାଣପତ୍ର", sub_hi: "UDID / दिव्यांग कार्ड", sub_en: "UDID disability card", sub_or: "UDID / ଦିବ୍ୟାଙ୍ଗ କାର୍ଡ" },
  { id: "device", sector: "disability", img: "/illustrations/wheelchair.svg", bg: "bg-tile-peach", dot: "bg-coral", hi: "सहायक उपकरण", en: "Devices", or: "ସହାୟକ ଉପକରଣ", sub_hi: "व्हीलचेयर, मशीन", sub_en: "Wheelchair, hearing aid", sub_or: "ହୁଇଲଚେୟାର, ଶ୍ରବଣ ଯନ୍ତ୍ର" },
  { id: "pension", sector: "disability", img: "/illustrations/purse.svg", bg: "bg-tile-green", dot: "bg-leaf", hi: "पेंशन", en: "Pension", or: "ପେନସନ", sub_hi: "हर महीने मदद", sub_en: "Monthly support", sub_or: "ପ୍ରତି ମାସ ସାହାଯ୍ୟ" },
  { id: "education", sector: "disability", img: "/illustrations/backpack.svg", bg: "bg-tile-lilac", dot: "bg-violet-500", hi: "पढ़ाई", en: "Education", or: "ପାଠପଢ଼ା", sub_hi: "छात्रवृत्ति", sub_en: "Scholarships", sub_or: "ଛାତ୍ରବୃତ୍ତି" },
  // agriculture sector
  { id: "farm_income", sector: "agriculture", img: "/illustrations/farm-income.svg", bg: "bg-tile-yellow", dot: "bg-marigold", hi: "किसान सम्मान निधि", en: "Farmer income support", or: "କୃଷକ ସହାୟତା", sub_hi: "पीएम किसान, सीएम किसान", sub_en: "PM-KISAN, CM-KISAN", sub_or: "ପିଏମ କିଷାନ, ସିଏମ କିଷାନ" },
  { id: "crop_insurance", sector: "agriculture", img: "/illustrations/crop-insurance.svg", bg: "bg-tile-lilac", dot: "bg-violet-500", hi: "फसल बीमा", en: "Crop insurance", or: "ଫସଲ ବୀମା", sub_hi: "फसल खराब होने पर", sub_en: "When crops are lost", sub_or: "ଫସଲ ନଷ୍ଟ ହେଲେ" },
  { id: "farm_credit", sector: "agriculture", img: "/illustrations/farm-credit.svg", bg: "bg-tile-peach", dot: "bg-coral", hi: "किसान क्रेडिट कार्ड", en: "Kisan Credit Card", or: "କିଷାନ କ୍ରେଡିଟ କାର୍ଡ", sub_hi: "खेती के लिए कर्ज़", sub_en: "Farm loan", sub_or: "ଚାଷ ପାଇଁ ଋଣ" },
  { id: "farm_pension", sector: "agriculture", img: "/illustrations/farm-pension.svg", bg: "bg-tile-green", dot: "bg-leaf", hi: "किसान पेंशन", en: "Farmer pension", or: "କୃଷକ ପେନସନ", sub_hi: "60 के बाद ₹3,000/माह", sub_en: "₹3,000/month after 60", sub_or: "60 ପରେ ମାସକୁ ₹3,000" },
];

/** Every sector: the two with a full eligibility check first, then the "ask about a scheme" sectors. */
const SECTOR_TABS: { id: string; img: string; hi: string; en: string; or: string }[] = [
  { id: "disability", img: "/illustrations/thumb/sectors/disability.webp", hi: "दिव्यांग सहायता", en: "Disability support", or: "ଦିବ୍ୟାଙ୍ଗ ସହାୟତା" },
  { id: "agriculture", img: "/illustrations/thumb/sectors/agriculture.webp", hi: "किसान योजना", en: "Farmer schemes", or: "କୃଷକ ଯୋଜନା" },
  ...OPEN_SECTORS.map((s) => ({ id: s.id, img: `/illustrations/thumb/sectors/${s.id}.webp`, hi: s.hi, en: s.en, or: s.or })),
];

/** Scholarship and child-scheme screens never go to the AI model (students under 18). */
function minorTopic(s: Session, cat: OpenCatalog | null): boolean {
  if (s.needs.length || !s.topic) return false;
  return MINOR_SECTORS.includes(s.topic.sector) || !!cat?.schemes.find((x) => x.id === s.topic?.scheme)?.minor;
}

/** A press at least this long is hold-to-talk (release sends); shorter is a tap (tap again to send). */
const HOLD_MS = 450;

const STATUS_TEXT: Record<OrbStatus | "opening", [string, string, string]> = {
  idle: ["दबाकर बोलिए", "Tap and speak", "ଦବାଇ କୁହନ୍ତୁ"],
  opening: ["एक पल… माइक खुल रहा है", "One moment… opening the mic", "ଟିକେ ରୁହନ୍ତୁ… ମାଇକ ଖୋଲୁଛି"],
  listening: ["सुन रही हूँ… बोल लें तो फिर दबाइए", "Listening… tap again when you're done", "ଶୁଣୁଛି… କହିସାରିଲେ ପୁଣି ଦବାନ୍ତୁ"],
  thinking: ["समझ रही हूँ…", "Understanding…", "ବୁଝୁଛି…"],
  speaking: ["बोल रही हूँ…", "Speaking…", "କହୁଛି…"],
};

function stepKeyOf(s: Session): string {
  const st = nextStep(s);
  if (st.kind === "topic") return `topic-${s.topic?.sector}-${s.topic?.scheme ?? ""}`;
  return st.kind === "ask" || st.kind === "confirm" ? `${st.kind}-${st.field}` : st.kind;
}

const isDemoUrl = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("demo");

export default function SahayakApp() {
  const [session, setSessionState] = useState<Session>(() => newSession());
  const sessionRef = useRef(session);
  const setSession = (s: Session) => {
    sessionRef.current = s;
    setSessionState(s);
  };

  const [status, setStatus] = useState<OrbStatus>("idle");
  const [level, setLevel] = useState(0);
  const [started, setStarted] = useState(false);
  const [bubble, setBubble] = useState("");
  const [hint, setHint] = useState<string | null>(null);
  const [heard, setHeard] = useState<{ text: string; demo?: boolean; live?: boolean } | null>(null);
  const [canListen, setCanListen] = useState(true);
  const [sarvamOn, setSarvamOn] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [typed, setTyped] = useState("");
  const [slow, setSlow] = useState(false);
  const [docState, setDocState] = useState<Record<string, boolean | undefined>>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [showScan, setShowScan] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  /** Short phones (most budget Androids are under 800 px tall): a smaller mic so the choices show without scrolling. */
  const [shortScreen, setShortScreen] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-height: 799px) and (max-width: 1023px)");
    const sync = () => setShortScreen(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  /** When the big mic scrolls out of view, a small one stays in reach at the bottom of the screen. */
  const orbRef = useRef<HTMLDivElement>(null);
  const [orbVisible, setOrbVisible] = useState(true);
  useEffect(() => {
    const el = orbRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOrbVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  });
  const [sectorTab, setSectorTab] = useState<string>("disability");
  const [moreTime, setMoreTime] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  const [agentOn, setAgentOn] = useState(false);
  const [urgent, setUrgent] = useState<Urgent | null>(null);
  /** The mic is really open (opening takes a moment on some phones). */
  const [micOpen, setMicOpen] = useState(false);
  const [agentReply, setAgentReply] = useState<{ text: string; key: string; sources: { title: string; url: string }[]; suggest?: string[]; papers?: PaperTile[] } | null>(null);

  /** The "nearest office" sheet, and the place they gave (kept only until the app starts over). */
  const [near, setNearState] = useState<{ kinds: OfficeKind[]; kind: OfficeKind; note?: string; finding?: boolean } | null>(null);
  const nearRef = useRef(near);
  const setNear = (n: typeof near) => {
    nearRef.current = n;
    setNearState(n);
  };
  const [myPlace, setMyPlaceState] = useState<NearPlace | null>(null);
  const myPlaceRef = useRef(myPlace);
  const setMyPlace = (p: NearPlace | null) => {
    myPlaceRef.current = p;
    setMyPlaceState(p);
  };

  const sarvam = useRef(false);
  const slowRef = useRef(false);
  const voiceMode = useRef(false);
  const misses = useRef(0);
  const silentTurns = useRef(0); // presses in a row where the mic delivered no sound at all
  const demo = useRef<{ lines: string[]; i: number } | null>(null);
  const runId = useRef(0);
  /** Goes up whenever the app starts saying something new or starts listening: an older sentence that ends late changes nothing. */
  const turnSeq = useRef(0);
  const lastSpoken = useRef("");
  const lastParts = useRef<string[]>([]);
  const extendedTime = useRef(false);
  /** The current press on the mic: did it start listening (then release = hold-to-talk or tap)? */
  const press = useRef<{ startedListening: boolean } | null>(null);
  const chipCount = useRef(0);
  const agent = useRef(false);
  const agentFailures = useRef(0);
  const history = useRef<HistoryItem[]>([]);
  /** Questions asked on the results screen, shown as a conversation (newest last). */
  const [thread, setThread] = useState<{ q: string; a: string; sources: { title: string; url: string }[]; papers?: PaperTile[] }[]>([]);
  /** Asking by voice on the results screen: keep listening for follow-ups until the person goes quiet. */
  const followUp = useRef(false);
  // "Kisan yojana" said before a specific need: show that sector's pictures.
  useEffect(() => {
    if (session.sector && !session.needs.length) setSectorTab(session.sector);
  }, [session.sector, session.needs.length]);
  // An open sector named or tapped: its tab stays selected when the person comes back.
  useEffect(() => {
    if (session.topic) setSectorTab(session.topic.sector);
  }, [session.topic]);
  /** Scheme cards of the new sectors: fetched only once such a screen is needed. */
  const catalog = useOpenCatalog(started || isOpenSector(sectorTab) || !!session.topic);
  // A spoken turn starts before the cards have loaded and ends after: it must read them when it ends.
  const catalogRef = useRef(catalog);
  catalogRef.current = catalog ?? catalogRef.current;

  // Phone/browser Back: each screen (home, a sector's schemes, a scheme card, the questions, the results)
  // gets one history entry, and Back steps through them instead of leaving the app.
  const screen = (() => {
    const st = nextStep(session);
    if (st.kind === "need") return "home";
    if (st.kind === "topic") return `topic:${session.topic?.sector}:${session.topic?.scheme ?? ""}`;
    return st.kind === "done" ? "done" : "flow";
  })();
  const lastScreen = useRef("home");
  const popping = useRef(false);
  const goBackRef = useRef(goBack);
  goBackRef.current = goBack;
  useEffect(() => {
    if (screen === lastScreen.current) return;
    setNear(null);
    // After Back lands on an inner screen (a sector's list), one entry is put back so the next Back goes home.
    const wasPop = popping.current;
    popping.current = false;
    if (screen !== "home" && (!wasPop || lastScreen.current !== "home")) window.history.pushState({ sahayak: screen }, "");
    lastScreen.current = screen;
  }, [screen]);
  useEffect(() => {
    const onPop = () => {
      if (lastScreen.current === "home") return;
      popping.current = true;
      goBackRef.current();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (thread.length) document.getElementById("thread-end")?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [thread.length]);

  const lang = session.lang;
  const hi = lang === "hi";
  const L = pick(lang);
  const step = nextStep(session);
  const summary = useMemo(() => (step.kind === "done" ? summarize(session) : null), [session, step.kind]);
  const chips = factChips(session);
  const prog = progress(session);
  // Words still coming in don't change the screen: the greeting and the big mic stay until the sentence is done.
  const fresh = useRef(true);
  if (!heard?.live) fresh.current = !heard;
  const home = step.kind === "need" && fresh.current;

  useEffect(() => {
    detectSarvam().then((on) => {
      sarvam.current = on;
      setSarvamOn(on);
      setCanListen(speechInputAvailable(on));
    });
    detectAgent().then((on) => {
      agent.current = on;
      setAgentOn(on);
      if (on) warmAgent(); // wake the agent's server while the person reads the screen
    });
    if (new URLSearchParams(window.location.search).has("demo")) setShowDemo(true);
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // A soft "tick" every time the app understands something new.
  useEffect(() => {
    if (chips.length > chipCount.current) cue("chip");
    chipCount.current = chips.length;
  }, [chips.length]);

  useEffect(() => {
    if (step.kind === "done") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step.kind]);

  // Bring each new question back into view.
  const stepKey = step.kind === "ask" || step.kind === "confirm" ? `${step.kind}-${step.field}` : step.kind;
  useEffect(() => {
    if (step.kind === "ask" || step.kind === "confirm") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [stepKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // ------------------------------------------------------------ conversation loop

  async function say(text: string | string[], opts: { record?: boolean } = {}) {
    const run = runId.current;
    const seq = ++turnSeq.current;
    const parts = (Array.isArray(text) ? text : [text]).filter(Boolean);
    const joined = parts.join(" ");
    if (opts.record !== false) setBubble(joined);
    lastSpoken.current = joined;
    lastParts.current = parts;
    setStatus("speaking");
    // Barge-in: in a voice conversation, talking over the assistant stops it and starts listening.
    const stopWatch =
      voiceMode.current && canListen && opts.record !== false && process.env.NEXT_PUBLIC_BARGE_IN !== "0"
        ? watchForBargeIn(() => {
            if (run !== runId.current) return;
            runId.current++;
            stopSpeaking();
            cue("listen");
            startListening();
          })
        : () => {};
    try {
      for (const part of parts) {
        await speak(part, sessionRef.current.lang, { sarvam: sarvam.current, slow: slowRef.current });
        if (run !== runId.current || seq !== turnSeq.current) return;
      }
    } finally {
      stopWatch();
    }
    setStatus("idle");
    if (opts.record !== false) afterSpeak(run);
  }

  function afterSpeak(run: number) {
    const st = nextStep(sessionRef.current);
    if (demo.current) {
      const line = demo.current.lines[demo.current.i++];
      if (st.kind === "done" || line === undefined) {
        demo.current = null;
        return;
      }
      setTimeout(() => run === runId.current && handle({ type: "text", text: line }, true), 900);
      return;
    }
    if (voiceMode.current && (st.kind !== "done" || followUp.current) && canListen) startListening();
  }

  function advance(s: Session, aiSummary?: string, ack?: string) {
    const st = nextStep(s);
    setHint(null);
    if (st.kind === "done") {
      setDocState({});
      cue("success");
      void speakResults(s, aiSummary);
    } else if (st.kind === "topic" && s.topic?.scheme) {
      // A scheme card opened: say what it gives and where to go (official card fields only).
      const run = runId.current;
      void loadOpenCatalog().then((cat) => {
        if (run !== runId.current) return;
        const card = cardFor(cat, s.topic?.scheme, s.region);
        say(card ? cardSpeech(card, s.lang) : promptFor(s, st));
      });
    } else say(ack ? [ack, promptFor(s, st)] : promptFor(s, st));
  }

  /** "फिर से बोलिए" / "धीरे बोलिए" / "मुझे समय दो" — handled instantly, no AI call. */
  function runCommand(cmd: VoiceCommand) {
    const L2 = sessionRef.current.lang;
    if (cmd === "back") return navBack();
    if (cmd === "home") return goHome();
    cue("heard");
    setHint(null);
    if (cmd === "slow") {
      slowRef.current = true;
      setSlow(true);
      say([ACKS[L2]["cmd-slow"], ...lastParts.current]);
    } else if (cmd === "more_time") {
      extendedTime.current = true;
      setMoreTime(true);
      say(ACKS[L2]["cmd-more_time"]);
    } else {
      say(lastParts.current.length ? lastParts.current : lastSpoken.current);
    }
  }

  /** The agent's personal summary when available (else the reviewed template); fillers cover the wait. */
  async function speakResults(s: Session, aiSummary?: string) {
    const run = runId.current;
    let text = aiSummary;
    if (!text && agent.current && !demo.current && !s.needs.some((n) => (LOCAL_ONLY_NEEDS as readonly string[]).includes(n))) {
      const waiting = withFillers(s.lang, "short");
      text = (await askSummary(s, history.current.filter((h) => h.role === "user").map((h) => h.text))) ?? undefined;
      await waiting.done();
      if (run !== runId.current) return;
    }
    // Close by inviting the likely next question (only when the agent can answer it).
    const invite = agent.current && !s.needs.some((n) => (LOCAL_ONLY_NEEDS as readonly string[]).includes(n)) ? followUpInvite(s.needs, s.lang) : "";
    say(invite ? [text ?? summarize(s).spoken, invite] : (text ?? summarize(s).spoken));
  }

  /**
   * Pre-recorded fillers while something slow runs: one after ~0.7 s, a "still looking" one after ~4.5 s.
   * done() stops scheduling and waits for a filler that is mid-sentence (max 2.5 s) so speech never overlaps.
   */
  function withFillers(lng: Lang, first: "short" | "search") {
    let playing: Promise<void> = Promise.resolve();
    let finished = false;
    const slow = slowRef.current;
    const run = runId.current; // cancelled meanwhile: stay quiet
    const t1 = setTimeout(() => {
      if (!finished && run === runId.current) playing = playFiller(lng, first, { slow });
    }, 700);
    const t2 = setTimeout(() => {
      if (!finished && run === runId.current) playing = playing.then(() => (finished || run !== runId.current ? undefined : playFiller(lng, "long", { slow })));
    }, 4500);
    return {
      async done() {
        finished = true;
        clearTimeout(t1);
        clearTimeout(t2);
        await Promise.race([playing, new Promise((r) => setTimeout(r, 2500))]);
      },
    };
  }

  function heardLabel(input: Input, s: Session): string {
    const lng = s.lang;
    if (input.type === "text") return input.text;
    if (input.type === "choice") return `${input.choice.icon} ${tr(input.choice, lng)}`;
    if (input.type === "topic") {
      const card = catalog?.schemes.find((x) => x.id === input.scheme);
      return card ? card.name[lng] || card.name.en : (SECTOR_TABS.find((t) => t.id === input.sector)?.[lng] ?? input.sector);
    }
    if (input.type === "need") {
      const c = NEED_TILES.find((n) => n.id === input.need)!;
      return tr(c, lng);
    }
    return pick(lng)(input.yes ? "हाँ" : "नहीं", input.yes ? "Yes" : "No", input.yes ? "ହଁ" : "ନାହିଁ");
  }

  /** Someone in danger: official helplines at once, with call buttons. No AI, and nothing else changes. */
  function showUrgent(kind: Urgent, text: string) {
    runId.current++;
    stopSpeaking();
    setNear(null);
    demo.current = null;
    voiceMode.current = false; // don't push for an answer; they can tap the mic whenever they want
    if (sessionRef.current.autoLang) setSession({ ...sessionRef.current, lang: detectLang(text) });
    // What they said is not put on the screen: someone else may be looking at the phone.
    setHeard(null);
    setHint(null);
    setLevel(0);
    setAgentReply(null);
    setUrgent(kind);
    window.scrollTo({ top: 0, behavior: "smooth" });
    void say(URGENT_HELP[kind].say[sessionRef.current.lang], { record: false });
  }

  /** Speech/typing goes through the agent when it is on; taps and demos stay deterministic. */
  function handle(input: Input, isDemo = false, waited = false) {
    setUrgent(null);
    if (input.type === "text" && !isDemo) {
      // Aadhaar, bank and phone numbers are never shown, sent or given to the AI.
      input = { ...input, text: hidePrivateNumbers(input.text) };
      const danger = detectUrgent(input.text);
      if (danger) return showUrgent(danger, input.text);
      const cmd = voiceCommand(input.text);
      if (cmd) return runCommand(cmd);
      const replyLang = sessionRef.current.autoLang ? detectLang(input.text) : sessionRef.current.lang;
      const fake = fakePaperWarning(input.text, replyLang) ?? toutWarning(input.text, replyLang);
      if (fake) {
        voiceMode.current = false;
        return answerFixed(input.text, fake.reply, fake.sources, replyLang);
      }
      if (handleNearby(input.text, replyLang)) return;
      const udid = udidPapers(input.text, replyLang);
      if (udid) {
        // Asked in the middle of our questions: answer, then ask the waiting question again.
        const at = nextStep(sessionRef.current);
        const again = at.kind === "ask" || at.kind === "confirm" ? ` ${promptFor({ ...sessionRef.current, lang: replyLang }, at)}` : "";
        return answerFixed(input.text, udid.reply + again, udid.sources, replyLang, udid.papers);
      }
      // The first question can beat the scheme cards on a slow phone: wait a moment for them, never guess without.
      if (!catalogRef.current && !waited) {
        const run = runId.current;
        setHeard({ text: input.text });
        setStatus("thinking");
        void Promise.race([loadOpenCatalog(), new Promise<null>((r) => setTimeout(() => r(null), 4000))]).then((cat) => {
          if (run !== runId.current) return;
          catalogRef.current ??= cat;
          setStatus("idle");
          handle(input, isDemo, true);
        });
        return;
      }
      // Which scheme, which state, and what the card itself can answer: planned first, no AI needed.
      const plan = catalogRef.current ? planTurn(sessionRef.current, input.text, catalogRef.current.schemes) : undefined;
      if (plan?.reply) return answerPlanned(input.text, plan, plan.reply);
      if (plan?.session.topic) {
        const topic = plan.session.topic;
        const asked = looksLikeQuestion(plan.question) && agent.current && !minorTopic(plan.session, catalogRef.current);
        setSession(plan.session);
        setSectorTab(topic.sector);
        // Named a scheme and asked something about it: open the card and answer, not just read the card.
        if (asked) return void handleWithAgent(plan.question, input.text, plan.opened);
        return handle({ type: "topic", sector: topic.sector, scheme: topic.scheme }, isDemo);
      }
      // Anything else ends the wait for "which state?".
      if (sessionRef.current.pending) setSession({ ...sessionRef.current, pending: undefined });
    }
    if (input.type === "text" && agent.current && !isDemo) {
      // Fast path: a short, unambiguous answer the parser fully understood needs no AI round trip.
      const quick = applyInput(sessionRef.current, input);
      // Student (scholarship) journeys stay on the deterministic path (Gemini terms re. under-18 users).
      const localOnly =
        quick.session.needs.some((n) => (LOCAL_ONLY_NEEDS as readonly string[]).includes(n)) || minorTopic(quick.session, catalogRef.current) || minorTopic(sessionRef.current, catalogRef.current);
      if (!localOnly && !(quick.understood && isSimpleAnswer(input.text, nextStep(sessionRef.current)))) {
        void handleWithAgent(input.text);
        return;
      }
    }
    handleLocal(input, isDemo);
  }

  /** The offices the open card, or the results on the screen, send them to. */
  function officesHere(): OfficeKind[] {
    const s = sessionRef.current;
    const card = s.topic?.scheme ? cardFor(catalogRef.current, s.topic.scheme, s.region) : undefined;
    if (card) return officesForCard(card.where?.en);
    if (nextStep(s).kind !== "done") return [];
    const sum = summarize(s);
    return officesIn(sum.results.find((r) => r.scheme.id === sum.nextStep?.schemeId)?.scheme.where_en);
  }

  /** Open the sheet. The place is the one already given, or the district on a scanned Aadhaar card; else it is asked for. */
  async function openNearby(kinds: OfficeKind[], said = "", first?: OfficeKind) {
    const run = ++runId.current;
    stopSpeaking();
    setStatus("idle");
    demo.current = null;
    if (!started) setStarted(true);
    setNear({ kinds, kind: first ?? kinds[0] });
    const s = sessionRef.current;
    const rows = await loadDistricts();
    if (run !== runId.current || !nearRef.current) return;
    const named = said ? placeIn(said, rows, s.region) : undefined;
    const scanned = !named && !myPlaceRef.current && s.place?.district ? placeIn(s.place.district, rows, s.region, true) : undefined;
    const place = named ?? scanned;
    if (place) setMyPlace(place); // the sheet looks it up and says the nearest one
    if (place || myPlaceRef.current) return;
    askPlace(pick(s.lang)("लोकेशन वाला बटन दबाइए, या अपने ज़िले या शहर का नाम बोलिए।", "Tap the location button, or say your district or town.", "ଲୋକେସନ ବଟନ ଦବାନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କ ଜିଲ୍ଲା ବା ସହରର ନାମ କୁହନ୍ତୁ।"));
  }

  /** Ask for the place; in a spoken conversation the mic opens for the answer. */
  function askPlace(text: string) {
    const run = runId.current;
    void say(text, { record: false }).then(() => {
      if (run === runId.current && nearRef.current && !myPlaceRef.current && voiceMode.current && canListen) startListening();
    });
  }

  /** A district or town, said or typed in the sheet. */
  async function setPlaceFrom(text: string) {
    const at = nearRef.current;
    if (!at) return;
    const run = ++runId.current;
    stopSpeaking();
    setStatus("idle");
    setNear({ ...at, note: undefined, finding: true });
    const s = sessionRef.current;
    let place = placeIn(text, await loadDistricts(), s.region, true) ?? null;
    // "जयपुर" is Jaipur, and also Jeypore in Odisha: a town of their own state comes first.
    const home = !!s.regionKnown && !!s.region && s.region !== "IN";
    if (!place || (home && place.state !== s.region)) {
      const town = await fetchPlace(text, s.region);
      if (town && (!place || town.state === s.region)) place = town;
    }
    if (run !== runId.current || !nearRef.current) return;
    if (place) {
      setNear({ ...nearRef.current, finding: false });
      setMyPlace(place);
      return;
    }
    const sorry = pick(s.lang)("यह जगह समझ नहीं आई। अपने ज़िले का नाम बताइए।", "I don't know that place. Tell me the name of your district.", "ଏହି ସ୍ଥାନ ବୁଝିପାରିଲି ନାହିଁ। ଆପଣଙ୍କ ଜିଲ୍ଲାର ନାମ କୁହନ୍ତୁ।");
    setNear({ ...nearRef.current, finding: false, note: sorry });
    if (++misses.current >= 2) voiceMode.current = false;
    askPlace(sorry);
  }

  /** "Where is the nearest bank?" opens the sheet; while it is open, a place name answers it. No AI. */
  function handleNearby(text: string, lng: Lang): boolean {
    const asked = nearbyAsked(text);
    const open = nearRef.current;
    if (asked) {
      setSession({ ...sessionRef.current, lang: lng });
      setHeard({ text });
      setHint(null);
      misses.current = 0;
      const here = officesHere();
      const kinds = [...new Set([...asked.kinds, ...here, ...(asked.kinds.length || here.length ? [] : (["csc", "block"] as OfficeKind[]))])];
      void openNearby(kinds, text, kinds[0]);
      return true;
    }
    if (open && !myPlaceRef.current && text.trim().split(/\s+/).length <= 6 && !looksLikeQuestion(text)) {
      void setPlaceFrom(text);
      return true;
    }
    if (open) setNear(null); // they moved on to something else
    return false;
  }

  /** A fixed answer that changes nothing else: no AI, no card opened. */
  function answerFixed(text: string, reply: string, sources: { title: string; url: string }[], lng: Lang, papers?: PaperTile[]) {
    stopSpeaking();
    if (!started) setStarted(true);
    setSession({ ...sessionRef.current, lang: lng, pending: undefined });
    setHeard({ text });
    setHint(null);
    misses.current = 0;
    history.current = [...history.current, { role: "user" as const, text }, { role: "assistant" as const, text: reply }].slice(-10);
    const at = nextStep(sessionRef.current);
    if (at.kind === "done" || at.kind === "topic") {
      setAgentReply(null);
      setThread((t) => [...t, { q: text, a: reply, sources, papers }].slice(-12));
    } else setAgentReply({ text: reply, key: stepKeyOf(sessionRef.current), sources, papers });
    say(reply);
  }

  /** An answer from the card's own lines (or "which state?"), shown under the card with its source and spoken in full. No AI. */
  function answerPlanned(text: string, plan: Plan, reply: string) {
    stopSpeaking();
    if (!started) setStarted(true);
    setHeard({ text });
    setHint(null);
    setAgentReply(null);
    misses.current = 0;
    setSession(plan.session);
    if (plan.session.topic) setSectorTab(plan.session.topic.sector);
    const card = plan.kind === "papers" ? cardFor(catalogRef.current, plan.session.topic?.scheme, plan.session.region) : undefined;
    const line = { q: text, a: reply, sources: plan.sources, papers: card && cardTiles(card.docs) };
    setThread((t) => [...t, line].slice(-12));
    history.current = [...history.current, { role: "user" as const, text }, { role: "assistant" as const, text: reply }].slice(-10);
    say(reply);
  }

  /** @param said what they said now, when `text` is the question kept while we asked for their state. */
  async function handleWithAgent(text: string, said = text, opened = false) {
    const run = runId.current;
    stopSpeaking();
    if (!started) setStarted(true);
    setHeard({ text: said });
    setHint(null);
    setAgentReply(null);
    setStatus("thinking");
    const before = nextStep(sessionRef.current).kind;
    const wasDone = before === "done" || before === "topic";
    const waiting = withFillers(sessionRef.current.lang, looksLikeQuestion(text) ? "search" : "short");
    const res = await askAgent(sessionRef.current, text, history.current);
    await waiting.done();
    if (run !== runId.current) return;
    setStatus("idle");
    if (!res) {
      // Quota, timeout or network: this turn (and, after two misses, the session) uses the local flow.
      if (++agentFailures.current >= 2) agent.current = false;
      handleLocal({ type: "text", text });
      return;
    }
    agentFailures.current = 0;
    history.current = [...history.current, { role: "user" as const, text }, { role: "assistant" as const, text: res.reply }].slice(-10);
    const prevScheme = opened ? undefined : sessionRef.current.topic?.scheme;
    setSession(res.session);
    const st = nextStep(res.session);
    // "Which papers?" answered by the agent (UDID, PM-KISAN…): show what the papers it named look like.
    // The scheme's own list when its card is open (on the very first turn the cards may still be loading).
    const listed = asksPapers(text) && res.session.topic?.scheme ? cardFor(catalogRef.current ?? (await loadOpenCatalog()), res.session.topic.scheme, res.session.region)?.docs : undefined;
    const papers = listed?.length ? cardTiles(listed) : asksPapers(text) ? tilesInAnswer(res.reply) : undefined;
    if (st.kind === "topic" && res.session.topic?.scheme && res.session.topic.scheme !== prevScheme) {
      // The agent opened a scheme's card: show it and read it after the agent's short words.
      misses.current = 0;
      setSectorTab(res.session.topic.sector);
      setAgentReply(null);
      if (looksLikeQuestion(text)) {
        // They asked and this is the answer: say only that. The card is on the screen with the rest.
        setThread((t) => [...t, { q: text, a: res.reply, sources: res.sources, papers }].slice(-12));
        say(res.reply);
        return;
      }
      const card = cardFor(catalogRef.current, res.session.topic?.scheme, res.session.region);
      say(card ? [res.reply, ...cardSpeech(card, res.session.lang)] : res.reply);
      return;
    }
    if ((st.kind === "done" || (st.kind === "topic" && res.session.topic?.scheme === sessionRef.current.topic?.scheme)) && wasDone) {
      // A question asked on the results screen: show and speak the answer, keep the results.
      setAgentReply(null);
      setThread((t) => [...t, { q: text, a: res.reply, sources: res.sources, papers }].slice(-12));
      say(res.reply);
      return;
    }
    if (st.kind === "done") {
      advance(res.session, res.summary);
      return;
    }
    if (res.understood) misses.current = 0;
    else {
      misses.current++;
      if (misses.current >= 2) voiceMode.current = false;
      cue("error");
      setShakeKey((k) => k + 1);
    }
    setAgentReply({ text: res.reply, key: stepKeyOf(res.session), sources: res.sources, suggest: res.suggest, papers });
    say(res.reply);
  }

  function handleLocal(input: Input, isDemo = false) {
    stopSpeaking();
    if (!started) setStarted(true);
    setAgentReply(null);
    const prev = sessionRef.current;
    let { session: s, understood } = applyInput(prev, input);
    // "Ujjwala gas connection" on the ration/gas screen: open that scheme's card.
    if (input.type === "text" && s.topic && !s.topic.scheme && catalogRef.current) {
      const named = detectOpenScheme(input.text, catalogRef.current.schemes, s.topic.sector);
      if (named) {
        s = { ...s, topic: { ...s.topic, scheme: named } };
        understood = true;
      }
    }
    setHeard({ text: heardLabel(input, s), demo: isDemo });
    setSession(s);
    if (!understood && input.type === "text" && nextStep(s).kind === "topic") {
      void answerFromPassages(input.text, s);
      return;
    }
    if (!understood) {
      misses.current++;
      if (misses.current >= 2) voiceMode.current = false;
      cue("error");
      setShakeKey((k) => k + 1);
      setHint(T.notUnderstood[s.lang]);
      say(T.notUnderstood[s.lang], { record: false }).then(() => {
        if (voiceMode.current && canListen) startListening();
      });
      return;
    }
    misses.current = 0;
    // Spoken/typed answers get a short, meaningful acknowledgement (taps are self-evident).
    advance(s, undefined, input.type === "text" && !isDemo ? ackFor(prev, s, input) : undefined);
  }

  /**
   * A question on a scheme screen without the AI model (scholarships, child schemes, or no agent): the
   * card's own fields when they answer it, else the best official passage, shown with its source.
   */
  async function answerFromPassages(q: string, s: Session) {
    const run = runId.current;
    setStatus("thinking");
    const hits = await searchLocal(q, { lang: s.lang, domain: s.topic?.sector, region: s.region, scheme: s.topic?.scheme });
    if (run !== runId.current) return;
    setStatus("idle");
    const L2 = pick(s.lang);
    const a = hits.length
      ? L2("सरकारी जानकारी में यह लिखा है (स्रोत नीचे है):", "The official information says (source below):", "ସରକାରୀ ତଥ୍ୟରେ ଏହା ଲେଖାଅଛି (ଉତ୍ସ ତଳେ):") + " " + hits[0].text
      : L2("इसका पक्का जवाब मेरे पास नहीं है। कार्ड पर दिए दफ़्तर या हेल्पलाइन पर पूछिए।", "I don't have a sure answer. Please ask at the office or helpline on the card.", "ଏହାର ନିଶ୍ଚିତ ଉତ୍ତର ମୋ ପାଖରେ ନାହିଁ। କାର୍ଡରେ ଥିବା ଅଫିସ କିମ୍ବା ହେଲ୍ପଲାଇନରେ ପଚାରନ୍ତୁ।");
    setThread((t) => [...t, { q, a, sources: hits.slice(0, 1).map((h) => ({ title: h.url, url: h.url })) }].slice(-12));
    // Passages are mostly English: speak a short pointer, not a foreign-language paragraph.
    say(
      hits.length
        ? L2("सरकारी जानकारी स्क्रीन पर लिखी है।", "The official information is on the screen.", "ସରକାରୀ ତଥ୍ୟ ସ୍କ୍ରିନରେ ଲେଖାଅଛି।")
        : a,
    );
  }

  /** manual: the person decides when they're done (tap again / release), not a pause. */
  async function startListening(opts: { manual?: boolean; asked?: boolean } = {}) {
    const run = runId.current;
    turnSeq.current++;
    stopSpeaking();
    setHint(null);
    setMicOpen(false);
    setStatus("listening");
    let sofar = "";
    let alarm: ReturnType<typeof setTimeout> | undefined;
    try {
      const text = await listen(sessionRef.current.lang, {
        sarvam: sarvam.current,
        onLevel: setLevel,
        onOpen: () => {
          if (run !== runId.current) return;
          setMicOpen(true); // "listening" is said only when the mic really is
          cue("listen");
        },
        onInterim: (t) => {
          if (run !== runId.current) return;
          // Someone in danger gets help on the first words that say so, without waiting for the sentence to
          // end and without it ever showing on the screen. One second's wait first: "वो मुझे मारता…" may end "…नहीं है".
          sofar = t;
          if (detectUrgent(t)) {
            setHeard({ text: "•••", live: true });
            alarm ??= setTimeout(() => {
              alarm = undefined;
              const danger = run === runId.current && detectUrgent(sofar);
              if (!danger) return;
              stopListening();
              releaseMic();
              showUrgent(danger, sofar);
            }, 1000);
            return;
          }
          setHeard({ text: liveWords(t), live: true });
        },
        onProcessing: () => run === runId.current && setStatus("thinking"),
        endpoint: endpointFor(nextStep(sessionRef.current), extendedTime.current, opts.manual),
        keyterms: keytermsFor(sessionRef.current.lang, nextStep(sessionRef.current)),
      });
      clearTimeout(alarm);
      if (run !== runId.current) return;
      silentTurns.current = 0;
      setStatus("idle");
      setLevel(0);
      cue("heard");
      handle({ type: "text", text });
    } catch (e) {
      clearTimeout(alarm);
      if (run !== runId.current) return;
      setStatus("idle");
      setLevel(0);
      // The connection broke after they said it: they still get the helpline.
      const danger = !(e instanceof SpeechError && e.code === "aborted") && detectUrgent(sofar);
      if (danger) return showUrgent(danger, sofar);
      setHeard((h) => (h?.live ? null : h)); // half-heard words that led nowhere
      const code = e instanceof SpeechError ? e.code : "no-speech";
      if (code === "aborted") return;
      // The mic opened by itself after an answer and nothing more was asked: that is fine, not an error.
      const at = nextStep(sessionRef.current).kind;
      if (code === "no-speech" && !opts.manual && !opts.asked && !sessionRef.current.pending && (at === "done" || at === "topic")) {
        followUp.current = false;
        voiceMode.current = false;
        misses.current = 0;
        return;
      }
      if (code === "not-allowed" || code === "unavailable") {
        voiceMode.current = false;
        setCanListen(false);
        setShowText(true);
        setHint(L("माइक नहीं मिला — नीचे बटन दबाइए या लिखिए।", "Mic not available — tap a button or type.", "ମାଇକ ମିଳିଲା ନାହିଁ — ତଳେ ବଟନ ଦବାନ୍ତୁ ବା ଲେଖନ୍ତୁ।"));
        return;
      }
      // Nobody spoke: stop quietly. Ask once, only when a question of ours is waiting for its answer.
      if (code === "mic-silent" || (code === "no-speech" && at !== "ask" && at !== "confirm")) {
        voiceMode.current = false;
        followUp.current = false;
        misses.current = 0;
        // Pressed twice and the mic gave no sound either time: say so, and leave the next try to them.
        silentTurns.current = code === "mic-silent" ? silentTurns.current + 1 : 0;
        if (silentTurns.current >= 2) {
          silentTurns.current = 0;
          setHint(T.micSilent[sessionRef.current.lang]);
          say(T.micSilent[sessionRef.current.lang], { record: false });
        }
        return;
      }
      silentTurns.current = 0;
      misses.current++;
      cue("error");
      if (misses.current >= 2) {
        voiceMode.current = false;
        misses.current = 0;
        setHint(L("कोई बात नहीं — नीचे बटन भी दबा सकते हैं।", "No problem — you can also tap a button below.", "କିଛି ଅସୁବିଧା ନାହିଁ — ତଳେ ବଟନ ବି ଦବାଇପାରିବେ।"));
        return;
      }
      setHint(T.noHear[sessionRef.current.lang]);
      say(T.noHear[sessionRef.current.lang], { record: false }).then(() => {
        if (voiceMode.current && canListen) startListening();
      });
    }
  }

  // ------------------------------------------------------------ controls

  function begin() {
    setStarted(true);
    say(T.greet[sessionRef.current.lang]);
  }

  /** Voice consent, asked once per visit (sessionStorage — shared phones start fresh). */
  function hasVoiceConsent() {
    try {
      return sessionStorage.getItem("sahayak-voice-consent") === "yes";
    } catch {
      return false;
    }
  }

  function onConsent(yes: boolean) {
    setShowConsent(false);
    stopSpeaking();
    if (!yes) {
      cue("tap");
      voiceMode.current = false;
      setShowText(true);
      setHint(L("ठीक है — नीचे तस्वीरें और बटन दबाकर या लिखकर बताइए।", "Okay — tap the pictures and buttons below, or type.", "ଠିକ୍ ଅଛି — ତଳେ ଛବି ଓ ବଟନ ଦବାଇ କିମ୍ବା ଲେଖି କୁହନ୍ତୁ।"));
      return;
    }
    try {
      sessionStorage.setItem("sahayak-voice-consent", "yes");
    } catch {
      /* private mode: ask again next time */
    }
    onOrb();
  }

  /** Keyboard / assistive activation, and the first tap (consent, greeting). While listening: send now. */
  function onOrb() {
    if (status === "listening") {
      cue("tap");
      finishListening();
      return;
    }
    cue("tap");
    if (!canListen) {
      setShowText(true);
      return;
    }
    if (!hasVoiceConsent()) {
      setShowConsent(true);
      say(T.consent[sessionRef.current.lang], { record: false });
      return;
    }
    voiceMode.current = true;
    misses.current = 0;
    demo.current = null;
    if (!started) return begin();
    startListening({ asked: true });
  }

  // ------------------------------------------------------------ talk button: tap, or hold to talk

  /** Finger down. Start listening at once (no lost words) when we can; otherwise decide on release. */
  function onPressStart() {
    if (agent.current) warmAgent(); // the turn starts in a few seconds: make sure the server is awake
    if (status === "listening") {
      holdListening(true); // holding while already listening: don't end on a pause; release sends
      press.current = { startedListening: false };
      return;
    }
    if (!canListen || !started || !hasVoiceConsent() || status === "thinking") {
      press.current = { startedListening: false };
      return;
    }
    runId.current++; // cancels speech in progress and anything queued after it
    voiceMode.current = true;
    misses.current = 0;
    demo.current = null;
    press.current = { startedListening: true };
    holdListening(true);
    startListening({ manual: true });
  }

  /** Finger up. Held → send what was said. Quick tap → keep listening until tapped again (or a long pause). */
  function onPressEnd(heldMs: number) {
    const p = press.current;
    press.current = null;
    if (!p) return;
    if (p.startedListening) {
      if (heldMs >= HOLD_MS) finishListening();
      else holdListening(false);
      return;
    }
    if (status === "listening") {
      cue("tap");
      finishListening();
      return;
    }
    if (status !== "thinking") onOrb();
  }

  /** ✕ beside the mic: stop listening, thinking or speaking. What was being said is dropped, and the mic stays off until it is pressed again. */
  function cancelMic() {
    cue("tap");
    runId.current++;
    stopSpeaking();
    stopListening();
    releaseMic();
    voiceMode.current = false;
    followUp.current = false;
    demo.current = null;
    misses.current = 0;
    press.current = null;
    setHeard((h) => (h?.live ? null : h));
    setHint(null);
    setLevel(0);
    setStatus("idle");
  }

  function reset() {
    setUrgent(null);
    setNear(null);
    setMyPlace(null); // shared phones: the next person starts without it
    runId.current++;
    stopSpeaking();
    stopListening();
    releaseMic();
    demo.current = null;
    voiceMode.current = false;
    misses.current = 0;
    silentTurns.current = 0;
    history.current = [];
    setThread([]);
    followUp.current = false;
    setAgentReply(null);
    const fresh = newSession(sessionRef.current.lang);
    fresh.autoLang = sessionRef.current.autoLang;
    setSession(fresh);
    setHeard(null);
    setBubble("");
    setHint(null);
    setDocState({});
    setStatus("idle");
    setStarted(false);
    setSectorTab("disability"); // shared phones: the last person's subject is not left open either
  }

  function restart() {
    cue("tap");
    reset();
    begin();
  }

  function runDemo(i: number) {
    reset();
    const j: { lines: string[]; lang?: string } = demoData.journeys[i];
    if (j.lang === "hi" || j.lang === "en" || j.lang === "or") setSession({ ...sessionRef.current, lang: j.lang, autoLang: false });
    demo.current = { lines: j.lines, i: 0 };
    setShowDemo(false);
    begin();
  }

  /** Household offer: check the other sector, keeping facts that belong to the whole family. */
  function startOtherSector(target: string) {
    cue("tap");
    runId.current++;
    stopSpeaking();
    stopListening();
    setUrgent(null);
    const prev = sessionRef.current;
    const fresh = newSession(prev.lang);
    fresh.autoLang = false;
    fresh.name = prev.name;
    fresh.place = prev.place;
    fresh.region = prev.region;
    fresh.regionKnown = prev.regionKnown;
    for (const f of ["inOdisha", "bpl", "monthlyIncome"] as const) if (prev.facts[f]?.confirmed) fresh.facts[f] = prev.facts[f];
    setSession(fresh);
    setSectorTab(target);
    setHeard(null);
    setAgentReply(null);
    setDocState({});
    setStatus("idle");
    history.current = [];
    setThread([]);
    followUp.current = false;
    setStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    say(T.askNeed[fresh.lang]);
  }

  /** Home screen with the same sector open; name, state, language and household facts are kept. */
  function goHome() {
    const s = sessionRef.current;
    startOtherSector(s.topic?.sector ?? sectorOf(s.needs) ?? sectorTab);
  }

  /** One step back: a scheme card goes to that sector's schemes; anything else goes home. */
  function goBack() {
    const s = sessionRef.current;
    const st = nextStep(s);
    if (st.kind === "topic" && s.topic?.scheme) {
      cue("tap");
      runId.current++;
      stopSpeaking();
      stopListening();
      const next: Session = { ...s, topic: { sector: s.topic.sector } };
      setSession(next);
      setHeard(null);
      setAgentReply(null);
      setStatus("idle");
      say(promptFor(next, nextStep(next)));
      return;
    }
    if (st.kind === "need" && !summary) return;
    goHome();
  }

  /** The on-screen back button and "वापस जाओ" use the browser history, so the phone's Back key agrees with them. */
  function navBack() {
    if (typeof window !== "undefined" && (window.history.state as { sahayak?: string } | null)?.sahayak) window.history.back();
    else goBack();
  }

  function openScan() {
    cue("tap");
    runId.current++;
    stopListening();
    stopSpeaking();
    voiceMode.current = false;
    demo.current = null;
    setStatus("idle");
    setShowScan(true);
  }

  function onScanDone(result: { scan: ScanFacts; whose: "beneficiary" | "caregiver" } | null) {
    setShowScan(false);
    stopSpeaking();
    if (!result) return;
    const s = applyScan(sessionRef.current, result.scan, result.whose);
    setSession(s);
    setStarted(true);
    setHint(null);
    const st = nextStep(s);
    const hello = pick(s.lang)(`नमस्ते ${s.name ?? ""} जी!`, `Namaste ${s.name ?? ""}!`, `ନମସ୍କାର ${s.name ?? ""}!`);
    say(`${hello} ${st.kind === "done" ? "" : promptFor(s, st)}`.trim());
  }

  function setLang(l: Lang) {
    cue("tap");
    setSession({ ...sessionRef.current, lang: l, autoLang: false });
  }

  function toggleDoc(id: string) {
    cue("tap");
    setDocState((d) => ({ ...d, [id]: d[id] === undefined ? true : d[id] === true ? false : undefined }));
  }

  function submitTyped(e: React.FormEvent) {
    e.preventDefault();
    const t = typed.trim();
    if (!t) return;
    setTyped("");
    voiceMode.current = false;
    followUp.current = false;
    handle({ type: "text", text: t });
  }

  /** Read something on the screen aloud, outside the conversation. */
  const speakNow = (text: string) => void say(text, { record: false });

  const tap = (input: Input) => {
    cue("tap");
    demo.current = null;
    handle(input);
  };

  // ------------------------------------------------------------ render

  const statusText = STATUS_TEXT[status === "listening" && !micOpen ? "opening" : status][hi ? 0 : lang === "or" ? 2 : 1];
  const appQuestion = step.kind === "done" || (step.kind === "topic" && session.topic?.scheme) ? "" : step.kind === "need" && !started ? "" : promptFor(session, step);
  // The agent's reply replaces the fixed question while it still belongs to the current step.
  const currentQuestion = agentReply && agentReply.key === stepKeyOf(session) ? agentReply.text : appQuestion;

  // Questions and answers on the results screen and on a scheme screen.
  const askSection = (
          <section className="no-print mt-3 flex flex-col gap-2" aria-label={L("सवाल पूछिए", "Ask a question", "ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ")}>
            {session.about && (
              <p className="text-center text-sm font-semibold text-ink-soft">
                👤 {L("किसके लिए", "For", "କାହା ପାଇଁ")}: {relationLabel(session.about, lang)}
              </p>
            )}
            {thread.map((m, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="pop-in ml-10 self-end rounded-[22px] rounded-tr-md bg-white px-4 py-2.5 text-[17px] font-semibold text-ink shadow-sm">{m.q}</div>
                <div className="pop-in flex items-start gap-3">
                  <img src="/illustrations/helper.svg" alt="" className="h-11 w-11 shrink-0 rounded-full bg-tile-peach object-cover" />
                  <div className="flex-1 rounded-[22px] rounded-tl-md bg-ink px-4 py-3 text-[18px] font-semibold leading-snug text-white shadow-lg">
                    {m.a}
                    {m.sources.length > 0 && (
                      <span className="mt-1.5 flex flex-wrap gap-1.5">
                        {m.sources.map((src) => (
                          <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs underline">
                            📄 {src.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                          </a>
                        ))}
                      </span>
                    )}
                    {i === thread.length - 1 && (
                      <button onClick={() => say(m.a, { record: false })} className="ml-1 align-middle text-base opacity-80" aria-label={L("फिर से सुनें", "Listen again", "ପୁଣି ଶୁଣନ୍ତୁ")}>
                        🔊
                      </button>
                    )}
                  </div>
                </div>
                {!!m.papers?.length && (
                  <div className="pop-in rounded-[22px] bg-white p-2.5 shadow-sm sm:ml-14">
                    <DocTiles tiles={m.papers} lang={lang} onSpeak={speakNow} />
                  </div>
                )}
              </div>
            ))}
            {session.pending && (
              <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={L("राज्य चुनिए", "Choose the state", "ରାଜ୍ୟ ବାଛନ୍ତୁ")}>
                {REGIONS.map((r) => (
                  <button key={r.id} onClick={() => (cue("tap"), handle({ type: "text", text: r[lang] }))} className="press rounded-full bg-saffron px-4 py-2.5 text-[17px] font-bold text-white shadow-sm">
                    📍 {r[lang]}
                  </button>
                ))}
              </div>
            )}
            <span id="thread-end" aria-hidden />
            {(() => {
              const asked = thread.map((m) => m.q);
              const next = session.topic && step.kind === "topic"
                ? cardQuestions(catalog?.schemes.find((x) => x.id === session.topic?.scheme), session.topic.sector, lang).filter((q) => !asked.includes(q))
                : followUps(session.needs, lang, asked);
              return next.length > 0 && status !== "thinking" && !session.pending ? (
                <div className="flex flex-col gap-1.5">
                  <p className="text-center text-sm font-semibold text-ink-soft">{L("लोग अक्सर यह भी पूछते हैं", "People often ask", "ଲୋକେ ପ୍ରାୟତଃ ପଚାରନ୍ତି")}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {next.map((q) => (
                      <button
                        key={q}
                        onClick={() => {
                          cue("tap");
                          voiceMode.current = false;
                          followUp.current = false;
                          handle({ type: "text", text: q });
                        }}
                        className="press rounded-full border-2 border-saffron/40 bg-white px-3.5 py-2 text-[16px] font-bold text-ink shadow-sm"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null;
            })()}
            <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (status === "listening") {
                  cue("tap");
                  finishListening(); // send what was said
                  return;
                }
                cue("tap");
                voiceMode.current = true;
                followUp.current = true; // keep listening after each answer until the person goes quiet
                startListening({ asked: true });
              }}
              className={`press flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-[17px] font-bold shadow-md ${status === "listening" ? "bg-coral text-white" : "bg-white text-ink"}`}
            >
              <span aria-hidden>{status === "listening" ? "●" : "🎤"}</span>
              {status === "listening"
                ? L("सुन रही हूँ…", "Listening…", "ଶୁଣୁଛି…")
                : status === "thinking"
                  ? L("देख रही हूँ…", "Checking…", "ଦେଖୁଛି…")
                  : thread.length
                    ? L("और पूछिए — जैसे \"इसके बारे में और बताइए\"", "Ask more — e.g. \"tell me more about this\"", "ଆହୁରି ପଚାରନ୍ତୁ — ଯେପରି \"ଏହା ବିଷୟରେ ଆହୁରି କୁହନ୍ତୁ\"")
                    : L("और कुछ पूछना है? दबाकर पूछिए", "Anything else? Tap and ask", "ଆଉ କିଛି ପଚାରିବେ? ଦବାଇ ପଚାରନ୍ତୁ")}
            </button>
            {status !== "idle" && (
              <button type="button" onClick={cancelMic} aria-label={L("बंद करें", "Stop", "ବନ୍ଦ କରନ୍ତୁ")} className="press grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-coral/40 bg-white text-[20px] font-bold text-coral shadow-md">
                <span aria-hidden>✕</span>
              </button>
            )}
            </div>
            <form onSubmit={submitTyped} className="flex gap-2">
              <input
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                className="flex-1 rounded-2xl border-2 border-cream-2 bg-white px-4 py-2.5 text-[16px] outline-none focus:border-saffron"
                placeholder={L("या यहाँ लिखकर पूछिए…", "…or type your question", "…କିମ୍ବା ଏଠାରେ ଲେଖି ପଚାରନ୍ତୁ")}
                aria-label={L("सवाल लिखिए", "Type a question", "ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ")}
              />
              <button className="press rounded-2xl bg-gradient-to-r from-saffron to-coral px-4 text-[16px] font-bold text-white">{L("पूछें", "Ask", "ପଚାରନ୍ତୁ")}</button>
            </form>
          </section>
  );

  return (
    <div className="relative mx-auto flex min-h-dvh max-w-md flex-col overflow-x-hidden md:max-w-2xl lg:max-w-6xl lg:px-6">
      {/* Header */}
      <header className="no-print flex items-center gap-2 px-4 pt-4">
        <Logo size={40} />
        <div className="min-w-0 flex-1 leading-tight">
          <h1 className="text-[20px] font-bold text-ink">{L("सहायक सेतु", "Sahayak Setu", "ସହାୟକ ସେତୁ")}</h1>
          <p className="text-[12px] leading-tight text-ink-soft">{L("आपकी आवाज़, आपका अधिकार", "Your voice, your right", "ଆପଣଙ୍କ ସ୍ୱର, ଆପଣଙ୍କ ଅଧିକାର")}</p>
        </div>
        <button
          onClick={() => {
            cue("tap");
            setShowLangs((v) => !v);
          }}
          className={`press h-9 rounded-full px-2.5 text-sm font-bold shadow-sm ${showLangs ? "bg-ink text-white" : "bg-white/80"}`}
          aria-label="Change language / भाषा / ଭାଷା"
          aria-expanded={showLangs}
        >
          🗣 {LANG_LABEL[lang]}
        </button>
        <button
          onClick={() => {
            cue("tap");
            slowRef.current = !slowRef.current;
            setSlow(slowRef.current);
          }}
          className={`press grid h-9 w-9 place-items-center rounded-full text-base shadow-sm ${slow ? "bg-ink text-white" : "bg-white/80"}`}
          aria-pressed={slow}
          aria-label={L("धीरे बोलें", "Speak slowly", "ଧୀରେ କୁହନ୍ତୁ")}
        >
          🐢
        </button>
        <button onClick={restart} className="press grid h-9 w-9 place-items-center rounded-full bg-white/80 text-base shadow-sm" aria-label={L("फिर से शुरू", "Start over", "ପୁଣି ଆରମ୍ଭ")}>
          ↺
        </button>
      </header>

      {showLangs && (
        <div className="no-print relative z-20 mx-4 mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Language">
          {LANGS.map((l, i) => (
            <button
              key={l}
              role="radio"
              aria-checked={l === lang}
              onClick={() => {
                setLang(l);
                setShowLangs(false);
              }}
              className={`press pop-in rounded-2xl py-3 text-[18px] font-bold shadow-sm ${l === lang ? "bg-gradient-to-r from-saffron to-coral text-white" : "bg-white text-ink"}`}
              style={{ animationDelay: `${i * 40}ms` }}
              lang={l}
            >
              {LANG_LABEL[l]}
            </button>
          ))}
        </div>
      )}

      {screen !== "home" && (
        <nav className="no-print relative z-20 mx-4 mt-2 flex items-center gap-2" aria-label={L("आप कहाँ हैं", "Where you are", "ଆପଣ କେଉଁଠି ଅଛନ୍ତି")}>
          <button onClick={() => { cue("tap"); navBack(); }} className="press flex h-10 shrink-0 items-center gap-1 rounded-full bg-white px-3 text-[16px] font-bold text-ink shadow-sm">
            <span aria-hidden>‹</span> {L("वापस", "Back", "ପଛକୁ")}
          </button>
          <ol className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto whitespace-nowrap text-[14px] font-semibold text-ink-soft">
            <li>
              <button onClick={goHome} className="press rounded-full px-2 py-1 underline-offset-2 hover:underline" aria-label={L("मुख्य पेज", "Home", "ମୁଖ୍ୟ ପୃଷ୍ଠା")}>
                🏠
              </button>
            </li>
            {(() => {
              const sector = session.topic?.sector ?? sectorOf(session.needs);
              const tab = SECTOR_TABS.find((t) => t.id === sector);
              const card = session.topic?.scheme ? catalog?.schemes.find((x) => x.id === session.topic?.scheme) : undefined;
              const need = !session.topic && session.needs[0] ? NEED_TILES.find((n) => n.id === session.needs[0]) : undefined;
              const items: { label: string; onClick?: () => void }[] = [];
              if (tab) items.push({ label: L(tab.hi, tab.en, tab.or), onClick: card ? navBack : undefined });
              if (card) items.push({ label: card.name[lang] || card.name.en });
              if (need) items.push({ label: L(need.hi, need.en, need.or) });
              return items.map((it, i) => (
                <li key={i} className="flex min-w-0 items-center gap-1">
                  <span aria-hidden>›</span>
                  {it.onClick ? (
                    <button onClick={() => { cue("tap"); it.onClick!(); }} className="press truncate rounded-full px-1.5 py-1 underline underline-offset-2">
                      {it.label}
                    </button>
                  ) : (
                    <span className="truncate px-1 text-ink" aria-current="page">{it.label}</span>
                  )}
                </li>
              ));
            })()}
          </ol>
        </nav>
      )}

      <main className="relative z-10 flex flex-1 flex-col px-4 pb-40">
        {urgent && (
          <section className="rise-in mx-auto mt-4 w-full max-w-xl rounded-[28px] bg-white p-4 shadow-lg" role="alert">
            <p className="text-[19px] font-semibold leading-snug text-ink">{URGENT_HELP[urgent].say[lang].replace(/(\d) (?=\d)/g, "$1")}</p>
            <div className="mt-3 flex flex-col gap-2">
              {URGENT_HELP[urgent].calls.map((c) => (
                <a key={c.number} href={`tel:${c.number}`} className="press flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white">
                  <span aria-hidden className="text-[24px]">📞</span>
                  <span className="text-[24px] font-extrabold">{c.number}</span>
                  <span className="text-[17px] font-semibold">{c.label[lang]}</span>
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                cue("tap");
                runId.current++;
                stopSpeaking();
                setStatus("idle");
                setUrgent(null);
              }}
              className="press mt-3 w-full rounded-full bg-cream-2 px-4 py-2.5 text-[16px] font-bold text-ink"
            >
              {L("बंद करें", "Close", "ବନ୍ଦ କରନ୍ତୁ")}
            </button>
          </section>
        )}
        {summary ? (
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-start lg:gap-10">
          {agentOn && <div className="lg:sticky lg:top-4 lg:order-2">{askSection}</div>}
          <div className="lg:order-1">
          <ResultsPanel
            summary={summary}
            lang={lang}
            docState={docState}
            onToggleDoc={toggleDoc}
            onSetDoc={(id, v) => setDocState((d) => ({ ...d, [id]: v }))}
            sector={sectorOf(session.needs)}
            onOtherSector={startOtherSector}
            udidBand={session.facts.disabilityPercent?.confirmed ? udidBand(session.facts.disabilityPercent.value as number | [number, number]) : undefined}
            onSpeak={(t) => {
              cue("tap");
              say(t, { record: false });
            }}
            onNearby={(k) => (cue("tap"), (voiceMode.current = false), void openNearby(k))}
            onRestart={restart}
            speaking={status === "speaking"}
          />
          </div>
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-10">
            <div className="lg:col-start-1 lg:row-start-1">
            {/* Greeting or the current question */}
            {home ? (
              <section className="rise-in mt-4 text-center">
                <p className="text-[36px] font-extrabold leading-none text-ink [@media(min-height:800px)]:text-[44px]">
                  <span className="mr-2 text-saffron">›</span>
                  {session.name ? L(`नमस्ते ${session.name} जी!`, `Namaste ${session.name}!`, `ନମସ୍କାର ${session.name}!`) : L("नमस्ते!", "Namaste!", "ନମସ୍କାର!")}
                  <span className="ml-2 text-saffron">‹</span>
                </p>
                <p className="mx-auto mt-2 max-w-xs text-[19px] font-semibold leading-snug text-ink [@media(min-height:800px)]:text-[22px]">
                  {L("मैं आपकी मदद के लिए यहाँ हूँ। बोलिए या तस्वीर दबाइए।", "I'm here to help. Speak, or tap a picture.", "ମୁଁ ଆପଣଙ୍କ ସାହାଯ୍ୟ ପାଇଁ ଅଛି। କୁହନ୍ତୁ ବା ଛବି ଦବାନ୍ତୁ।")}
                </p>
              </section>
            ) : null}

            {/* Orb */}
            <div ref={orbRef} className="mt-2 flex flex-col items-center">
              <div className="relative flex w-full justify-center">
                <Orb status={status} level={level} size={home && !shortScreen ? "lg" : "md"} onClick={onOrb} onPressStart={onPressStart} onPressEnd={onPressEnd} label={statusText} />
                {status !== "idle" && (
                  <button
                    type="button"
                    onClick={cancelMic}
                    aria-label={L("बंद करें", "Stop", "ବନ୍ଦ କରନ୍ତୁ")}
                    className="press pop-in absolute top-1/2 -mt-6 grid h-12 w-12 place-items-center rounded-full border-2 border-coral/40 bg-white text-[20px] font-bold text-coral shadow-md"
                    style={{ left: `min(calc(50% + ${home && !shortScreen ? 112 : 88}px), calc(100% - 48px))` }}
                  >
                    <span aria-hidden>✕</span>
                  </button>
                )}
              </div>
              <p className="-mt-4 text-[19px] font-bold text-ink" aria-live="polite">
                {canListen || status !== "idle" ? statusText : L("लिखकर या बटन से बताइए", "Type or tap to answer", "ଲେଖି ବା ବଟନରେ ଜଣାନ୍ତୁ")}
              </p>
              {(sarvamOn || agentOn) && <p className="text-xs text-ink-soft">{[sarvamOn && "Sarvam AI", agentOn && "Gemini"].filter(Boolean).join(" · ")}</p>}
              {canListen && (
                <button
                  onClick={() => {
                    cue("tap");
                    extendedTime.current = !extendedTime.current;
                    setMoreTime(extendedTime.current);
                  }}
                  aria-pressed={moreTime}
                  className={`press mt-2 rounded-full px-3.5 py-1.5 text-[14px] font-semibold shadow-sm ${moreTime ? "bg-ink text-white" : "bg-white/80 text-ink-soft"}`}
                >
                  ⏳ {moreTime ? L("आराम से बोलिए — मैं रुकी हूँ", "Take your time — I'm waiting", "ଆରାମରେ କୁହନ୍ତୁ — ମୁଁ ଅପେକ୍ଷା କରୁଛି") : L("मुझे बोलने में ज़्यादा समय चाहिए", "I need more time to speak", "ମୋତେ କହିବାକୁ ଅଧିକ ସମୟ ଦରକାର")}
                </button>
              )}
            </div>

            {hint && (
              <p key={shakeKey} className="shake mt-3 rounded-2xl bg-coral/10 px-4 py-2 text-center text-[17px] font-semibold text-coral" role="status">
                {hint}
              </p>
            )}

            {/* What they said stays under the mic: the mic keeps its place while the words come in. */}
            {heard && (
                  <div className={`mt-4 rounded-[28px] bg-white px-4 py-3 shadow-[0_8px_30px_-12px_rgba(122,90,69,0.35)] ${heard.live ? "" : "pop-in"}`}>
                    <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
                      <span className="text-coral" aria-hidden>
                        {heard.live ? "●" : "🗣"}
                      </span>
                      {heard.demo ? "DEMO · " : ""}
                      {L("आपने कहा", "You said", "ଆପଣ କହିଲେ")}
                    </div>
                    <p
                      ref={(el) => {
                        if (el && heard.live) el.scrollTop = el.scrollHeight; // long speech: the newest words stay in view
                      }}
                      className={`mt-1 flex flex-wrap gap-1.5 ${heard.live ? "max-h-[124px] overflow-y-auto" : ""}`}
                    >
                      {heard.text.split(/\s+/).map((w, i) => (
                        <span
                          key={`${i}-${w}`}
                          className={`word-in rounded-full px-3 py-1 text-[17px] font-semibold ${isKeyword(w) ? "bg-gradient-to-r from-saffron to-coral text-white" : "bg-cream-2 text-ink"}`}
                          style={{ animationDelay: `${heard.live ? 0 : i * 60}ms` }}
                        >
                          {w}
                        </span>
                      ))}
                    </p>
                  </div>
                )}

            {!home && (
              <section className="mt-4 flex flex-col gap-3">
                {currentQuestion && (
                  <div key={currentQuestion} className="rise-in flex items-start gap-3">
                    <img src="/illustrations/helper.svg" alt="" className="h-12 w-12 shrink-0 rounded-full bg-tile-peach object-cover" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
                    <button
                      onClick={() => {
                        cue("tap");
                        say(currentQuestion, { record: false });
                      }}
                      className="press flex-1 rounded-[24px] rounded-tl-md bg-ink px-4 py-3 text-left text-[21px] font-semibold leading-snug text-white shadow-lg"
                    >
                      {currentQuestion} <span aria-hidden className="ml-1 opacity-70">🔊</span>
                    </button>
                  </div>
                )}
                {currentQuestion && agentReply && agentReply.text === currentQuestion && !!agentReply.suggest?.length && catalog && (
                  <div className="pop-in ml-[60px] flex flex-wrap gap-2" aria-label={L("योजनाएँ", "Schemes", "ଯୋଜନା")}>
                    {agentReply.suggest
                      .map((id) => catalog.schemes.find((x) => x.id === id))
                      .filter((x): x is NonNullable<typeof x> => !!x)
                      .map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSectorTab(c.sector);
                            tap({ type: "topic", sector: c.sector, scheme: c.id });
                          }}
                          className="press rounded-full bg-white px-3.5 py-2 text-left text-[15px] font-bold text-ink shadow-sm"
                        >
                          {c.name[lang] || c.name.en} ›
                        </button>
                      ))}
                  </div>
                )}
                {currentQuestion && agentReply && agentReply.text === currentQuestion && !!agentReply.papers?.length && (
                  <div className="pop-in rounded-[22px] bg-white p-2.5 shadow-sm sm:ml-[60px]">
                    <DocTiles tiles={agentReply.papers} lang={lang} onSpeak={speakNow} />
                  </div>
                )}
                {currentQuestion && agentReply && agentReply.text === currentQuestion && agentReply.sources.length > 0 && (
                  <p className="pop-in -mt-1 ml-[60px] flex flex-wrap gap-1.5 text-xs">
                    {agentReply.sources.map((src) => (
                      <a key={src.title} href={src.url} target="_blank" rel="noreferrer" className="rounded-full bg-white/80 px-2.5 py-1 font-semibold text-ink-soft underline shadow-sm">
                        📄 {L("सरकारी स्रोत", "Official source", "ସରକାରୀ ଉତ୍ସ")} · {src.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]}
                      </a>
                    ))}
                  </p>
                )}
              </section>
            )}

            </div>

            {/* Tap answers */}
            <div className="no-print mt-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-6">
              {step.kind === "need" && (
                <SectorGrid
                  lang={lang}
                  tiles={SECTOR_TABS}
                  selected={sectorTab}
                  onPick={(id) => {
                    cue("tap");
                    setSectorTab(id);
                  }}
                />
              )}
              {step.kind === "need" && isOpenSector(sectorTab) && (
                <SchemeTiles
                  lang={lang}
                  cards={cardsFor(catalog, sectorTab, session.region ?? defaultRegion(session))}
                  onPick={(id) => tap({ type: "topic", sector: sectorTab, scheme: id })}
                />
              )}
              {step.kind === "topic" && session.topic && (
                <>
                  <TopicPanel
                    lang={lang}
                    sector={session.topic.sector}
                    scheme={session.topic.scheme}
                    region={session.region ?? defaultRegion(session)}
                    catalog={catalog}
                    onPick={(id) => tap({ type: "topic", sector: session.topic!.sector, scheme: id })}
                    onRegion={(r) => {
                      cue("tap");
                      const name = REGIONS.find((x) => x.id === r);
                      // Answering "which state?" by tapping it in the list: the kept question is answered now.
                      if (sessionRef.current.pending && name) return handle({ type: "text", text: name[lang] });
                      setSession({ ...sessionRef.current, region: r, regionKnown: true });
                    }}
                    onSay={speakNow}
                    onSpeakCard={(card) => {
                      cue("tap");
                      say(cardSpeech(card, lang), { record: false });
                    }}
                    onNearby={(k) => (cue("tap"), (voiceMode.current = false), void openNearby(k))}
                  />
                  <div className="mt-3">{askSection}</div>
                </>
              )}
              {step.kind === "need" && !isOpenSector(sectorTab) && (
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {NEED_TILES.filter((c) => c.sector === sectorTab).map((c, i) => (
                    <button
                      key={c.id}
                      onClick={() => tap({ type: "need", need: c.id })}
                      className={`press rise-in relative flex flex-col items-start overflow-hidden rounded-[26px] ${c.bg} p-3 pb-3 text-left shadow-[0_10px_24px_-14px_rgba(122,90,69,0.5)]`}
                      style={{ animationDelay: `${120 + i * 70}ms` }}
                    >
                      {c.img ? (
                        <img src={c.img} alt="" className="float mx-auto h-20 w-20 object-contain" style={{ animationDelay: `${i * 0.4}s` }} />
                      ) : (
                        <span className="float mx-auto grid h-20 w-20 place-items-center text-[56px]" style={{ animationDelay: `${i * 0.4}s` }} aria-hidden>
                          {c.emoji}
                        </span>
                      )}
                      <span className="mt-1 pr-8 text-[18px] font-bold leading-tight text-ink">{L(c.hi, c.en, c.or)}</span>
                      <span className="pr-8 text-[13px] leading-tight text-ink-soft">{L(c.sub_hi, c.sub_en, c.sub_or)}</span>
                      <span className={`absolute bottom-3 right-3 grid h-7 w-7 place-items-center rounded-full ${c.dot} text-sm font-bold text-white`} aria-hidden>
                        ›
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {((step.kind === "need" && !session.name) || (step.kind === "ask" && step.field === "age")) && (
                <button
                  onClick={openScan}
                  className="press rise-in mx-auto mt-3 flex w-full items-center gap-3 rounded-[22px] border-2 border-dashed border-saffron/50 bg-white/70 px-4 py-2.5 text-left shadow-sm"
                  style={{ animationDelay: "420ms" }}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tile-yellow text-xl" aria-hidden>
                    📷
                  </span>
                  <span className="flex-1 leading-tight">
                    <span className="block text-[17px] font-bold text-ink">{L("आधार QR से जल्दी", "Quick start with Aadhaar QR", "ଆଧାର QR ରେ ଶୀଘ୍ର")}</span>
                    <span className="block text-[13px] text-ink-soft">{L("ज़रूरी नहीं · कुछ सेव नहीं होता", "Optional · nothing is saved", "ବାଧ୍ୟତାମୂଳକ ନୁହେଁ · କିଛି ସେଭ୍ ହୁଏ ନାହିଁ")}</span>
                  </span>
                </button>
              )}

              {step.kind === "ask" && FIELDS[step.field] && (
                <div className="grid grid-cols-2 gap-2.5">
                  {FIELDS[step.field]!.choices.map((c, i) => (
                    <button
                      key={c.id}
                      onClick={() => tap({ type: "choice", choice: c })}
                      className={`press pop-in flex items-center gap-2 rounded-[20px] bg-white px-3 py-3.5 text-left text-[17px] font-semibold text-ink shadow-[0_6px_18px_-10px_rgba(122,90,69,0.5)] ${c.value === undefined ? "col-span-2 justify-center bg-white/60" : ""}`}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <span className="text-2xl" aria-hidden>
                        {c.icon}
                      </span>
                      <span>{L(c.hi, c.en, c.or)}</span>
                    </button>
                  ))}
                </div>
              )}

              {step.kind === "confirm" && (
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => tap({ type: "confirm", yes: true })} className="press pop-in rounded-[24px] bg-leaf py-4 text-[24px] font-bold text-white shadow-lg">
                    ✓ {L("हाँ, सही", "Yes", "ହଁ, ଠିକ୍")}
                  </button>
                  <button onClick={() => tap({ type: "confirm", yes: false })} className="press pop-in rounded-[24px] bg-white py-4 text-[24px] font-bold text-ink shadow-lg" style={{ animationDelay: "60ms" }}>
                    ✕ {L("नहीं", "No", "ନାହିଁ")}
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-start-1 lg:row-start-2">
            {/* What I understood */}
            {chips.length > 0 && (
              <section className="mt-5" aria-label={L("मैंने यह समझा", "What I understood", "ମୁଁ ଏହା ବୁଝିଲି")}>
                <p className="mb-2 text-sm font-semibold text-ink-soft">{L("मैंने यह समझा", "What I understood", "ମୁଁ ଏହା ବୁଝିଲି")}</p>
                <div className="flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <span
                      key={c.key + c.label}
                      className={`pop-in inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-[16px] font-semibold ${c.confirmed ? "bg-leaf-soft text-ink" : "border-2 border-dashed border-saffron bg-white text-ink"}`}
                    >
                      <span aria-hidden>{c.icon}</span>
                      {c.label}
                      {!c.confirmed && <span className="text-saffron">?</span>}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Progress */}
            {prog.total > 0 && (
              <div className="mt-5 flex items-center justify-center gap-2" aria-label={`${prog.done}/${prog.total}`}>
                {Array.from({ length: prog.total + 1 }).map((_, i) => (
                  <span key={i} className={`h-2.5 rounded-full transition-all duration-500 ${i < prog.done ? "w-2.5 bg-leaf" : i === prog.done ? "w-7 bg-saffron" : "w-2.5 bg-ink/15"}`} />
                ))}
              </div>
            )}

            </div>
            <div className="lg:col-start-1 lg:row-start-3">
            {/* Typing + demo */}
            <div className="no-print mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => setShowText((v) => !v)}
                className="press rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-ink-soft shadow-sm"
              >
                ⌨ {L("लिखकर बताएँ", "Type instead", "ଲେଖି ଜଣାନ୍ତୁ")}
              </button>
              <button onClick={() => setShowDemo((v) => !v)} className="press rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-ink-soft shadow-sm">
                ▶ Demo
              </button>
            </div>
            {showDemo && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {demoData.journeys.map((j, i) => (
                  <button key={j.id} onClick={() => runDemo(i)} className="press pop-in rounded-full border-2 border-saffron/40 bg-white px-3 py-1.5 text-sm font-semibold">
                    ▶ {L(j.title_hi, j.title_en, j.title_or)}
                  </button>
                ))}
              </div>
            )}
            {showText && (
              <form onSubmit={submitTyped} className="mt-3 flex gap-2">
                <input
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  className="flex-1 rounded-2xl border-2 border-cream-2 bg-white px-4 py-3 text-lg outline-none focus:border-saffron"
                  placeholder={L("यहाँ लिखिए…", "Type here…", "ଏଠାରେ ଲେଖନ୍ତୁ…")}
                  aria-label={L("जवाब लिखिए", "Type your answer", "ଉତ୍ତର ଲେଖନ୍ତୁ")}
                />
                <button className="press rounded-2xl bg-gradient-to-r from-saffron to-coral px-5 text-lg font-bold text-white">{L("भेजें", "Send", "ପଠାନ୍ତୁ")}</button>
              </form>
            )}
            <p className="mt-4 text-center text-xs text-ink-soft">🔒 {T.privacy[lang]}</p>
            <p className="mt-1 text-center text-[11px] text-ink-soft">👨‍👩‍👧 {T.adults[lang]}</p>
            {agentOn && (
              <p className="mt-1 text-center text-[11px] text-ink-soft">
                🤖 {L("बोली गई बात समझने के लिए Google Gemini AI को भेजी जाती है", "What you say is sent to Google Gemini AI to understand it", "ଆପଣ କହିଥିବା କଥା ବୁଝିବା ପାଇଁ Google Gemini AI କୁ ପଠାଯାଏ")}
              </p>
            )}
            </div>
          </div>
        )}
        {bubble && <span className="sr-only" aria-live="polite">{bubble}</span>}
      </main>

      {!summary && !orbVisible && status !== "idle" && (
        <button
          type="button"
          onClick={cancelMic}
          aria-label={L("बंद करें", "Stop", "ବନ୍ଦ କରନ୍ତୁ")}
          className="press no-print fixed bottom-7 right-24 z-30 grid h-12 w-12 place-items-center rounded-full border-2 border-coral/40 bg-white text-[20px] font-bold text-coral shadow-lg lg:hidden"
        >
          <span aria-hidden>✕</span>
        </button>
      )}
      {!summary && !orbVisible && (canListen || status !== "idle") && (
        <button
          type="button"
          onClick={onOrb}
          aria-label={statusText}
          className={`press no-print fixed bottom-5 right-5 z-30 grid h-16 w-16 place-items-center rounded-full text-2xl text-white shadow-[0_12px_28px_-8px_rgba(255,90,60,0.8)] lg:hidden ${status === "listening" ? "bg-coral" : "bg-gradient-to-br from-saffron to-coral"}`}
        >
          <span aria-hidden>{status === "listening" ? "●" : status === "speaking" ? "🔊" : status === "thinking" ? "…" : "🎤"}</span>
        </button>
      )}

      {near && (
        <NearbySheet
          lang={lang}
          kinds={near.kinds}
          kind={near.kind}
          note={near.note ?? null}
          finding={!!near.finding}
          onKind={(kind) => setNear({ ...near, kind, note: undefined })}
          place={myPlace}
          onPlace={(p) => {
            runId.current++;
            stopSpeaking();
            stopListening();
            setStatus("idle");
            voiceMode.current = false;
            setNear({ ...near, note: undefined });
            setMyPlace(p);
          }}
          onPlaceText={(t) => {
            cue("tap");
            voiceMode.current = false;
            stopListening();
            void setPlaceFrom(hidePrivateNumbers(t));
          }}
          listening={status === "listening"}
          heard={heard?.live ? heard.text : undefined}
          onMic={canListen ? onOrb : undefined}
          onSay={speakNow}
          onClose={() => {
            cue("tap");
            runId.current++;
            stopSpeaking();
            stopListening();
            voiceMode.current = false;
            setHeard((h) => (h?.live ? null : h));
            setStatus("idle");
            setNear(null);
          }}
        />
      )}

      {showConsent && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 backdrop-blur-sm" role="dialog" aria-modal aria-label={L("आवाज़ की अनुमति", "Voice permission", "ସ୍ୱର ଅନୁମତି")}>
          <div className="rise-in w-full max-w-md rounded-t-[34px] bg-cream px-5 pb-8 pt-6 text-center shadow-2xl">
            <p className="text-[40px]" aria-hidden>
              🎤
            </p>
            <p className="mx-auto mt-1 max-w-sm text-[18px] font-semibold leading-snug text-ink">{T.consent[lang]}</p>
            <div className="mt-5 grid gap-3">
              <button onClick={() => onConsent(true)} className="press rounded-[24px] bg-gradient-to-r from-saffron to-coral py-4 text-[20px] font-bold text-white shadow-lg">
                🎤 {L("ठीक है, बोलकर बताऊँगा", "Okay, I'll speak", "ଠିକ୍ ଅଛି, କହି ଜଣାଇବି")}
              </button>
              <button onClick={() => onConsent(false)} className="press rounded-[24px] bg-white py-3.5 text-[18px] font-bold text-ink shadow-md">
                👆 {L("नहीं, बटन से बताऊँगा", "No, I'll use buttons", "ନା, ବଟନରେ ଜଣାଇବି")}
              </button>
            </div>
          </div>
        </div>
      )}

      {showScan && <AadhaarSheet lang={lang} demo={showDemo || isDemoUrl()} onSay={(t) => say(t, { record: false })} onDone={onScanDone} />}

      {/* Village landscape */}
      <img
        src="/illustrations/village.svg"
        alt=""
        aria-hidden
        className="no-print pointer-events-none fixed bottom-0 left-1/2 z-0 w-full max-w-md -translate-x-1/2 opacity-90 md:max-w-2xl lg:h-[30vh] lg:max-w-6xl lg:object-cover lg:object-bottom lg:opacity-60"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
    </div>
  );
}
