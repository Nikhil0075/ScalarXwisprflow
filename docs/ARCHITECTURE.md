# Sahayak Setu — Architecture

> **Note:** this is the early design document. The current architecture (agent, live speech, knowledge base, guardrails) is in the [README's Architecture section](../README.md#architecture).

> Voice-first disability benefits guide for India.
> **Design rule #1: zero onboarding.** Open the link → speak. No signup, no login, no language picker, no tutorial, no consent wall.

---

## 1. Who we design for

Most users **cannot read**, some can read a little, few are comfortable with apps. So:

| Principle | What it means in the product |
|---|---|
| **Speak, don't type** | One giant mic button is the whole interface. Typing exists only as a small fallback. |
| **Hear, don't read** | Every card, question and result is spoken. Every item has a 🔊 tap-to-hear. |
| **Pictures over words** | Need cards, documents and results are icons + colour + one short line. |
| **One question at a time** | Never more than one thing to answer. Yes / No / Pata nahi buttons always shown. |
| **No setup** | Language auto-detected from speech. No account. Nothing to install. |
| **No dead ends** | Every screen ends with "next step" + where to go (CSC / hospital / office). |

---

## 2. The whole app is ONE screen

```
┌──────────────────────────────┐
│  Sahayak Setu        🔊  ↺   │  ← replay last  /  start over
│                              │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ │
│  │ 🪪 │ │ ♿ │ │ 💰 │ │ 🎓 │ │  ← tap OR speak
│  │ ID │ │Aid │ │Pens│ │Pdhi│ │
│  └────┘ └────┘ └────┘ └────┘ │
│                              │
│   conversation cards appear  │
│   here, newest at bottom     │
│                              │
│          ┌───────┐           │
│          │  🎤   │           │  ← giant, pulsing when listening
│          └───────┘           │
│   [ Haan ]  [ Nahi ] [Pata nahi]  ← shown when a question is asked
│                     ⌨ type   │  ← tiny fallback
└──────────────────────────────┘
```

On first load the app **speaks immediately**:
> *"Namaste! Apni pareshani boliye — main madad karunga."*

and shows a one-line privacy note under the mic (*"Aawaz save nahi hoti"*) — informative, not a gate.

---

## 3. System architecture

```mermaid
flowchart TB
    subgraph Phone["📱 Browser (single page, Next.js)"]
        UI["One-screen UI<br/>mic · need cards · answer buttons · result cards"]
        SA["Speech Adapter<br/>Sarvam ▸ Browser ▸ Scripted"]
        subgraph Core["Core logic — pure TypeScript, runs on the phone"]
            SM["Conversation state machine"]
            NZ["Hindi number + yes/no normaliser"]
            RE["Rules engine<br/>(deterministic, 3-valued)"]
            EX["Explanation templates<br/>hi / en"]
            CL["Checklist + draft builder"]
        end
        AUD["Pre-recorded Hindi prompts<br/>(/public/audio/*.mp3)"]
        DATA["schemes.json · prompts.json"]
    end

    subgraph Vercel["☁️ Vercel Functions (optional — only when key exists)"]
        STT["/api/stt"]
        TTS["/api/tts"]
        EXT["/api/extract"]
        CAP["/api/capabilities"]
    end

    SARVAM["Sarvam AI<br/>Saaras STT · Bulbul TTS · LLM"]
    GOV["Official portals (links only)<br/>UDID · NSP · NSAP · ARJUN"]

    UI <--> SA
    UI <--> SM
    SM --> NZ --> RE
    DATA --> RE
    RE --> EX --> UI
    RE --> CL --> UI
    SA -- "no key" --> AUD
    SA -- "key present" --> STT & TTS
    SM -- "free speech → fields" --> EXT
    STT & TTS & EXT --> SARVAM
    UI -. "next step link" .-> GOV
    UI --> CAP
```

### Why this shape

- **Rules, normaliser and templates run on the phone.** The app works end-to-end with no server, no key, no database — satisfying the hackathon's *"starts without secret keys"* rule and surviving bad networks.
- **The server is only a thin, key-holding proxy** to Sarvam. The API key never reaches the browser.
- **AI never decides eligibility.** The LLM only turns *"meri beti 12 saal ki hai, chal nahi paati"* into `{age: 12, need: "assistive_device"}`. The rules engine decides; templates explain.
- **Pre-recorded audio for every fixed prompt.** Generated once with Sarvam Bulbul and committed as MP3. So even with no key and no Hindi browser voice, the app *still talks in natural Hindi*. Only dynamic sentences need live TTS.

---

## 4. Speech adapter (graceful fallback)

```mermaid
flowchart LR
    A{SARVAM key on server?} -- yes --> S[SarvamProvider<br/>record WebM → /api/stt<br/>/api/tts → MP3]
    A -- no --> B{Browser has<br/>SpeechRecognition?}
    B -- yes --> W[BrowserProvider<br/>hi-IN recognition<br/>+ pre-recorded MP3s]
    B -- no --> T[Tap mode<br/>picture cards + buttons<br/>+ pre-recorded MP3s]
    D[?demo=1] --> SC[ScriptedProvider<br/>fixture sentences]
```

Every provider feeds **the same** state machine and rules engine — the demo is real logic, not a fake screen. If Sarvam fails mid-session (timeout / 429 / credits), the app silently drops to the next provider and keeps confirmed answers.

---

## 5. Conversation flow (no onboarding)

```mermaid
stateDiagram-v2
    [*] --> Greet: page opens, speaks greeting
    Greet --> Listen: tap mic or need card
    Listen --> Understand: transcript
    Understand --> Confirm: critical field found<br/>(age, %, income, UDID)
    Confirm --> Ask: "Haan" / corrected
    Understand --> Ask: field missing
    Ask --> Listen: one question
    Ask --> Result: nothing missing<br/>(max ~4 questions)
    Result --> Checklist: 🟢🟡⚪ cards spoken
    Checklist --> NextStep: documents haan/nahi
    NextStep --> [*]: "Kahan jaana hai" card<br/>+ download / share
    NextStep --> Greet: ↺ start over
```

| Step | App says / shows | User does |
|---|---|---|
| Greet | *"Apni pareshani boliye"* + 4 picture cards | Speaks or taps a card |
| Understand | Chips appear: 👦 15 saal · ♿ wheelchair | — |
| Confirm | *"Umar 15 saal — sahi hai?"* | Haan / Nahi |
| Ask | *"Kya divyang praman patra bana hai?"* | Haan / Nahi / Pata nahi |
| Result | 🟢 *"Wheelchair mil sakti hai"* · 🟡 *"Pehle UDID card banwana hoga"* | Taps 🔊 to hear again |
| Checklist | 📷 Photo ✔ · 🪪 Aadhaar ✔ · 📄 Medical papers ✖ | Haan / Nahi per item |
| Next step | 📍 *"Zila aspatal jaayein, yeh kaagaz le jaayein"* + portal link | Download / show at CSC |

UDID always comes first when the user has no certificate — but other schemes are still screened (marked "after UDID") so the family sees the full picture.

---

## 6. Rules engine

- Input: confirmed facts only. Unconfirmed = `unknown`.
- Three-valued logic: `true` / `false` / `unknown`.
- Outcomes per scheme:

| Outcome | Card | Spoken as |
|---|---|---|
| `potentially_eligible` | 🟢 | *"Aap is yojana ke liye yogya lag rahe hain"* |
| `needs_documents` | 🟡 | *"Yogya ho sakte hain, pehle yeh kaagaz chahiye"* |
| `needs_information` | 🔵 | asks the next question |
| `criteria_not_met` | ⚪ | *"Abhi yogya nahi, kyunki…"* + what to do instead |
| `policy_review_required` | 🟠 | *"Niyam badal rahe hain, office se pakka karein"* |

- Every result carries: reason, `source_url`, `last_verified`.
- Document rules affect readiness, never auto-reject.
- Correcting any fact re-runs all schemes.

---

## 7. Data & privacy

| Data | Where it lives |
|---|---|
| Scheme rules, prompts, audio | Git (static files) |
| Conversation + facts | Memory only — gone on ↺ or tab close |
| Draft / next-step card | Generated on phone, user downloads |
| Audio | Never stored. Sent to Sarvam only when key mode is on |
| Aadhaar no., bank no. | **Never asked** |
| Database | None for MVP. (Optional anonymous counts later via Neon) |

---

## 8. Optional module (P1): Aadhaar Secure QR scan

A small **📷 Aadhaar scan** chip under the mic. Never required, never a gate.

```mermaid
flowchart LR
    A[Tap 📷] --> B[Spoken consent<br/>'sirf naam, umar, rajya —<br/>kuch save nahi hoga']
    B --> C[Camera reads Secure QR<br/>BarcodeDetector / zxing]
    C --> D[Decode on phone<br/>big-int → bytes → decompress → fields]
    D --> E[Verify UIDAI signature<br/>offline, on phone]
    E --> F{'Card kiska hai?'<br/>aapka / jinke liye madad}
    F --> G[Read-back: 'Sunita, 34 saal,<br/>Uttar Pradesh — sahi?']
    G --> H[Prefill confirmed facts<br/>greet by name]
    C -. fail / old card / no camera .-> V[Back to voice]
```

| What we take | What we never take |
|---|---|
| First name (greeting), date of birth → **age**, state + district (for "where to go") | Full Aadhaar number (not in QR anyway), reference ID, gender, photo, full address, email/mobile hashes |

**Status: built.** Code in `lib/aadhaar/` (`secureQr.ts` decoder, `verify.ts` signature check, `scanner.ts` camera/photo, `sample.ts` fictional card) and `components/AadhaarSheet.tsx`; tests in `tests/aadhaar.test.ts`.

- QR reading: native `BarcodeDetector` where available (Android Chrome), else `jsqr` (lazy-loaded). Camera *or* a picked photo.
- Byte layout cross-checked against the open-source pyaadhaar decoder (gzip, 0xFF-delimited fields, optional `V2…` version field, 256-byte signature at the end). **Still to do:** check against UIDAI's own Secure QR PDF and a real card.
- Signature: SHA256withRSA over all bytes before the signature, via Web Crypto. The UIDAI certificate is **not bundled** — download it from UIDAI and place it at `public/uidai/secure-qr.cer` (DER or PEM). Without it the card is shown as "signature not checked", and the read-back is still required.
- Demo mode (`/?demo=1`) adds a **sample card (fictional)** button that runs a made-up card through the same decoder.

Rules:
- Decoding and signature check run **entirely in the browser**. QR data never goes to our server or Sarvam.
- Facts are held in memory only and cleared on ↺ / tab close. Nothing logged.
- **Whose card?** is always asked — a caregiver's own card must never set the beneficiary's age.
- Old (pre-2019, unsigned XML) QR codes, blurry cameras or denied permission → silently back to voice.
- Demo video uses blurred / clearly-labelled sample data only.
- Decoder must be checked against UIDAI's published Secure QR specification before use.

Future (roadmap, unverified): the same scan → prefill pattern for a **UDID card**, which would supply certified disability %.

---

## 9. Repository layout

```
sahayak-setu/
├── app/
│   ├── page.tsx                  # the one screen
│   └── api/
│       ├── capabilities/route.ts # { sarvam: bool }
│       ├── stt/route.ts          # → Sarvam Saaras
│       ├── tts/route.ts          # → Sarvam Bulbul
│       └── extract/route.ts      # → Sarvam LLM (JSON)
├── components/
│   ├── MicButton.tsx  NeedCards.tsx  AnswerButtons.tsx
│   ├── ChatCard.tsx   ResultCard.tsx DocumentChecklist.tsx
│   └── NextStepCard.tsx
├── lib/
│   ├── speech/   sarvam.ts browser.ts scripted.ts index.ts
│   ├── core/     state-machine.ts rules.ts normalize.ts
│   │             explain.ts checklist.ts extract-local.ts
│   └── types.ts
├── data/         schemes.json prompts.hi.json prompts.en.json demo.json
├── public/audio/ greet.mp3 ask-age.mp3 ask-udid.mp3 …
├── tests/        rules.test.ts normalize.test.ts flows.test.ts
├── docs/         ARCHITECTURE.md
├── .env.example  # SARVAM_API_KEY=   (optional)
└── README.md     # npm i && npm run dev — works with no keys
```

---

## 10. Build order (P0 only)

1. `schemes.json` + rules engine + tests
2. Hindi normaliser (numbers, haan/nahi/pata nahi) + local keyword extractor
3. State machine + one-screen UI in **tap mode**
4. Pre-recorded prompt audio
5. Browser speech provider
6. Sarvam STT / TTS / extract routes
7. Scripted demo (`?demo=1`) → deploy to Vercel → record video

P1 after P0 works: Aadhaar Secure QR scan (section 8).

Not in scope: login, profiles, database, WhatsApp, IVR, document upload, OCR, multi-state rules.
