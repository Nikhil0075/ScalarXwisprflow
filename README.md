# सहायक सेतु · Sahayak Setu

**A voice-first guide to Indian government benefits** — for people who can't read forms, type, or navigate English portals. Two sectors today: **persons with disabilities and their caregivers**, and **farmers, sharecroppers and farm labourers**.

Open the link → tap the mic → speak in **Hindi, Hinglish, English or Odia (ଓଡ଼ିଆ)**. No signup, no login, no onboarding.

> *"Mera beta pandrah saal ka hai, chal nahi sakta, use wheelchair chahiye."*
>
> → 🟡 First get the disability certificate (UDID) — free, at the district hospital.
> → 🟡 Wheelchair scheme (ADIP) — possible once the certificate is made; full cost covered at your income.
> → 📄 Picture checklist of papers · 📍 Where to go · 🖨 Save/print

Built hands-free with **[Wispr Flow](https://wisprflow.ai)** for the *India Runs on Voice* hackathon.

---

## Run it (no keys needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000. That's it — no `.env`, no database, no account.

- **Demo mode:** tap ▶ next to the mic (or open `/?demo=1`) and pick a sample journey. It plays fictional sentences through the *same* logic as real speech.
- **Tests:** `npm test` (rules, Hindi number parsing, and all demo journeys end-to-end).

### Optional: UIDAI signature check

To verify Aadhaar QR signatures offline, download UIDAI's Secure QR public certificate from uidai.gov.in and save it as `public/uidai/secure-qr.cer`. Without it the scan still works and is labelled "signature not checked".

### Optional: conversational agent (Google ADK + Gemini)

Set `GEMINI_API_KEY` (free tier from Google AI Studio). Spoken or typed sentences then go through an agent built with **Google's Agent Development Kit (TypeScript)**: it understands messy speech, answers side questions ("certificate banwane mein paisa lagta hai?") from the official scheme data with a source link, and replies in Hindi, Odia or English. Taps and demo mode stay deterministic. If the agent is slow, out of quota or down, that turn silently uses the built-in parser.

- The agent can only act through tools: `set_facts`, `answer_confirmation`, `search_knowledge`, `check_eligibility`. Eligibility comes **only** from the rules engine; spoken numbers are always read back before use (enforced in code, not just the prompt).
- **Knowledge base:** `knowledge/` holds an official-source corpus built by `knowledge/pipeline/` — 228 sources, 4,712 chunks across two sectors (**disability**, shipped; **agriculture**, preview for the next sector pack), 906 glossary concepts in en/hi/Hinglish/or, sourced land-unit conversions. On the server, `lib/knowledge/corpus.server.ts` loads it through a quality gate (rejects OCR noise and legacy-font Hindi) and search is filtered by sector; the glossary bridges Hindi/Odia questions to English official text. Disability eval (right scheme or source in top 5): 96% English, 88% Hindi, 96% Hinglish, 96% Odia — `tests/knowledge.eval.test.ts`. Raw PDFs and zips (`knowledge/raw`, `knowledge/out`) are git-ignored.
- **Feels like a person, stays safe:** the agent may word the next question for this person ("और आपकी माताजी की उम्र?") but code checks it asks the same field; read-backs are always the exact app wording; it never asks its own questions (the app appends them). Finishing gives a personal spoken summary built only from the rules-engine results (every number checked against them, else the reviewed template). On the results screen people can keep asking by voice or text.
- **No made-up numbers:** every number and time period in an agent answer must appear in the person's words, the rules results or the retrieved official sources (`lib/safety/claims.ts`). If not, the agent gets one retry, then says honestly "इसकी पक्की जानकारी अभी मेरे पास नहीं है…" and points to the office/helpline.
- **Under-18 users:** Gemini's API terms restrict apps likely used by minors. Scholarship (student) journeys never reach Gemini (`AGENT_SKIP_NEEDS`, default `education`; enforced on the server), and the app states it is for adults and caregivers. See `docs/compliance/gemini-under-18.md` — get Google's written answer before a public launch.
- **No dead air:** 168 pre-recorded clips in `public/audio/` (Sarvam Bulbul, same voice) — every fixed question/greeting plays instantly (even without a key), and natural fillers ("एक पल रुकिए…", "मैं सरकारी जानकारी देख रही हूँ…") cover agent time. Re-record after changing wording: `npm run audio:build` (`tests/audio.test.ts` fails until you do).
- **Fast path:** short, clear answers ("हाँ", "पचास साल", "बटाई पर") skip the AI and are handled instantly (`lib/conversation/fast-path.ts`); questions, "लेकिन…" and long answers go to the agent. Voice commands "फिर से बोलिए", "धीरे बोलिए", "मुझे समय दो" work in all three languages.
- **Meaningful acknowledgements** ("अच्छा, अभी प्रमाण पत्र नहीं बना है।") before the next question, pre-recorded (`lib/conversation/acks.ts`).
- **Adaptive end-of-speech timing** by expected answer, plus a "⏳ I need more time" mode for anyone (`lib/conversation/endpoint-policy.ts`).
- **Document sample pictures:** every paper on the checklist has a simplified sample (stamped "नमूना / SAMPLE", placeholder numbers, no emblems) with a spoken "how to recognise it"; UDID shows the official white/yellow/blue bands (UDID Rules 2024 Gazette, p. 19).
- **From results to action:** "दफ़्तर में यह बोलिए" (what to say at the office), a replayable 1-2-3 checklist, and a household offer to check the other sector (only on tap).
- **Consent & honest privacy:** a short spoken notice on first mic use ("don't say Aadhaar number, bank details or OTP") with a buttons-only choice; the privacy line says we don't store data and that Sarvam/Google process speech.
- Model: `gemini-3.5-flash-lite` (≈1–3 s per turn). `gemini-3.8-flash` was tested and was slower (5–9 s) with truncated replies.
- `npm run test:agent` runs live scenarios against Gemini (uses quota).
- Free-tier note: Google may use free-tier prompts to improve its products; the app says so on screen when the agent is on.

### Optional: Sarvam AI voice

Copy `.env.example` → `.env.local` and set `SARVAM_API_KEY`. The app then uses Sarvam speech-to-text and Bulbul voices. Without it, it uses the browser's speech (Chrome) and tap mode. If Sarvam fails mid-conversation, it silently falls back.

- **Streaming speech:** new sentences play while Sarvam is still generating them (`/api/tts/stream`, MediaSource) — a long Hindi sentence starts ~2 s sooner. Browsers without MediaSource for MP3 (some iOS) use the whole-file path.
- **Talk over it:** in a voice conversation, speaking while the assistant talks stops it and starts listening (echo-cancelled mic level, nothing recorded). Off with `NEXT_PUBLIC_BARGE_IN=0`. Test on a real phone on loudspeaker before relying on it.
- **Live words while speaking** (optional): the mic streams to Sarvam's realtime speech-to-text through a WebSocket relay (`/api/stt-live`, key stays on the server), and the turn ends on Sarvam's voice detection. Measured: first words after ~0.5–1 s; final text ~1 s after the person stops.
  - On Vercel (Fluid compute): set `NEXT_PUBLIC_STT_LIVE=1`.
  - Locally (`next dev` can't upgrade WebSockets): `npm run stt:gateway`, then start the app with `NEXT_PUBLIC_STT_LIVE_URL=ws://localhost:3008`.
  - Off by default; any failure falls back to record-then-upload for the rest of the visit.

### Odia review

`npm run odia:review` writes `docs/odia-review.csv` (every Odia string with its English meaning and location: spoken/on-screen text, scheme data, and words the app listens for). A native speaker fills the "correction" column; `npm run odia:apply` writes the fixes back (whole strings only), then run `npm test` and `npm run audio:build`.

---

## How it works

```
Phone (all logic runs here)                         Optional server
┌───────────────────────────────────────┐          ┌──────────────────┐
│ One screen: mic · picture cards ·     │  audio   │ /api/stt  /api/tts│──▶ Sarvam AI
│ Haan/Nahi buttons · result cards      │ ───────▶ │ (holds the key)  │
│                                       │          └──────────────────┘
│ Speech adapter: Sarvam ▸ browser ▸ tap│
│ State machine → Hindi number parser → │
│ deterministic rules engine → reviewed │
│ templates → checklist + next step     │
└───────────────────────────────────────┘
```

- **AI never decides eligibility.** Speech becomes facts; fixed, source-linked rules (`data/schemes.json`) decide; reviewed templates explain.
- **Optional agent layer** (`lib/agent/`, `/api/agent`): Google ADK `LlmAgent` on Gemini, stateless per turn, tools wrap the same state machine, rules engine and keyless knowledge search (`lib/knowledge/search.ts`, BM25 + multilingual glossary over the scheme data).
- **Three-valued rules** (yes / no / unknown). Unconfirmed facts are "unknown". Missing documents never cause a hard "no".
- **Spoken numbers are read back** ("उम्र: 45 साल — सही है?") before they are used.
- **UDID first** — most benefits depend on the disability certificate, so it's always step one when missing.
- **Nothing is stored.** No database, no audio saved, no Aadhaar number asked. ↺ clears everything.
- **Optional Aadhaar QR quick start.** 📷 under the picture tiles reads the card's Secure QR *on the phone* (camera or photo), asks **whose card it is**, reads back "Ramesh, 45 साल, Lucknow — सही है?", then greets by name, skips the age question and shows the district on the next-step card. Only first name, age, state and district are kept, in memory. Old XML QRs, no camera or a blurry photo → straight back to voice. In demo mode a fictional sample card is available.

Full design: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Schemes covered

### Farmers (agriculture sector)

| | Scheme | Key rules (seed, quoted from official sources) |
|---|---|---|
| 🌾 | PM-KISAN | Families owning cultivable land; income-tax payers and some groups excluded · ₹6,000/year |
| 🌱 | Odisha CM-KISAN | Odisha residents 18+: small/marginal farmers & sharecroppers (₹4,000/yr), landless agricultural households (₹12,500) · shown only for Odisha |
| 🌧 | PMFBY crop insurance | All farmers incl. tenants & sharecroppers, for notified crops/areas, before the seasonal last date |
| 💳 | Kisan Credit Card | Cultivators incl. tenants — confirm exact rules at the bank (crop-KCC circular not yet in the corpus) |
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

## Project layout

```
app/            page + API routes (capabilities, stt, tts, agent)
components/     SahayakApp (one screen), ResultsPanel, AadhaarSheet
lib/core/       session state machine, rules engine, Hindi normaliser, extractor, templates
lib/speech/     Sarvam / browser / tap speech adapter
lib/aadhaar/    Secure QR decoder, signature check, camera scanner (all on-device)
lib/agent/      ADK agent (server) + client with fallback
lib/knowledge/  keyless search over official scheme data (Codex corpus plugs in here)
data/           schemes.json (rules + documents), demo.json (sample journeys)
tests/          vitest suites
```

## Design

"Living Voice Orb" direction: a warm saffron→coral orb that ripples with your voice, live word chips while you speak, "what I understood" chips that pop in, progress dots, synthesized sound cues + haptics on every tap, and an illustrated result card stack.

Illustrations in `public/illustrations/` were generated with OpenArt (Recraft V4.1, vector) and carry C2PA AI-provenance metadata. Font: Baloo 2 (Google Fonts, OFL).

## Limitations (honest)

- Central schemes only; state top-ups and local rules are not modelled.
- Scheme rules are a screening seed and must be re-verified against current official guidelines.
- Browser speech quality for Hindi varies by device; Sarvam is recommended for real use.
- **Odia voice needs Sarvam** (`od-IN` speech-to-text and voice). Few browsers have an Odia voice, so without a key Odia works as on-screen text + taps, and the app stays silent rather than mispronounce.
- Odia text was drafted by the developer tools and needs a native speaker's review (`*_or` fields in `data/schemes.json`, `lib/core/fields.ts`, components).
- Sarvam model names in `.env.example` should be checked against current Sarvam docs.
- The Aadhaar QR decoder was built from the public byte layout and tested with fictional cards only; test it with a real card (and the UIDAI certificate) before relying on it.

## License

MIT
