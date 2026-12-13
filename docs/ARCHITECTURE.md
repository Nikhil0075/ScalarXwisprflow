# Sahayak Setu: technical reference

Version 1.0.0 (12 December 2026). Diagrams and the product overview are in the [README](../README.md#architecture); this
file covers the rules behind them, and where each one lives in the code. What changed and when: [CHANGELOG](../CHANGELOG.md).

> **Design rule #1: zero onboarding.** Open the link → speak. No signup, no login, no tutorial.

---

## 1. Who we design for

Most users **cannot read**, some can read a little, few are comfortable with apps. So:

| Principle | What it means in the product |
|---|---|
| **Speak, don't type** | One big mic button. Typing exists only as a small fallback (⌨). |
| **Hear, don't read** | Every card, question and result can be spoken. A papers answer names the whole list aloud, never "it is on the screen". |
| **Pictures over words** | Kinds of help, schemes and papers are pictures with one short line. |
| **One question at a time** | Yes / No / Don't know buttons are always shown. |
| **No setup** | Language is detected from speech. Voice consent is asked once per visit. |
| **No dead ends** | Every answer ends with where to go or whom to call. |
| **Honest** | When no official source confirms something, the app says so and points to the office. |

---

## 2. Order of work for one sentence

The phone (`handle` in `components/SahayakApp.tsx`) and the server (`app/api/agent/route.ts`) apply the safety checks in the
same order. The server repeats them because it must not trust the phone.

| # | Step | Code | AI? |
|---|---|---|---|
| 1 | Hide numbers of 10 or more digits, in any script and with any separators | `lib/safety/private-numbers.ts` | no |
| 2 | Someone in danger → helplines with call buttons | `lib/safety/urgent.ts` | no |
| 3 | Voice command: repeat, slower, more time (phone only) | `lib/conversation/fast-path.ts` | no |
| 4 | Fake papers or a tout → fixed warning | `lib/safety/fake-papers.ts` | no |
| 5 | "Where is the nearest …?" → nearby offices (phone only) | `lib/core/nearby.ts` | no |
| 6 | Papers for the UDID card → fixed answer from the rule | `lib/core/udid-papers.ts` | no |
| 7 | Question planner: scheme, state, what is asked; answer from the card | `lib/core/workflow.ts`, `lib/core/conditions.ts` | no |
| 8 | Short answer the parser fully understood | `lib/conversation/fast-path.ts` | no |
| 9 | Scholarship and child schemes: rules, or official passages without AI | `/api/search` | no |
| 10 | Everything else | `/api/agent` | yes |
| 11 | The agent failed: the local flow takes the turn | `lib/core/session.ts` | no |

The phone's planner needs the scheme cards. If the first question arrives before they have loaded, it waits up to
4 seconds for them.

### Question planner

- **Which scheme:** named in the words in any script, also by sound (`lib/core/sound.ts`), else the card that is open.
- **Which state:** widow and old-age pensions differ by state. If the state is not known, the planner asks for it once, keeps
  the question, and answers it as soon as the state is said.
- **What is asked:** papers, amount, where to go and card conditions (age, first or second child, loan repaid, village or
  city) are read from the card. Other questions go to the agent, with the card open.
- **Changes of mind:** "now Bihar", "now Mudra" and "no, I'm from UP" move card, answer and source together.

---

## 3. Listening

Code: `lib/speech/index.ts`, `lib/speech/realtime-relay.ts`, timing in `lib/conversation/endpoint-policy.ts`.

| Path | When | How |
|---|---|---|
| Live words | Sarvam key and `NEXT_PUBLIC_STT_LIVE=1` (or a gateway URL) | Mic → WebSocket relay → Sarvam realtime |
| Record, then upload | Sarvam key, live words off or failing | Mic → `/api/stt` |
| Browser recogniser | No Sarvam key, or the speech service is down | Chrome's own recogniser |
| Tap mode | None of these | Pictures and buttons |

One microphone stream is shared by listening, live words and barge-in, because Android Chrome can return a silent stream
when a page opens the mic again and again.

**Nothing said is lost.** Recording starts with the mic and is kept until the turn ends. If the live service is late or drops
out, the recording is uploaded instead.

**Nothing unsaid is used.** Every measured turn keeps the loudest level the mic delivered. If it stayed below 0.0002 (digital
silence; even a quiet room is far louder):

- the turn waits the normal 6–10 seconds, because some phones send pure silence until a person speaks;
- it then ends as `mic-silent`, the mic is released, and nothing is uploaded, shown or sent to the agent;
- words the speech service may have returned for that turn are ignored;
- **no other recogniser is started.** Chrome's recogniser opens its own input, which the app cannot check. Before version
  1.0.0 the app did hand over to it, and in 7 of 34 silent test turns it answered words nobody had said;
- the next press opens the mic afresh. After two silent presses in a row the app says that no sound arrived. ↺ clears the count.

The browser recogniser's own input cannot be measured. On a device with no Sarvam key it is the only option, so this check
does not cover it.

**While someone speaks,** words are checked as they arrive. Danger words show as `•••` and open the help screen after one
second, unless the sentence turns out to be a denial. Numbers are hidden from the 7th digit.

**Who ends the turn:** a pause (automatic), a second tap or releasing the button (manual), or ✕, which throws the words away.

---

## 4. Speaking

1. A pre-recorded clip, if the sentence is fixed: 177 clips in `public/audio/`, made by `npm run audio:build`.
   `tests/audio.test.ts` fails when a fixed sentence has no clip.
2. Sarvam Bulbul, streamed, or as a whole file where the browser can't stream MP3.
3. The browser's voice. Odia stays silent rather than mispronounced.

---

## 5. Two kinds of sector

| | Interview | Open |
|---|---|---|
| Sectors | Disability, farming | The other 16 |
| Flow | Questions → read-back → eligibility results | Card → questions about it |
| Data | `data/schemes.json`, `data/agriculture.json` | `data/open-sectors.json`, `public/data/open-schemes.json` |
| Decides eligibility? | Yes, by the rules engine | No. It states the official conditions |

### Rules engine (`lib/core/rules.ts`)

- Input is confirmed facts only; an unconfirmed fact counts as `unknown`. Logic is three-valued.
- Missing papers affect readiness and never cause a "no". Correcting any fact runs every scheme again.

| Outcome | Card | Meaning |
|---|---|---|
| `potentially_eligible` | 🟢 | Looks eligible |
| `needs_documents` | 🟡 | Possibly eligible, papers first |
| `needs_information` | 🔵 | Asks the next question |
| `criteria_not_met` | ⚪ | Not now, why, and what to do instead |
| `policy_review_required` | 🟠 | Rules are changing: confirm with the office |

### Scheme cards (`scripts/build_open_catalog.py`)

- Every line needs a word-for-word quote on an official page. Without one, it stays empty.
- A card can hold lines for single states. A person sees the national lines and their own state's, never another state's
  (`cardInRegion` in `lib/core/open.ts`).
- A state's own scheme comes before the national one.

---

## 6. The agent (`lib/agent/agent.server.ts`)

Google ADK with `gemini-3.5-flash-lite`, stateless, 9-second limit.

- **Tools:** `set_facts`, `answer_confirmation`, `search_knowledge`, `check_eligibility`, `phrase_question`, `find_schemes`,
  `open_scheme`.
- **Checks on every free reply**, each with one retry and then an honest "I'm not sure":
  - numbers and time periods must come from the person, the rules or the sources (`lib/safety/claims.ts`);
  - papers must be listed by the card or a source of that turn (`lib/safety/papers.ts`);
  - one script per reply.
- **Backup region** (`lib/agent/backup-gemini.ts`): on Vertex AI, Mumbai is asked first. If it has not answered in 2 seconds, or
  fails, the same request also goes to Google's global region and the first answer wins. Those requests may be processed
  outside India. `GEMINI_VERTEX_BACKUP_LOCATION=off` turns this off.
- Two failures in a row, and the rest of the visit uses the local flow.

---

## 7. Knowledge search (`lib/knowledge/`)

- 829 registered official sources and 8,235 passages in 18 sectors, with a glossary of 1,104 terms in English, Hindi, Hinglish and Odia.
- Built-in search: BM25 with glossary expansion, no key needed. With Google Cloud set up, the agent uses Vertex AI RAG Engine, one
  store per sector, and falls back to the built-in search.
- State filter (`states.ts`): a question that names a state gets that state's pages first. Pages of other states are left out.
- Building the corpus: [knowledge/pipeline](../knowledge/pipeline/README.md). Running it on Google Cloud: [knowledge/dataplatform](../knowledge/dataplatform/README.md).

---

### Nearest offices

`scripts/fetch-offices.py` gets the named offices and towns of each state from OpenStreetMap, and `scripts/build-nearby.ts`
sorts them into kinds with the rules in `lib/nearby-kinds.ts`. The rules leave a place out when its name is unclear: private,
eye, dental and Ayurvedic hospitals are not "government hospital", and neither are ESI and CGHS ones, which serve members only.
Office names differ by state (Karnataka: Taluk Office, Deputy Commissioner, Bangalore One), so `scripts/build-nearby.ts` lists the
states whose names have been checked. `lib/nearby.server.ts` reads the file and returns the five
nearest within 25 km, or 60 km if there is nothing closer. Offices that exist in every village or block have a shorter reach
(8 to 40 km), because a far one only means the near one is missing from the map.

A place name is matched by sound (`placeIn`), so "मुजफ्फरपुर", "Muzaffarpur" and a small mishearing all work. The user's own
state comes first when two towns share a name.

## 8. API routes

| Route | Does | Needs |
|---|---|---|
| `GET /api/capabilities` | Which optional layers are on | – |
| `POST /api/stt` | Recording → text | Sarvam |
| `/api/stt-live` | WebSocket relay for live words, 60 s at most | Sarvam, Vercel |
| `POST /api/tts`, `/api/tts/stream` | Text → speech | Sarvam |
| `POST /api/agent` | One agent turn, or the spoken summary | Gemini |
| `GET /api/agent` | Wakes the server | Gemini |
| `POST /api/search` | Official passages without AI | – |
| `POST /api/nearby` | Nearest offices to a point, or where a town is | – |

Pages: `/` (the app), `/data` (freshness of the official data), `/mic` (microphone check).

---

## 9. Data and privacy

| Data | Where it lives |
|---|---|
| Rules, cards, clips | Git (static files) |
| Conversation and facts | The phone's memory; gone on ↺ or when the tab closes |
| Voice consent | `sessionStorage`, for this visit |
| Audio | Passes through to Sarvam, never stored by us |
| Words | Pass through to Gemini when the agent is on, with long numbers hidden |
| Location | Asked only after a tap. Rounded to about 1 km on the phone, sent to our own server, not stored; cleared on ↺ |
| Server logs | Timing and tool names, never what was said |
| Aadhaar number, bank details, OTP | **Never asked** |

---

## 10. Aadhaar Secure QR (optional)

Code in `lib/aadhaar/` (`secureQr.ts` decoder, `verify.ts` signature check, `scanner.ts` camera or photo, `sample.ts` fictional
card) and `components/AadhaarSheet.tsx`; tests in `tests/aadhaar.test.ts`.

| What we take | What we never take |
|---|---|
| First name (greeting), date of birth → **age**, state and district | Aadhaar number (not in the QR anyway), reference ID, gender, photo, full address, email and mobile hashes |

- QR reading: the browser's `BarcodeDetector` where available, else `jsqr`.
- Decoding and the signature check run entirely in the browser. QR data never goes to a server.
- The byte layout was checked against the open-source pyaadhaar decoder. **Still to do:** check it against UIDAI's own Secure QR
  document and a real card.
- UIDAI's certificate is not bundled. Place it at `public/uidai/secure-qr.cer`; without it the card is shown as "signature not checked".
- **Whose card?** is always asked: a caregiver's own card must never set the age of the person who needs help.
- Old unsigned QR codes, blurry photos or a denied camera go back to voice.
- Demo mode (`/?demo=1`) has a fictional sample card.

---

## 11. Checks before a release

1. `npm run typecheck`, `npm test`, and a production build.
2. `npm run live:check -- <url>` against the running site. Locally 16 of 17 pass, because live words over WebSocket exist only on Vercel.
3. [TEST-SHEET.md](TEST-SHEET.md) by hand on a phone, for anything about the microphone or safety.
4. After changing a fixed sentence: `npm run audio:build`.

Not in scope: login, profiles, a database, WhatsApp, phone calls, document upload.
