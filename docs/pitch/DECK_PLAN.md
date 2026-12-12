# Pitch deck plan

> Written on 30 November 2026 for round 2. For the final, use the version 1.0.0 numbers: 18 kinds of help, 123 scheme cards, 829 registered official sources, 8,235 passages, 177 recorded clips (see the [README](../../README.md)).

Rules from the organisers: PDF, max 10 MB, no slide limit. **Judges read the words, not the pictures**, so every key point is written as text. Must cover: (1) problem and solution, (2) who it is for and how many, (3) what it depends on and what happens if it gets costly or stops, (4) launch plan. Numbers come only from [RESEARCH.md](RESEARCH.md), each with its source on the slide.

## Outline

| # | Slide | Key text |
|---|---|---|
| 1 | Cover | Sahayak Setu — just speak, get government help. Live link · YouTube · GitHub. |
| 2 | Problem | Help exists for almost every need, but the way in is English portals, long forms and typing. Only **28.8%** of persons with disabilities had a disability certificate (NSS 2018) — the paperwork itself is the wall. |
| 3 | Solution | One screen, tap and speak (Hindi, Hinglish, English, Odia), no signup. Asks only what matters, reads every number back, ends with the first step, papers, samples, what to say at the office. |
| 4 | How it works | Speech → facts → fixed rules engine decides → AI explains. "The AI never decides who is eligible." |
| 5 | Trust & safety | Read-backs, number checks against official sources, honest "I don't know", nothing stored, Aadhaar number never taken, students kept off Gemini. |
| 6 | Who it is for | Persons with disabilities + caregivers; farmers, sharecroppers, labourers; people who can't read forms; Hindi and Odia speakers. |
| 7 | How many | 2.68 crore PwD (Census 2011, likely undercount) · 2.2% prevalence (NSS 2018) · 1.31 crore UDID cards issued, 14.8 lakh pending · 14.6 crore farm holdings, 86% small/marginal · 9.4 crore PM-KISAN farmers · 3.75 crore Odia speakers · 55 crore rural mobile connections. |
| 8 | What it depends on | Sarvam (listen + speak), Gemini via Google ADK (agent), Vercel (hosting), official sources (knowledge). Prices + ≈ ₹6 per conversation estimate; ₹0 with no keys. |
| 9 | If it gets costly or stops | Keyless fallback table; rules on the phone; providers swappable via env; cheaper voices (Bulbul v4 Flash), more pre-recorded lines; Bhashini / open Indic models to evaluate. |
| 10 | Launch plan — step 1: listen first in Odisha | see below |
| 11 | Launch plan — step 2: Odisha government, then every state | see below |
| 12 | Built in the hackathon / next | Two sectors, 4 languages, 228 official sources, tests, Docker, keyless; finale plan; team. |

## Launch plan (the founder's own approach)

**Step 1 — Start in my own state, Odisha, and learn how people really hear it (before any launch).**
- Sit with Odia-speaking families, caregivers and farmers and play the app's voice to them. Find which words and sentences they understand at once, without doubt, and which ones confuse them.
- Special focus on **English short forms inside Odia speech**. Today the Odia text says *UDID, ADIP, CSC, KCC, PMFBY* in English letters (e.g. "ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର ଓ UDID କାର୍ଡ"), so the voice spells them out. Test whether people know them, and whether a plain Odia name ("disability card", "farm credit card") or the short form plus a one-line explanation works better.
- Use the app's existing review loop: `npm run odia:review` exports every Odia line to a sheet, native speakers correct it, `npm run odia:apply` writes it back, and the voice is re-recorded.
- Measure: did they finish without help, did they understand the first step, could they repeat what to take to the office.

**Step 2 — Take it to the Odisha government through the proper procedure.**
- Present the tested Odia version, with the field findings, to the departments that run these schemes — for example the Social Security & Empowerment of Persons with Disabilities (SSEPD) Department and the Agriculture & Farmers' Empowerment Department — and the state IT agency (OCAC) for hosting and integration. *(Confirm exact department names and the proposal process before the slide says it.)*
- Ask for a district pilot: deploy at CSCs, district hospital UDID camps and Krishi/agriculture offices, where people already come for help.
- Explore Startup Odisha / state innovation programmes as the formal route. *(To confirm.)*

**Step 3 — Replicate state by state.**
- The app is built for this: each scheme is data (rules, questions, papers, sources) and each language is a set of reviewed lines + recorded voice. A new state = its schemes + its language review + the same Step 1 listening study.
- Reach: India has **5.67 lakh** functional CSCs, **4.41 lakh** at Gram Panchayat level (PIB, Oct 2025) — the existing assisted-service network to plug into.

Wording rule for the deck: no partnership exists yet, so say "will approach / will pilot", never "partnered with".

## Still needed from the team

- Team slide: names and roles (or drop the slide).
- Any real contacts (NGO, CSC operator, DDRC, FPO, department official) — a named contact makes the launch plan much stronger.
