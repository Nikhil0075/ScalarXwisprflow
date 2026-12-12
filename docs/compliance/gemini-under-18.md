# Gemini API and under-18 users — status and next steps

**Issue (from the voice-UX research, §15.4):** Google's Gemini API Additional Terms restrict using the API in applications directed toward, or likely to be accessed by, people under 18. Sahayak Setu has journeys about children (UDID for a child, pre/post-matric scholarships).

**Scope (29 Nov 2026):** Sahayak Setu is a hackathon entry (Scaler x Wispr Flow) and is not planned for public release. The steps under "Before a public launch" only apply if that changes.

## What the app does today (version 1.0.0, 12 Dec 2026)

| Safeguard | Where |
|---|---|
| The app is framed for adults, parents and caregivers — shown on screen and spoken in the voice-consent notice | `T.adults`, `T.consent` in `lib/core/fields.ts` |
| **Scholarship (student) journeys never reach Gemini** — they run on the deterministic parser, rules engine and reviewed templates only. Enforced on the server (`/api/agent` returns 409) and in the client | `agentSkippedNeeds()` in `lib/agent/agent.server.ts` (env `AGENT_SKIP_NEEDS`, default `education`) |
| **The whole "Study & scholarships" sector, and every card marked as a child scheme, never reach Gemini.** Cards are answered from their official lines, other questions from official passages without AI (`/api/search`) | `MINOR_SECTORS` in `lib/core/open.ts`, `isMinorScheme()` in `lib/knowledge/open-catalog.server.ts`, `topicSkips()` in `lib/agent/agent.server.ts` |
| Long numbers are hidden before any words reach the model, and people in danger get helplines without it | `lib/safety/` |
| The whole AI layer can be switched off with no code change: remove `GEMINI_API_KEY` | keyless design |
| The agent model is one setting (`GEMINI_MODEL`) | `lib/agent/agent.server.ts` |

These reduce exposure; they do **not** by themselves establish compliance. Do not claim compliance in the pitch.

## Before a public launch

1. Ask Google for written clarification (draft below).
2. If the answer is restrictive: keep `AGENT_SKIP_NEEDS=education`, consider adding `udid` for child cases, or run the agent on a provider whose terms allow this audience (the agent is isolated behind `runAgentTurn`; tools and safety checks are provider-independent).
3. Re-read the Sarvam and Google data-retention terms for the production account (research §15.2–15.3) and update the on-screen privacy line if needed.

## Draft message to Google (edit and send from your account)

> Subject: Gemini API terms — public-benefits assistant used by adult caregivers
>
> Hello,
>
> We are building Sahayak Setu, a free voice assistant that helps adults in India — mostly parents and caregivers of persons with disabilities, and small farmers — find government benefits. Some benefits are for children (e.g. a disability certificate for a child, school scholarships), but the person using the app is the adult caregiver.
>
> Our safeguards: the app states it is for adults and caregivers; journeys most likely used directly by students (scholarships) do not use the Gemini API at all; eligibility is decided by deterministic rules, not the model; we do not store conversations.
>
> Could you confirm whether this use is permitted under the Gemini API Additional Terms regarding users under 18, and whether any additional measures are required?
>
> Thank you.
