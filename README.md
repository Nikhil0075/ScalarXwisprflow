# सहायक सेतु · Sahayak Setu

[![Watch the 3-minute demo on YouTube](docs/images/cover.jpg)](https://youtu.be/06bWaGR5GQk)

**▶ [Watch the demo (3 min)](https://youtu.be/06bWaGR5GQk)** · **🎤 [Try it live](https://sahayak-setu-six.vercel.app)** · **🔑 Runs with no API keys**

**A voice-first guide to Indian government benefits**, for people who can't read forms, type, or find their way through English portals. Two sectors today: **persons with disabilities and their caregivers**, and **farmers, sharecroppers and farm labourers**. Any other scheme plugs in the same way (see [Adding a scheme or sector](#adding-a-scheme-or-a-whole-sector)).

Open the link → tap the mic → speak in **Hindi, Hinglish, English or Odia (ଓଡ଼ିଆ)**. No signup, no login, no onboarding.

> *"Mera beta pandrah saal ka hai, chal nahi sakta, use wheelchair chahiye."*
>
> → 🟡 First get the disability certificate (UDID). It's free, at the district hospital.
> → 🟡 Wheelchair scheme (ADIP): possible once the certificate is made; full cost covered at your income.
> → 📄 Picture checklist of papers · 📍 Where to go · 🗣 What to say at the office · 🖨 Save/print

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
  - [Adding a scheme or a whole sector](#adding-a-scheme-or-a-whole-sector)
- [Optional AI layers](#optional-ai-layers)
- [Schemes covered](#schemes-covered)
- [Project layout](#project-layout)
- [Design](#design)
- [Demo video source](#demo-video-source)
- [Limitations (honest)](#limitations-honest)

---

## See it in action

| Speak naturally | Results you can hear | A sample of every paper |
|:---:|:---:|:---:|
| <img src="docs/images/listening.jpg" width="250" alt="The app listening, showing the spoken Hindi words live under the mic"> | <img src="docs/images/results.jpg" width="250" alt="Result cards: first step UDID certificate, then the ADIP assistive devices scheme, each with an official source"> | <img src="docs/images/sample-paper.jpg" width="250" alt="A simplified sample passport photo stamped SAMPLE, with where to get it"> |
| Live words appear while you talk (Hindi, Hinglish, English, Odia). | Every result says *why*, links its official source and can be replayed. | Each paper has a stamped sample picture and "where to get it". |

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
- **Tests:** `npm test` (rules, Hindi number parsing, and all demo journeys end-to-end).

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
        ROUTER["Turn router<br/>voice commands · fast path · agent or local"]
        subgraph Core["Core logic · lib/core (pure TypeScript)"]
            SM["Session state machine<br/>session.ts"]
            NORM["Normaliser + extractor<br/>Hindi / Odia numbers, yes/no, land units"]
            RULES["Rules engine<br/>3-valued, deterministic"]
            TPL["Reviewed templates<br/>hi · en · or"]
        end
        AAD["Aadhaar Secure QR<br/>decode + verify on device"]
        ASSETS["Static assets<br/>168 pre-recorded clips · illustrations<br/>data/schemes.json · data/agriculture.json"]
    end

    subgraph Server["☁️ Vercel functions · stateless, hold the keys"]
        CAP["/api/capabilities<br/>which keys exist"]
        STT["/api/stt<br/>record → upload"]
        LIVE["/api/stt-live<br/>WebSocket relay"]
        TTS["/api/tts · /api/tts/stream"]
        AGENT["/api/agent<br/>Google ADK agent"]
        KB["Knowledge index<br/>BM25 + glossary · 4,712 chunks"]
    end

    SARVAM["Sarvam AI<br/>Saaras STT (REST + realtime)<br/>Bulbul TTS"]
    GEMINI["Google Gemini<br/>via ADK"]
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
    AGENT --> KB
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
    App->>App: voice command? fast path? (short clear answers skip AI)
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

```mermaid
flowchart TD
    IN["Input"] --> T{"Tap or demo?"}
    T -- yes --> LOCAL["Local flow<br/>applyInput → state machine → rules"]
    T -- "no, speech or typing" --> CMD{"Voice command?<br/>'फिर से बोलिए' · 'धीरे बोलिए' · 'मुझे समय दो'"}
    CMD -- yes --> RUN["Run the command"]
    CMD -- no --> AG{"Agent switched on?<br/>(GEMINI key on server)"}
    AG -- no --> LOCAL
    AG -- yes --> EDU{"Student / scholarship journey?"}
    EDU -- yes --> LOCAL
    EDU -- no --> FAST{"Short answer the parser fully understood?<br/>'हाँ' · 'पचास साल' · 'बटाई पर'"}
    FAST -- yes --> LOCAL
    FAST -- no --> AGENT["Agent turn<br/>/api/agent"]
    AGENT -- "fails / times out" --> LOCAL
    AGENT -- ok --> DONE{"Results already shown?"}
    DONE -- yes --> QA["Answer appended under results<br/>with sources, results kept"]
    DONE -- no --> NEXT["Reply + next question"]
```

- Scholarship (student) journeys never reach Gemini, because of Gemini's terms on under-18 users (enforced on the server too; see `docs/compliance/gemini-under-18.md`).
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
        LIVE -- "any failure" --> UP
        L0 -- no --> BR{"Browser speech<br/>recognition?"}
        BR -- yes --> WEB["Browser recognition (Chrome)"]
        BR -- no --> TAP["Tap mode<br/>picture tiles + buttons"]
    end

    subgraph Speak["Speaking"]
        direction TB
        S0{"Fixed sentence?"}
        S0 -- yes --> CLIP["Pre-recorded clip<br/>(168 MP3s, plays instantly, no key)"]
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
    end

    AGENT --> T1 & T2 & T3 & T4 & T5
    T1 & T2 --> SM["State machine"]
    T4 --> RULES["Rules engine"]
    T3 --> KB["Knowledge index"]

    AGENT --> OUT["Draft reply"]
    OUT --> C1{"Right script?<br/>Devanagari / Odia"}
    C1 -- "no → 1 retry" --> C1
    C1 -- ok --> C2{"Every number and time period<br/>backed by the person, facts,<br/>rules results or sources?"}
    C2 -- "no → 1 retry naming the claim" --> C2
    C2 -- "still no" --> UNSURE["Honest line:<br/>'इसकी पक्की जानकारी अभी मेरे पास नहीं है…'<br/>+ office / helpline"]
    C2 -- yes --> STRIP["Drop any question it wrote"]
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

```mermaid
flowchart LR
    subgraph Build["Offline build · knowledge/pipeline (Python)"]
        direction TB
        SEED["Seeds<br/>official URLs, publisher,<br/>jurisdiction, dates"] --> FETCH["Fetch<br/>robots rules, per-host limits, SHA-256"]
        FETCH --> EXTRACT["Extract + OCR<br/>English · Hindi · Odia"]
        EXTRACT --> CLEAN["Clean + repair Indic text"]
        CLEAN --> CHUNK["Chunk with page links"]
        CHUNK --> CAT["Scheme catalog<br/>rules need an exact quote"]
        CHUNK --> GLOSS["Glossary<br/>906 concepts en / hi / Hinglish / or"]
        CAT & GLOSS --> EVAL["Validation + retrieval eval"]
    end

    EVAL --> FILES["processed/chunks.jsonl<br/>glossary/terms.jsonl<br/>228 sources · 4,712 chunks"]

    subgraph Serve["Server · lib/knowledge"]
        direction TB
        GATE["Quality gate<br/>rejects OCR noise and legacy-font Hindi"] --> INDEX["BM25 index<br/>+ scheme seed passages"]
        Q["Question in Hindi / Odia / English"] --> EXP["Glossary expansion<br/>to English official terms"]
        EXP --> INDEX
        INDEX --> HITS["Top passages, filtered by sector<br/>with source link"]
    end

    FILES --> GATE
    HITS --> AG["search_knowledge tool"]
```

Disability eval (right scheme or source in the top 5): **96% English, 88% Hindi, 96% Hinglish, 96% Odia** (`tests/knowledge.eval.test.ts`). Raw PDFs and zips (`knowledge/raw`, `knowledge/out`) are git-ignored. Details: [knowledge/pipeline/README.md](knowledge/pipeline/README.md).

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
    end
    NEVER["Never asked:<br/>Aadhaar number · bank details · OTP"]
    FACTS --> TEXT
    Device -.-> NEVER
```

A short spoken notice on first mic use says not to say an Aadhaar number, bank details or an OTP, and the privacy line names Sarvam and Google as speech processors. On the free Gemini tier, Google may use prompts to improve its products; the app says so on screen when the agent is on.

### 11. Keyless by design: what works with which keys

| | No keys | + `SARVAM_API_KEY` | + `GEMINI_API_KEY` |
|---|:---:|:---:|:---:|
| Full journeys (Hindi, Hinglish, English), rules, results, checklist, samples | ✅ | ✅ | ✅ |
| Spoken questions and greetings (pre-recorded, natural Hindi/Odia voice) | ✅ | ✅ | ✅ |
| Listening | Chrome speech or tap | Sarvam STT, live words | same |
| Speaking dynamic sentences | browser voice | Sarvam Bulbul, streamed | same |
| Odia voice | text + taps | ✅ | ✅ |
| Messy speech, side questions answered from official sources | basic parser | basic parser | ✅ agent |
| Personal spoken summary | template | template | ✅ checked against results |
| Aadhaar QR, demo mode, print/save | ✅ | ✅ | ✅ |

`/api/capabilities` tells the phone which layers are on; every layer falls back silently to the one before it.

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

Each scheme is data: **rules, questions, papers and sources**. Disability and farming are the first two packs; pensions, health cover, housing or state schemes follow the same path without touching the voice, agent or UI code.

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

- **Tools only:** `set_facts`, `answer_confirmation`, `search_knowledge`, `check_eligibility`, `phrase_question`. Eligibility comes **only** from the rules engine; spoken numbers are always read back before use (enforced in code, not just the prompt).
- **Feels like a person, stays safe:** the agent may word the next question for this person ("और आपकी माताजी की उम्र?"), but code checks it asks the same field; read-backs are always the exact app wording; it never asks its own questions (the app appends them). On the results screen people can keep asking by voice or text.
- **No made-up numbers:** every number and time period must appear in the person's words, the rules results or the retrieved official sources (`lib/safety/claims.ts`). If not, one retry, then an honest "I don't know" pointing to the office or helpline.
- **Under-18 users:** scholarship (student) journeys never reach Gemini (`AGENT_SKIP_NEEDS`, default `education`; enforced on the server), and the app states it is for adults and caregivers. See `docs/compliance/gemini-under-18.md`; get Google's written answer before a public launch.
- **No dead air:** 168 pre-recorded clips in `public/audio/` (Sarvam Bulbul, same voice) play instantly, and natural fillers ("एक पल रुकिए…", "मैं सरकारी जानकारी देख रही हूँ…") cover agent time. Re-record after changing wording: `npm run audio:build` (`tests/audio.test.ts` fails until you do).
- **Meaningful acknowledgements** ("अच्छा, अभी प्रमाण पत्र नहीं बना है।") before the next question (`lib/conversation/acks.ts`).
- **Adaptive end-of-speech timing** by expected answer, plus a "⏳ I need more time" mode (`lib/conversation/endpoint-policy.ts`).
- **From results to action:** "दफ़्तर में यह बोलिए" (what to say at the office), a replayable 1-2-3 checklist, and a household offer to check the other sector (only on tap).
- Model: `gemini-3.5-flash-lite` (≈1–3 s per turn). `gemini-3.8-flash` was tested and was slower (5–9 s) with truncated replies.
- `npm run test:agent` runs live scenarios against Gemini (uses quota).

### Sarvam AI voice

Copy `.env.example` → `.env.local` and set `SARVAM_API_KEY`. The app then uses Sarvam speech-to-text and Bulbul voices. Without it, it uses the browser's speech (Chrome) and tap mode. If Sarvam fails mid-conversation, it silently falls back.

- **Streaming speech:** new sentences play while Sarvam is still generating them (`/api/tts/stream`, MediaSource). Browsers without MediaSource for MP3 (some iOS) use the whole-file path.
- **Talk over it:** in a voice conversation, speaking while the assistant talks stops it and starts listening (echo-cancelled mic level, nothing recorded). Off with `NEXT_PUBLIC_BARGE_IN=0`.
- **Live words while speaking** (optional): the mic streams to Sarvam's realtime speech-to-text through a WebSocket relay (`/api/stt-live`, key stays on the server). Measured: first words after ~0.5–1 s; final text ~1 s after the person stops.
  - On Vercel (Fluid compute): set `NEXT_PUBLIC_STT_LIVE=1`.
  - Locally: `npm run stt:gateway`, then start the app with `NEXT_PUBLIC_STT_LIVE_URL=ws://localhost:3008`.
  - In Docker, live words are off; speech uses record-then-upload, which works the same.
  - Off by default; any failure falls back to record-then-upload for the rest of the visit.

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

Each result links to its official source and shows its last-verified date. **This is guidance, not government approval.**

---

## Project layout

```
app/                 page + API routes
  api/agent          ADK agent turn (stateless)
  api/capabilities   which optional layers are on
  api/stt            record → Sarvam speech-to-text
  api/stt-live       WebSocket relay → Sarvam realtime STT
  api/tts            Sarvam Bulbul (whole file) · api/tts/stream (streamed)
components/          SahayakApp (the one screen), ResultsPanel, AadhaarSheet, DocSheet, DocPicture, Orb
lib/core/            session state machine, rules engine, normaliser, extractor, fields, sectors, templates
lib/conversation/    fast path, acknowledgements, end-of-speech policy, next steps
lib/speech/          listen / speak, live relay, barge-in, fallbacks
lib/agent/           ADK agent (server) + client with fallback
lib/knowledge/       BM25 + glossary search, corpus loader with quality gate
lib/safety/          claim checks (no unbacked numbers)
lib/aadhaar/         Secure QR decoder, signature check, camera scanner (all on-device)
data/                schemes.json, agriculture.json (rules + documents), demo.json (sample journeys)
knowledge/           official-source corpus + Python build pipeline
public/audio/        168 pre-recorded clips · public/illustrations/ vector art
tests/               vitest suites
video/               the demo video: recording guide, voiceover script, Remotion edit
docs/                design notes, compliance, images
```

---

## Design

"Living Voice Orb" direction: a warm saffron→coral orb that ripples with your voice, live word chips while you speak, "what I understood" chips that pop in, progress dots, synthesized sound cues + haptics on every tap, and an illustrated result card stack.

Illustrations in `public/illustrations/` were generated with OpenArt (Recraft V4.1, vector) and carry C2PA AI-provenance metadata. Font: Baloo 2 (Google Fonts, OFL). Early design notes: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Demo video source

The [3-minute demo](https://youtu.be/06bWaGR5GQk) is edited in code with [Remotion](https://www.remotion.dev): `video/remotion/` (one file per scene). Recording guide, voiceover script and YouTube text are in `video/`. Raw clips and voice files are git-ignored; see [video/remotion/README.md](video/remotion/README.md) to rebuild. The Aadhaar card in the video is a fictional sample (`npm run sample:qr`).

---

## Limitations (honest)

- Central schemes only (plus Odisha CM-KISAN); other state top-ups and local rules are not modelled.
- Scheme rules are a screening seed and must be re-verified against current official guidelines.
- Browser speech quality for Hindi varies by device; Sarvam is recommended for real use.
- **Odia voice needs Sarvam** (`od-IN` speech-to-text and voice). Few browsers have an Odia voice, so without a key Odia works as on-screen text + taps, and the app stays silent rather than mispronounce.
- Odia text was drafted with developer tools and needs a native speaker's review (`npm run odia:review`).
- Sarvam model names in `.env.example` should be checked against current Sarvam docs.
- The Aadhaar QR decoder was built from the public byte layout and tested with fictional cards only; test it with a real card (and the UIDAI certificate) before relying on it.

## License

MIT
