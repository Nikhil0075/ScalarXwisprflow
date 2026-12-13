# सहायक सेतु · Sahayak Setu

[![Watch the 3-minute demo on YouTube](docs/images/cover.jpg)](https://youtu.be/06bWaGR5GQk)

**▶ [Watch the demo (3 min)](https://youtu.be/06bWaGR5GQk)** · **🎤 [Try it live](https://sahayak-setu-six.vercel.app)** · **🔑 Runs with no API keys** · **Version 1.1.0** ([what changed](CHANGELOG.md))

**A voice-first guide to Indian government benefits**, for people who can't read forms, type, or find their way through English portals. It covers **18 kinds of help**. Two have a full spoken eligibility check: **persons with disabilities and their caregivers**, and **farmers, sharecroppers and farm labourers**. Sixteen more (pensions, health, ration, housing, women and children, workers, loans…) have **123 official scheme cards** you can ask about. More plug in the same way (see [Adding a scheme or sector](#adding-a-scheme-or-a-whole-sector)).

Open the link → tap the mic → speak in **Hindi, Hinglish, English or Odia (ଓଡ଼ିଆ)**. No signup, no login, no onboarding.

> *"Mera beta pandrah saal ka hai, chal nahi sakta, use wheelchair chahiye."*
>
> → 🟡 First get the disability certificate (UDID). It's free, at the district hospital.
> → 🟡 Wheelchair scheme (ADIP): possible once the certificate is made; full cost covered at your income.
> → 📄 Picture checklist of papers · 📍 Where to go · 🗣 What to say at the office · 🖨 Save/print

> *"Main UP se hoon. Vidhwa pension ke liye kaun se kaagaz chahiye?"*
>
> → Opens Uttar Pradesh's own widow pension card, not the national one
> → Reads out all 7 papers on the official list, with a sample picture of each
> → 📍 Where to go · 📞 helpline · 📄 the government page it came from

> *"Sitapur mein sabse nazdeeki aspatal kahan hai?"*
>
> → 📍 The nearest government hospitals and health centres, with distance and a button for the way

Built hands-free with **[Wispr Flow](https://wisprflow.ai)** for the Scaler × Wispr Flow *India Runs on Voice* hackathon.

---

## Contents

- [See it in action](#see-it-in-action)
- [Run it (no keys needed)](#run-it-no-keys-needed)
- [Architecture](#architecture)
  - [1. System overview](#1-system-overview)
  - [2. One spoken turn, end to end](#2-one-spoken-turn-end-to-end)
  - [3. Who handles a turn: rules, fast path or AI](#3-who-handles-a-turn-rules-fast-path-or-ai)
  - [4. Speech layer: listening and speaking](#4-speech-layer-listening-and-speaking)
  - [5. The AI agent and its guardrails](#5-the-ai-agent-and-its-guardrails)
  - [6. Conversation state machine](#6-conversation-state-machine)
  - [7. Rules engine](#7-rules-engine)
  - [8. Knowledge base: from official PDFs to answers](#8-knowledge-base-from-official-pdfs-to-answers)
  - [9. Aadhaar QR quick start (on the phone)](#9-aadhaar-qr-quick-start-on-the-phone)
  - [10. Privacy: what leaves the phone](#10-privacy-what-leaves-the-phone)
  - [11. Keyless by design: what works with which keys](#11-keyless-by-design-what-works-with-which-keys)
  - [Finding the nearest office](#finding-the-nearest-office)
  - [Adding a scheme or a whole sector](#adding-a-scheme-or-a-whole-sector)
- [Optional AI layers](#optional-ai-layers)
- [Schemes covered](#schemes-covered)
- [Safety](#safety)
- [Testing](#testing)
- [Project layout](#project-layout)
- [Design](#design)
- [Demo video source](#demo-video-source)
- [Limitations (honest)](#limitations-honest)

---

## See it in action

| Speak naturally | Results you can hear | A sample of every paper |
|:---:|:---:|:---:|
| <img src="docs/images/listening.jpg" width="250" alt="The app listening, showing the spoken Hindi words live under the mic"> | <img src="docs/images/results.jpg" width="250" alt="Result cards: first step UDID certificate, then the ADIP assistive devices scheme, each with an official source"> | <img src="docs/images/sample-paper.jpg" width="250" alt="A simplified sample passport photo stamped SAMPLE, with where to get it"> |
| Your words appear under the mic while you talk (Hindi, Hinglish, English, Odia). ✕ stops it. | Every result says *why*, links its official source and can be replayed. | Each paper has a stamped sample picture and "where to get it". |

| 18 kinds of help | The papers, as pictures | Danger comes first |
|:---:|:---:|:---:|
| <img src="docs/images/home.jpg" width="250" alt="Home screen: the mic, and below it a grid of picture tiles for disability, farming, pensions, health, ration, housing and workers"> | <img src="docs/images/state-papers.jpg" width="250" alt="Uttar Pradesh widow pension card: who gets it, seven papers each with a sample picture, where to go, helpline and official source"> | <img src="docs/images/urgent-help.jpg" width="250" alt="Help screen with call buttons for the 181 women's helpline and 112"> |
| Speak, or tap a picture. | The state's own card, with the full official list. | Someone in danger gets official helplines at once, with no AI and no questions. |

| Keep asking | Odia, for farmers | Honest when unsure |
|:---:|:---:|:---:|
| <img src="docs/images/follow-up.jpg" width="250" alt="A follow-up question answered in Hindi; the app remembers the help is for the brother"> | <img src="docs/images/odia-results.jpg" width="250" alt="Odia results for crop insurance PMFBY with what to say at the office"> | <img src="docs/images/honest-answer.jpg" width="250" alt="Asked how many days a certificate takes, the app says it depends on the hospital instead of inventing a number"> |
| It remembers who the help is for and answers from official sources. | A sharecropper hears, in Odia, which insurance and support they can claim. | Asked "how many days?", it says it depends, rather than invent a number. |

| Aadhaar QR quick start | Read back before use |
|:---:|:---:|
| <img src="docs/images/aadhaar-scan.jpg" width="250" alt="Scanning a fictional sample Aadhaar QR shown on a monitor"> | <img src="docs/images/aadhaar-readback.jpg" width="250" alt="Read-back: Ramesh, 45 years, Lucknow, Uttar Pradesh — is this right? Yes / No"> |
| Optional. Decoded on the phone; nothing saved. *(Fictional sample card.)* | Only first name, age and district, read back for a yes. |

---

## Run it (no keys needed)

**With Docker (one command):**

```bash
docker compose up --build
```

Open http://localhost:3000. No `.env`, no database, no account. (Checked on every push by the [Docker start check](.github/workflows/docker.yml).)

**Or with Node 22:**

```bash
npm install
npm run dev
```

To switch on the optional AI layers, copy `.env.example` to `.env` and fill in the keys. Docker Compose and Next.js both read it.

- **Demo mode:** tap ▶ next to the mic (or open `/?demo=1`) and pick a sample journey. It plays fictional sentences through the *same* logic as real speech.
- **Tests:** `npm test`. See [Testing](#testing).

Optional keys (`SARVAM_API_KEY`, `GEMINI_API_KEY`) switch on natural voice and the conversational agent. See [Optional AI layers](#optional-ai-layers).

---

## Architecture

Four ideas shape everything below:

1. **The phone runs the logic.** The state machine, Hindi/Odia number parser, rules engine and templates are plain TypeScript in the browser. With no server keys the whole app still works.
2. **The AI never decides who is eligible.** A deterministic rules engine built from official scheme rules decides. AI only *listens* (speech → facts) and *explains* (results → kind words), and code checks it on both sides.
3. **Every number is read back** ("उम्र: 45 साल — सही है?") before it is used.
4. **Nothing is stored.** No database, no accounts, no saved audio. The server is a thin, stateless proxy that holds the keys.

### 1. System overview

```mermaid
flowchart TB
    subgraph Phone["📱 Phone browser · Next.js single page"]
        direction TB
        UI["One-screen UI<br/>mic orb · live word chips · picture tiles<br/>Haan / Nahi buttons · result cards · doc samples"]
        SPEECH["Speech layer<br/>lib/speech"]
        ROUTER["Turn router<br/>safety · voice commands · question planner<br/>fast path · agent or local"]
        subgraph Core["Core logic · lib/core (pure TypeScript)"]
            SM["Session state machine<br/>session.ts"]
            NORM["Normaliser + extractor<br/>Hindi / Odia numbers, yes/no, land units"]
            RULES["Rules engine<br/>3-valued, deterministic"]
            TPL["Reviewed templates<br/>hi · en · or"]
        end
        AAD["Aadhaar Secure QR<br/>decode + verify on device"]
        ASSETS["Static assets<br/>177 pre-recorded clips · illustrations<br/>data/*.json rules · open-schemes.json cards"]
    end

    subgraph Server["☁️ Vercel functions · stateless, hold the keys"]
        CAP["/api/capabilities<br/>which keys exist"]
        STT["/api/stt<br/>record → upload"]
        LIVE["/api/stt-live<br/>WebSocket relay"]
        TTS["/api/tts · /api/tts/stream"]
        AGENT["/api/agent<br/>Google ADK agent"]
        SEARCH["/api/search<br/>official passages, no AI"]
        KB["Knowledge index<br/>BM25 + glossary · 8,235 passages"]
    end

    SARVAM["Sarvam AI<br/>Saaras STT (REST + realtime)<br/>Bulbul TTS"]
    GEMINI["Google Gemini via ADK<br/>API key, or Vertex AI in Mumbai"]
    RAG["Vertex AI RAG Engine<br/>optional, one store per sector"]
    GOV["Official portals<br/>links shown to the person"]

    UI <--> SPEECH
    UI --> ROUTER
    ROUTER --> SM
    SM --> NORM
    SM --> RULES --> TPL --> UI
    ASSETS --> RULES
    ASSETS --> SPEECH
    AAD --> SM
    UI --> CAP
    SPEECH --> STT & LIVE & TTS
    STT & LIVE & TTS --> SARVAM
    ROUTER --> AGENT
    ROUTER --> SEARCH --> KB
    AGENT --> KB
    AGENT -. "if set up" .-> RAG
    AGENT --> GEMINI
    AGENT -. "same rules engine and state machine" .-> RULES
    UI -. "source links" .-> GOV
```

The server never keeps a session. The phone sends its own session state with each agent turn and gets the updated state back.

### 2. One spoken turn, end to end

```mermaid
sequenceDiagram
    autonumber
    actor P as Person
    participant App as Phone app
    participant Relay as /api/stt-live
    participant S as Sarvam
    participant A as /api/agent (ADK)
    participant G as Gemini
    participant R as Rules engine

    P->>App: taps mic, speaks Hindi
    App->>Relay: 16 kHz PCM frames over WebSocket
    Relay->>S: realtime speech-to-text (key stays on server)
    S-->>App: partial words (shown live), then final text
    App->>App: hide long numbers · danger words? · voice command? · fake papers?
    App->>App: question planner: can the official card answer it? (skips AI)
    App->>App: fast path? (short clear answers skip AI)
    App->>App: plays a filler clip ("एक पल रुकिए…") so there is no dead air
    App->>A: { session, text, last turns }
    A->>G: instruction + tools
    G->>A: set_facts { age: 45 } (unconfirmed)
    G->>A: search_knowledge "certificate fees"
    A-->>G: official passages + source links
    A->>R: check_eligibility (only on confirmed facts)
    R-->>A: outcomes per scheme
    A->>A: script check + claim check (numbers must be backed)
    A-->>App: reply + new session + sources
    App->>App: appends its own next question (exact read-back wording)
    App->>S: /api/tts/stream
    S-->>P: speech starts while the rest is still generating
```

If anything fails (no key, timeout, quota, bad network), the same turn goes to the local parser instead; after two agent failures the session stays local.

### 3. Who handles a turn: rules, fast path or AI

**First, the checks that never use AI.** A tap or a demo line skips them and goes straight to the local flow.

```mermaid
flowchart TD
    IN["Speech or typing<br/>Aadhaar-length numbers hidden"] --> U{"Someone in danger?"}
    U -- yes --> HELP["Official helplines<br/>with call buttons"]
    U -- no --> CMD{"Voice command?<br/>'फिर से बोलिए'"}
    CMD -- yes --> RUN["Run the command"]
    CMD -- no --> FAKE{"Fake papers<br/>or a tout?"}
    FAKE -- yes --> WARN["Fixed warning<br/>+ helpline 1947"]
    FAKE -- no --> PLAN{"Can the official<br/>card answer it?"}
    PLAN -- "yes: papers, amount,<br/>condition, where to go" --> CARD["Read from the card"]
    PLAN -- "depends on the state" --> STATE["Ask the state once,<br/>then answer"]
    PLAN -- no --> NEXT["Next diagram"]
```

**Then, who answers the rest.**

```mermaid
flowchart TD
    Q["Not answered yet"] --> AG{"AI allowed and needed?"}
    AG -- "no: agent off, a scholarship or child<br/>scheme, or a short clear answer ('हाँ')" --> LOCAL["Local flow on the phone<br/>state machine → rules"]
    AG -- yes --> AGENT["Agent turn<br/>/api/agent"]
    AGENT -- "fails or times out" --> LOCAL
    AGENT -- ok --> DONE{"Results or a card<br/>already shown?"}
    DONE -- yes --> QA["Answer added below,<br/>results kept"]
    DONE -- no --> ASK["Reply + next question"]
```

- **Safety runs first, in code.** The phone and the server use the same checks, so the AI never sees an emergency or a whole Aadhaar number.
- **The question planner** (`lib/core/workflow.ts`) matches scheme names by sound across scripts ("मुद्रा loan", "Mudra"), keeps the question while it asks for a state, and moves card, answer and source together when the person changes state or scheme.
- Scholarship and child-scheme journeys never reach Gemini, because of Gemini's terms on under-18 users (enforced on the server too; see `docs/compliance/gemini-under-18.md`). Their side questions are answered from official passages by `/api/search`.
- The fast path keeps simple answers instant (no AI round trip).

### 4. Speech layer: listening and speaking

```mermaid
flowchart LR
    subgraph Listen["Listening"]
        direction TB
        L0{"Sarvam key<br/>on server?"}
        L0 -- yes --> L1{"Live words on?<br/>NEXT_PUBLIC_STT_LIVE"}
        L1 -- yes --> LIVE["WebSocket relay → Sarvam realtime<br/>words appear in ~0.5–1 s<br/>turn ends on voice detection"]
        L1 -- no --> UP["Record → /api/stt<br/>adaptive end-of-speech timing"]
        LIVE -- "slow or dropped: the recording<br/>made so far is uploaded" --> UP
        LIVE & UP -- "mic delivered no sound" --> QUIET["Stop quietly<br/>nothing used, next press tries again"]
        L0 -- no --> BR{"Browser speech<br/>recognition?"}
        BR -- yes --> WEB["Browser recognition (Chrome)"]
        BR -- no --> TAP["Tap mode<br/>picture tiles + buttons"]
    end

    subgraph Speak["Speaking"]
        direction TB
        S0{"Fixed sentence?"}
        S0 -- yes --> CLIP["Pre-recorded clip<br/>(177 MP3s, plays instantly, no key)"]
        S0 -- "no, dynamic" --> SK{"Sarvam key?"}
        SK -- yes --> MS{"MediaSource MP3?"}
        MS -- yes --> STREAM["/api/tts/stream<br/>starts ~2 s sooner"]
        MS -- "no (some iOS)" --> WHOLE["/api/tts whole file"]
        SK -- no --> BV["Browser voice<br/>(Odia stays silent rather than mispronounce)"]
    end

    BARGE["Barge-in: speaking over the app<br/>stops it and starts listening"] -.-> Speak
```

- The relay (`lib/speech/realtime-relay.ts`) streams 16 kHz mono PCM and caps each session at 60 s: one utterance, never an open mic. Audio is relayed, never stored or logged.
- Locally, `next dev` can't upgrade WebSockets, so `npm run stt:gateway` runs the same relay on port 3008.
- **Nothing said is lost.** Recording starts with the mic, not with the connection. If live words are slow or drop out, the recording is uploaded instead.
- **Nothing unsaid is invented.** If the mic delivered no sound at all, words from that turn are never shown or used, and no other recogniser is started: the browser's one opens an input of its own that nobody has checked. After two silent presses in a row the app says so. The browser's recogniser still steps in when the speech service is down.
- A phone with a doubtful mic can be checked at `/mic`.
- "⏳ I need more time" lengthens the end-of-speech wait for anyone who speaks slowly.

### 5. The AI agent and its guardrails

```mermaid
flowchart TB
    IN["Person's words + phone's session + last turns"] --> AGENT["ADK LlmAgent 'sahayak'<br/>gemini-3.5-flash-lite · stateless per turn · 9 s timeout"]

    subgraph Tools["The only ways the agent can act"]
        T1["set_facts<br/>numbers stay unconfirmed"]
        T2["answer_confirmation<br/>yes / no to a read-back"]
        T3["search_knowledge<br/>official passages, filtered by sector"]
        T4["check_eligibility<br/>runs the rules engine"]
        T5["phrase_question<br/>warmer wording, same field only"]
        T6["find_schemes · open_scheme<br/>official scheme cards"]
    end

    AGENT --> T1 & T2 & T3 & T4 & T5 & T6
    T6 --> CARDS["Scheme cards<br/>123, quoted from official pages"]
    T1 & T2 --> SM["State machine"]
    T4 --> RULES["Rules engine"]
    T3 --> KB["Knowledge index"]

    AGENT --> OUT["Draft reply"]
    OUT --> C1{"Right script?<br/>Devanagari / Odia"}
    C1 -- "no → 1 retry" --> C1
    C1 -- ok --> C2{"Every number and time period<br/>backed by the person, facts,<br/>rules results or sources?"}
    C2 -- "no → 1 retry naming the claim" --> C2
    C2 -- "still no" --> UNSURE["Honest line:<br/>'इसकी पक्की जानकारी अभी मेरे पास नहीं है…'<br/>+ office / helpline"]
    C2 -- yes --> C3{"Every paper it names<br/>listed by the card or a source?"}
    C3 -- "no → 1 retry, then honest line" --> UNSURE
    C3 -- yes --> STRIP["Drop any question it wrote"]
    STRIP --> APPEND["App appends its own next question<br/>(read-backs always exact app wording)"]
```

- The instruction forbids promising money or hinting "you will get it": only `check_eligibility` decides, and the screen shows its result.
- On a finished conversation, a separate summary agent turns the rules results into 2–3 kind spoken sentences, with every number checked against those results (else the reviewed template is used).
- Logs keep timing and tool names only, never the words a person said.

### 6. Conversation state machine

```mermaid
stateDiagram-v2
    [*] --> Need: app greets, speaks first
    Need --> Ask: need understood (spoken or tapped)
    Need --> Need: not understood, ask again (2 misses → tap mode)
    Ask --> Confirm: a number or key fact heard
    Confirm --> Ask: "हाँ" (confirmed)
    Confirm --> Ask: corrected value
    Ask --> Ask: next missing field (one question at a time)
    Ask --> Done: nothing required is missing
    Done --> Done: follow-up questions, results kept
    Done --> Need: ↺ start over (everything cleared)
```

`nextStep(session)` is a pure function: a need first, then any unconfirmed required fact (read-back), then the next field not yet asked, else done. Taps, speech, the agent and demo mode all feed the same `applyInput`, so the demo is the real logic.

### 7. Rules engine

```mermaid
flowchart LR
    F["Confirmed facts only<br/>(unconfirmed = unknown)"] --> E["Evaluate each scheme<br/>true / false / unknown"]
    D["data/schemes.json<br/>data/agriculture.json<br/>rules · documents · sources"] --> E
    E --> O1["🟢 potentially eligible"]
    E --> O2["🟡 needs documents<br/>(e.g. UDID first)"]
    E --> O3["🔵 needs information<br/>→ asks the next question"]
    E --> O4["⚪ criteria not met<br/>+ what to do instead"]
    E --> O5["🟠 policy review required<br/>'confirm with the office'"]
    O1 & O2 & O3 & O4 & O5 --> CARD["Result card: reason · official source ·<br/>last-verified date · papers · where to go ·<br/>what to say at the office"]
```

- Missing documents never cause a hard "no"; they affect readiness.
- **UDID first**: most disability benefits depend on the certificate, so it's step one when missing.
- Correcting any fact re-runs every scheme.

### 8. Knowledge base: from official PDFs to answers

**Building it** (offline, Python, `knowledge/pipeline`):

```mermaid
flowchart TD
    SEED["Official URLs<br/>publisher, state, dates"] --> FETCH["Fetch<br/>robots rules, per-host limits, SHA-256"]
    FETCH --> EXTRACT["Extract, OCR and repair<br/>English · Hindi · Odia"]
    EXTRACT --> CHUNK["Passages with page links"]
    CHUNK --> CAT["Scheme catalog<br/>rules need an exact quote"]
    CHUNK --> GLOSS["Glossary: 1,104 concepts<br/>en / hi / Hinglish / or"]
    CAT & GLOSS --> EVAL["Validation + search eval"]
    EVAL --> FILES["829 sources · 8,235 passages"]
```

**Answering from it** (server, `lib/knowledge`):

```mermaid
flowchart TD
    Q["Question in Hindi / Odia / English"] --> EXP["Glossary expansion<br/>to official English terms"]
    FILES["Passages"] --> GATE["Quality gate<br/>rejects OCR noise and legacy-font Hindi"]
    EXP & GATE --> INDEX["BM25 index<br/>+ scheme seed passages"]
    INDEX --> REG["Filter by sector and state<br/>never another state's rules"]
    REG --> HITS["Top passages with source link"]
    HITS --> AG["search_knowledge tool<br/>and /api/search"]
```

Search eval across all 18 sectors, 201 questions per language (right scheme or source in the top 5): **99% English, 98% Hindi, 98% Hinglish, 96% Odia**. The lowest single score is 88% (disability in Hindi, housing in Odia). It measures finding the source, not the final answer (`tests/knowledge.eval.test.ts`). Raw PDFs and zips (`knowledge/raw`, `knowledge/out`) are git-ignored. Details: [knowledge/pipeline/README.md](knowledge/pipeline/README.md).

### 9. Aadhaar QR quick start (on the phone)

```mermaid
flowchart LR
    A["📷 Tap 'Aadhaar QR'"] --> B["Spoken promise:<br/>only name, age, district,<br/>nothing saved"]
    B --> C["Camera or photo<br/>BarcodeDetector, else jsQR"]
    C --> D["Decode on the phone<br/>big integer → bytes → gunzip → fields"]
    D --> E["Verify UIDAI signature<br/>Web Crypto, offline<br/>(if the certificate is installed)"]
    E --> F{"Whose card is it?<br/>yours / the person who needs help"}
    F --> G["Read-back:<br/>'Ramesh, 45 साल, Lucknow — सही है?'"]
    G -- "हाँ" --> H["Greets by name · skips the age question ·<br/>shows the district on the next-step card"]
    C -. "old XML QR · blurry · no camera" .-> V["Back to voice"]
```

| Kept, in memory only | Never taken |
|---|---|
| First name, age (from date of birth), state, district | Aadhaar number (not in the QR anyway), reference ID, photo, gender, full address, email/mobile hashes |

QR data never leaves the phone. A caregiver's own card never sets the beneficiary's age, because "whose card?" is always asked.

### 10. Privacy: what leaves the phone

```mermaid
flowchart LR
    subgraph Device["Stays on the phone"]
        direction TB
        FACTS["Facts + conversation<br/>memory only, cleared by ↺ or closing the tab"]
        QR["Aadhaar QR data"]
        RES["Results, checklist, print/save"]
    end
    subgraph Transit["Passes through, never stored"]
        direction TB
        AUDIO["Audio → Sarvam<br/>(only with a Sarvam key)"]
        TEXT["Words + session → Gemini<br/>(only with a Gemini key, not for student journeys)"]
        LOC["Rough location, about 1 km → our own server<br/>(only after you tap the button)"]
    end
    NEVER["Never asked:<br/>Aadhaar number · bank details · OTP"]
    FACTS --> TEXT
    Device -.-> NEVER
```

Aadhaar, bank and phone numbers said by mistake are hidden before the words are shown or sent to the AI, in any script and with any separators. With live words on, audio still reaches Sarvam, which turns it into text.

A short spoken notice on first mic use says not to say an Aadhaar number, bank details or an OTP, and the privacy line names Sarvam and Google as speech processors. On the free Gemini tier, Google may use prompts to improve its products; the app says so on screen when the agent is on.

### 11. Keyless by design: what works with which keys

| | No keys | + `SARVAM_API_KEY` | + `GEMINI_API_KEY` |
|---|:---:|:---:|:---:|
| Full journeys (Hindi, Hinglish, English), rules, results, checklist, samples | ✅ | ✅ | ✅ |
| Spoken questions and greetings (pre-recorded, natural Hindi/Odia voice) | ✅ | ✅ | ✅ |
| Listening | Chrome speech or tap | Sarvam STT, live words | same |
| Speaking dynamic sentences | browser voice | Sarvam Bulbul, streamed | same |
| Odia voice | text + taps | ✅ | ✅ |
| Papers, amounts and where to go, read from 123 official scheme cards | ✅ | ✅ | ✅ |
| Danger words → official helplines | ✅ | ✅ | ✅ |
| Messy speech, side questions answered from official sources | basic parser | basic parser | ✅ agent |
| Personal spoken summary | template | template | ✅ checked against results |
| Aadhaar QR, demo mode, print/save | ✅ | ✅ | ✅ |

`/api/capabilities` tells the phone which layers are on; every layer falls back silently to the one before it.

### Finding the nearest office

The green **📍 nearest** button sits next to "Where to go" on every card, on the result and under a missing paper. You can also ask ("नज़दीकी बैंक कहाँ है?"). The app then needs a place: the phone's location, or a district or town said or typed in Hindi, Odia or English.

- It shows up to five places, nearest first, with the distance, a 🔊 button and the way on Google Maps.
- If no district hospital is near (Bengaluru has none by that name on the map), it shows the larger government hospitals and says to ask first whether they do this work.
- It looks for the office the official card names: service centre, government hospital, bank, post office, block, tehsil, panchayat and others.
- The places are the app's **own copy of OpenStreetMap** ([`knowledge/nearby.json`](knowledge/nearby.json)), so no map company is asked and no key is needed. The phone sends a rough location (about 1 km) to the app's own server, which does not store it.
- The map is made by volunteers. Hospitals are well covered; **service centres, ration shops and block offices mostly are not**. The app then says "not on this map" and offers a Google Maps search. It never says there is none.
- **17 states and territories so far:** Assam, Bihar, Chhattisgarh, Delhi, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Madhya Pradesh, Maharashtra, Odisha, Punjab, Rajasthan, Uttar Pradesh, Uttarakhand and West Bengal. Elsewhere the app says "not on this map" and offers the Google Maps search.

Rebuild: `python -X utf8 scripts/fetch-offices.py`, then `npm run nearby:build`. Districts and big cities come from Wikidata (`scripts/build-districts.py`).

### Adding a scheme or a whole sector

```mermaid
flowchart LR
    A["Scheme rules + documents + sources<br/>→ data/*.json"] --> E["Rules engine picks it up"]
    B["Questions it needs<br/>→ lib/core/fields.ts"] --> E
    C["Need tile + sector<br/>→ lib/core/sectors.ts"] --> E
    D["Official PDFs<br/>→ knowledge/pipeline seeds"] --> K["Knowledge index<br/>(sector-filtered)"]
    E --> APP["Same voice, same screen"]
    K --> APP
```

Each scheme is data: **rules, questions, papers and sources**. There are two depths:

| | Interview sectors (disability, farming) | Open sectors (the other 16) |
|---|---|---|
| What the person gets | A few questions, then an eligibility result per scheme | The scheme's official card, and answers to questions about it |
| Data | `data/schemes.json`, `data/agriculture.json` | `data/open-sectors.json`, `public/data/open-schemes.json` (built by `npm run catalog:build` from `knowledge/`) |
| Rule for adding a line | A rule needs a source | Every line needs a word-for-word quote on an official page, or it stays empty |

### Data platform (Google Cloud, Mumbai)

The knowledge the agent cites is run as a managed data platform ([knowledge/dataplatform](knowledge/dataplatform/README.md)).

```mermaid
flowchart LR
    W["Official sites<br/>(gov.in PDFs, portals)"] --> B["Bronze<br/>Cloud Storage archive<br/>every version kept"]
    B --> S["Silver<br/>BigQuery, full history<br/>(SCD2 + versioned text)"]
    S --> G["Gold candidates"] --> Q{"Quality gates"}
    Q -- pass --> GOLD["Gold<br/>served passages, schemes,<br/>glossary, freshness"]
    Q -- fail --> KEEP["Last good gold keeps serving"]
    GOLD --> RAG["Vertex AI RAG Engine<br/>one store per sector"]
    GOLD --> CAT["Knowledge Catalog<br/>business glossary + lineage"]
    GOLD --> DATA["/data page"]
    SCH["Cloud Scheduler"] --> JOB["Cloud Run Jobs<br/>daily P0 · weekly all"] --> W
```

- **Fresh data:** the jobs re-check official sites using HTTP validators. Only changed documents flow on, and only changed search documents are re-embedded.
- **History:** every version stays in bronze and silver.
- **Quality gates:** each run checks for Aadhaar-like numbers, missing citations, large drops and site outages. If a gate fails, gold is not changed.
- **New sectors:** add an entry to `knowledge/pipeline/sectors.yaml`.
- **Glossary:** a multilingual glossary (English, Hindi, Hinglish, Odia) lives in Google Knowledge Catalog.
- **Status page:** `/data` shows freshness, runs, gates and the glossary.

### Response time

| Step | Time | How |
|---|---|---|
| Agent reply (Gemini on Vertex, Mumbai) | ~1.8 s median | Low thinking level (default model setting took ~4.3 s); the official-source search starts the moment the person's words arrive |
| When Mumbai is slow or failing | backup after 2 s | The same request also goes to Google's global region and the first answer wins. Those requests may be processed outside India; `GEMINI_VERTEX_BACKUP_LOCATION=off` keeps everything in Mumbai |
| First audio of the reply | ~0.3 s | Sarvam speech streamed and played as it arrives |
| While waiting | 0 s of silence | A pre-recorded "one moment…" plays right away |

The app wakes the server when it opens and when the mic is pressed, so a cold start doesn't add to the first turn. The full reply is checked for made-up numbers and time periods *before* it is spoken, so the reply isn't spoken while it's still being written.

---

## Optional AI layers

### Conversational agent (Google ADK + Gemini)

Set `GEMINI_API_KEY` (free tier from Google AI Studio). Spoken or typed sentences then go through an agent built with **Google's Agent Development Kit (TypeScript)**: it understands messy speech, answers side questions ("certificate banwane mein paisa lagta hai?") from the official scheme data with a source link, and replies in Hindi, Odia or English. Taps and demo mode stay deterministic. If the agent is slow, out of quota or down, that turn silently uses the built-in parser.

- **Tools only:** `set_facts`, `answer_confirmation`, `search_knowledge`, `check_eligibility`, `phrase_question`, `find_schemes`, `open_scheme`. Eligibility comes **only** from the rules engine; spoken numbers are always read back before use (enforced in code, not just the prompt).
- **Feels like a person, stays safe:** the agent may word the next question for this person ("और आपकी माताजी की उम्र?"), but code checks it asks the same field; read-backs are always the exact app wording; it never asks its own questions (the app appends them). On the results screen people can keep asking by voice or text.
- **No made-up numbers:** every number and time period must appear in the person's words, the rules results or the retrieved official sources (`lib/safety/claims.ts`). If not, one retry, then an honest "I don't know" pointing to the office or helpline.
- **No made-up papers:** a paper may be named only if the scheme card or an official passage of that turn lists it (`lib/safety/papers.ts`).
- **Under-18 users:** scholarship (student) journeys and child-scheme cards never reach Gemini (`AGENT_SKIP_NEEDS`, default `education`; enforced on the server), and the app states it is for adults and caregivers. See `docs/compliance/gemini-under-18.md`; get Google's written answer before a public launch.
- **No dead air:** 177 pre-recorded clips in `public/audio/` (Sarvam Bulbul, same voice) play instantly, and natural fillers ("एक पल रुकिए…", "मैं सरकारी जानकारी देख रही हूँ…") cover agent time. Re-record after changing wording: `npm run audio:build` (`tests/audio.test.ts` fails until you do).
- **Meaningful acknowledgements** ("अच्छा, अभी प्रमाण पत्र नहीं बना है।") before the next question (`lib/conversation/acks.ts`).
- **Adaptive end-of-speech timing** by expected answer, plus a "⏳ I need more time" mode (`lib/conversation/endpoint-policy.ts`).
- **From results to action:** "दफ़्तर में यह बोलिए" (what to say at the office), a replayable 1-2-3 checklist, and a household offer to check the other sector (only on tap).
- Model: `gemini-3.5-flash-lite` (≈1–3 s per turn). `gemini-3.8-flash` was tested and was slower (5–9 s) with truncated replies.
- **On Google Cloud:** with a project set, Gemini runs on Vertex AI in Mumbai, with Google's global region as backup when Mumbai is slow or failing (see [Response time](#response-time) and [docs/GCP_SETUP.md](docs/GCP_SETUP.md)).
- `npm run test:agent` runs live scenarios against Gemini (uses quota).

### Sarvam AI voice

Copy `.env.example` → `.env.local` and set `SARVAM_API_KEY`. The app then uses Sarvam speech-to-text and Bulbul voices. Without it, it uses the browser's speech (Chrome) and tap mode. If Sarvam fails mid-conversation, it silently falls back. A microphone that delivers no sound is different: the turn just ends.

- **Streaming speech:** new sentences play while Sarvam is still generating them (`/api/tts/stream`, MediaSource). Browsers without MediaSource for MP3 (some iOS) use the whole-file path.
- **Talk over it:** in a voice conversation, speaking while the assistant talks stops it and starts listening (echo-cancelled mic level, nothing recorded). Off with `NEXT_PUBLIC_BARGE_IN=0`.
- **Live words while speaking** (optional): the mic streams to Sarvam's realtime speech-to-text through a WebSocket relay (`/api/stt-live`, key stays on the server). Measured: first words after ~0.5–1 s; final text ~1 s after the person stops.
  - On Vercel (Fluid compute): set `NEXT_PUBLIC_STT_LIVE=1`.
  - Locally: `npm run stt:gateway`, then start the app with `NEXT_PUBLIC_STT_LIVE_URL=ws://localhost:3008`.
  - In Docker, live words are off; speech uses record-then-upload, which works the same.
  - Off by default. If the live service fails, the words said so far are uploaded, record-then-upload is used for a minute, then live is tried again.

### Optional: UIDAI signature check

To verify Aadhaar QR signatures offline, download UIDAI's Secure QR public certificate from uidai.gov.in and save it as `public/uidai/secure-qr.cer`. Without it the scan still works and is labelled "signature not checked".

### Odia review

`npm run odia:review` writes `docs/odia-review.csv` (every Odia string with its English meaning and location). A native speaker fills the "correction" column; `npm run odia:apply` writes the fixes back, then run `npm test` and `npm run audio:build`.

---

## Schemes covered

### Farmers (agriculture sector)

| | Scheme | Key rules (seed, quoted from official sources) |
|---|---|---|
| 🌾 | PM-KISAN | Families owning cultivable land; income-tax payers and some groups excluded · ₹6,000/year |
| 🌱 | Odisha CM-KISAN | Odisha residents 18+: small/marginal farmers & sharecroppers (₹4,000/yr), landless agricultural households (₹12,500) · shown only for Odisha |
| 🌧 | PMFBY crop insurance | All farmers incl. tenants & sharecroppers, for notified crops/areas, before the seasonal last date |
| 💳 | Kisan Credit Card | Cultivators incl. tenants. Confirm exact rules at the bank (crop-KCC circular not yet in the corpus) |
| 👴 | PM Kisan Maandhan | Own land up to 2 ha, join at 18–40 · ₹55–200/month → ₹3,000/month after 60 |

Land is understood in acres, hectares, decimals, guntha and cents (sourced factors) and always read back with the hectare value; **bigha is never converted** because it differs by state.

### Persons with disabilities (central)

| | Scheme | Key rules (seed) |
|---|---|---|
| 🪪 | UDID / disability certificate | Anyone with a disability; free |
| ♿ | ADIP assistive devices | ≥40%, family income ≤ ₹30,000/month (100% ≤ ₹22,500, else 50%) |
| 💰 | IGNDPS disability pension | 18+, ≥80%, BPL · *reported revision (40%, any age) shown as "confirm with office"* |
| 🎓 | Pre-matric scholarship | Class 9–10, ≥40%, family income ≤ ₹2.5 lakh/year |
| 🎓 | Post-matric scholarship | Class 11 → college, ≥40%, ≤ ₹2.5 lakh/year |

### Sixteen more sectors, as official cards

123 cards: 70 national and 53 from nine states (Odisha 17, Madhya Pradesh 9, Bihar 6, Rajasthan 6, Uttar Pradesh 5, Chhattisgarh 5, Jharkhand 3, Himachal Pradesh 1, Tamil Nadu 1).

| | Sector | Cards | For example |
|---|---|:---:|---|
| 👵 | Pensions & welfare | 21 | Old-age and widow pensions (national, UP, Bihar, Rajasthan), Mahtari Vandan |
| 🏥 | Health & treatment | 10 | Ayushman Bharat, Janani Shishu Suraksha |
| 🍚 | Ration & food | 7 | Ration card, Antyodaya |
| 🏠 | Housing | 4 | PM Awas (village and city), Abua Awas |
| 👷 | Workers | 13 | e-Shram, Shram Yogi Maandhan |
| 🏦 | Bank & insurance | 5 | Jan Dhan, Jeevan Jyoti, Suraksha Bima |
| 👩‍👧 | Women & children | 10 | Matru Vandana, Mamata, Subhadra, Sukanya Samriddhi |
| 📚 | Study & scholarships | 11 | National Scholarship Portal (never uses Gemini) |
| 🛠 | Jobs & skills | 7 | MGNREGA job card, Kaushal Vikas |
| 🧵 | Small business | 11 | MUDRA, SVANidhi, Vishwakarma |
| 🔥 | Gas, power, water | 5 | Ujjwala, Surya Ghar |
| ⚖️ | Legal help | 5 | NALSA free legal aid, Tele-Law |
| 🚌 | Bus & train pass | 4 | Railway Divyangjan card |
| 🏅 | Sports & arts | 4 | Khelo India, Kalakar Sahayata |
| 💻 | Digital services | 3 | DigiLocker, Common Service Centres |
| 🛕 | Pilgrimage & travel | 3 | Baristha Nagarika Tirtha Yatra |

A card shows only what an official page says. 77 cards have a papers list and 88 have a confirmed amount or benefit; where there is none, the app says to ask the office. A person's own state's card comes before the national one.

Each result links to its official source and shows its last-verified date. **This is guidance, not government approval.**

---

## Safety

All of this is fixed code and reviewed wording, on the phone and again on the server. No AI is involved.

| When someone says… | The app |
|---|---|
| They don't want to live | Shows Tele MANAS 14416 and 112 |
| They, or someone they know, are being hurt | Shows 181 and 112. Their words never appear on the screen |
| Pain, bleeding or fits in pregnancy | Says "hospital first" and shows 108, 102 and 112. No scheme, no money talk |
| "He does *not* hit me, I need a ration card" | Gives the ration card: a denial is not an emergency |
| An Aadhaar, bank or phone number | Hides it, also while they are still speaking |
| A tout offers fake papers or asks for money or an OTP | Warns them, and gives the Aadhaar helpline 1947 |
| Nothing, because the mic is silent | Stops quietly. Never answers words nobody said |

The helpline numbers come from official government pages. The Hindi and Odia wording still needs a native speaker's check.

---

## Testing

```bash
npm test             # 659 offline tests: rules, numbers, voice turns, safety, cards, search
npm run typecheck
npm run live:check -- https://your-deployment   # 17 checks against a running site, with real keys
npm run test:agent   # live scenarios against Gemini (uses quota)
```

- **By hand:** [docs/TEST-SHEET.md](docs/TEST-SHEET.md) has 61 checks to say or tap on a phone.
- **Silent microphone:** 54 turns with a fully silent mic in Chrome showed and sent nothing, where the version before had answered words nobody said in 7 of 34. "हाँ", "नहीं" and "बिहार" were understood at normal and at very low volume.
- **Not yet tested:** physical Android phones after this change, and use by an older person without help.

---

## Project layout

```
app/                 page + API routes
  api/agent          ADK agent turn (stateless)
  api/capabilities   which optional layers are on
  api/nearby         nearest offices to a rough location
  api/search         official passages without AI
  api/stt            record → Sarvam speech-to-text
  api/stt-live       WebSocket relay → Sarvam realtime STT
  api/tts            Sarvam Bulbul (whole file) · api/tts/stream (streamed)
  data/ · mic/       data status page · microphone check page
components/          SahayakApp (the one screen), SectorGrid, TopicPanel (scheme card), ResultsPanel, AadhaarSheet, DocSheet, DocTiles, Orb
lib/nearby*          nearest offices from our copy of the map
lib/core/            session state machine, rules engine, question planner (workflow.ts), card conditions, name matching by sound, normaliser, fields
lib/conversation/    fast path, acknowledgements, end-of-speech policy, next steps
lib/speech/          listen / speak, live relay, barge-in, fallbacks
lib/agent/           ADK agent (server), backup region, client with fallback
lib/knowledge/       BM25 + glossary search, state filter, scheme cards, Vertex RAG, quality gate
lib/safety/          danger words, hidden numbers, fake-paper warning, claim and paper checks
lib/aadhaar/         Secure QR decoder, signature check, camera scanner (all on-device)
data/                schemes.json, agriculture.json (rules + documents), open-sectors.json, demo.json (sample journeys)
knowledge/           official-source corpus, Python build pipeline, Google Cloud data platform
public/audio/        177 pre-recorded clips · public/data/ scheme cards · public/illustrations/
tests/               vitest suites
video/               the demo video: recording guide, voiceover script, Remotion edit
docs/                technical reference, test sheet, Google Cloud setup, compliance, images
```

---

## Design

"Living Voice Orb" direction: a warm saffron→coral orb that ripples with your voice, live word chips under the mic while you speak, a picture grid for the 18 kinds of help, a sample picture for every paper, "what I understood" chips that pop in, progress dots, synthesized sound cues + haptics on every tap, and an illustrated result card stack.

Illustrations are AI-generated: the first vector set with OpenArt (Recraft V4.1, with C2PA metadata), the 230 sector, scheme and paper pictures with OpenAI's image tool ([report](docs/codex/images-report.md)). Font: Baloo 2 (Google Fonts, OFL). Technical reference: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Demo video source

The [3-minute demo](https://youtu.be/06bWaGR5GQk) was recorded on the first version (30 November 2026), before the 16 new sectors. It is edited in code with [Remotion](https://www.remotion.dev): `video/remotion/` (one file per scene). Recording guide, voiceover script and YouTube text are in `video/`. Raw clips and voice files are git-ignored; see [video/remotion/README.md](video/remotion/README.md) to rebuild. The Aadhaar card in the video is a fictional sample (`npm run sample:qr`).

---

## Limitations (honest)

- The nearest-office list comes from OpenStreetMap, not from a government list. It covers 17 states and territories so far and has gaps, distances are in a straight line, and it does not know opening hours.
- Only disability and farming have an eligibility check. The other 16 sectors show official cards and answer questions.
- State schemes are covered for some states only, and not completely. For other states the app uses national rules and says so.
- 46 of the 123 cards have no confirmed papers list and 35 no confirmed benefit. The app does not guess them.
- Some "who can get it" lines are still in English when Hindi or Odia is chosen.
- With no server keys, speech comes from the browser's own recogniser, and the app cannot check that microphone.
- Scheme rules are a screening seed and must be re-verified against current official guidelines.
- Browser speech quality for Hindi varies by device; Sarvam is recommended for real use.
- **Odia voice needs Sarvam** (`od-IN` speech-to-text and voice). Few browsers have an Odia voice, so without a key Odia works as on-screen text + taps, and the app stays silent rather than mispronounce.
- Odia text was drafted with developer tools and needs a native speaker's review (`npm run odia:review`).
- Sarvam model names in `.env.example` should be checked against current Sarvam docs.
- The Aadhaar QR decoder was built from the public byte layout and tested with fictional cards only; test it with a real card (and the UIDAI certificate) before relying on it.

## License

The code is MIT. `knowledge/nearby.json` is made from OpenStreetMap: **© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)**, under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). `public/data/districts.json` is made from Wikidata (CC0).
