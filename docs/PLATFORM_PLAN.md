# From one sector to a platform: disability → farmers

> **This is the plan from 28 November 2026, kept for the reasoning.** In version 1.0.0 the app has 18 sectors. The 16 added in
> December do not use the "sector pack" below: they are official scheme cards without an interview, so one data file
> (`public/data/open-schemes.json`) was enough. Disability and farming keep their interview. See
> [ARCHITECTURE.md](ARCHITECTURE.md#5-two-kinds-of-sector).

Status: **farmer sector built 28 Nov 2026** — sector model in `lib/core/sectors.ts`, farmer schemes in `data/agriculture.json`, speech in `lib/core/farm.ts`, two-sector home, sector-aware agent and search; 105 offline + 10 live tests. The JSON 'pack' extraction below is still the next refactor (needs/fields are TypeScript unions for now). Knowledge base prompt: `docs/prompts/codex-farmer-knowledge-base.md`.

## Why farmers fit

- **Same people, same barrier.** Rural, low-literacy, more comfortable speaking than reading forms. The voice-first, zero-onboarding design already fits them.
- **Big, repeated need.** Farmers deal with many schemes: income support, crop insurance, credit, pension, subsidies, plus state schemes on top. The most common real problem isn't "which scheme?" but "**why did my money stop?**" (eKYC, land seeding, Aadhaar–bank linking). A voice helper that explains the fix in Hindi or Odia is very valuable.
- **The groups overlap.** Many caregivers are farm families, and farmers with disabilities need both sectors.
- **It proves the architecture.** If a new sector is mostly *data* (schemes, questions, words) plus a little code, judges see a platform rather than a single app.

## What stays the same

Voice and tap UI, the orb, read-back of numbers, the four languages, Aadhaar QR, the rules engine's three-valued logic, keyless fallback, ADK agent and tools, knowledge search, quality gate, and privacy rules. None of these are specific to disability.

## What changes: "sector packs"

Today some disability specifics are hard-coded in TypeScript. Each sector becomes a data pack:

```
data/sectors/
  disability/  sector.json   (name, icon, tiles, illustrations)
               fields.json   (questions + answer chips in hi/en/or, numeric flag, ask order)
               schemes.json  (rules, documents, where to go — today's data/schemes.json)
               words.json    (parser keywords: needs, devices, units — today's extract.ts lists)
  agriculture/ (same files)
```

| Today (hard-coded) | Becomes |
|---|---|
| `Need` / `FieldId` TypeScript unions | strings validated against the active pack |
| `FIELDS`, `NEED_CARDS`, tiles in `SahayakApp` | `fields.json` / `sector.json` |
| UDID special case + `after_udid` outcome | generic **prerequisite** rule: "scheme X needs Y first" (UDID for disability; land record / Aadhaar-seeded bank account for farmers) → outcome `after_prerequisite` |
| Keyword lists in `extract.ts` | `words.json` per pack; number, yes/no and language parsing stay shared |
| `requiredFields` always asking about the certificate | each pack declares its gate question(s) |
| Agent prompt naming 4 disability schemes | prompt built from the pack; search filtered by `domain` |

**New in the farmer pack:**
- **Land-size parsing** with local units (bigha, guntha, decimal, acre) converted to hectares per state, using the official factors Codex collects. Read back as "2 बीघा (≈ 0.5 हेक्टेयर) — सही है?" ("2 bigha (≈ 0.5 hectare) — is that right?").
- **Exclusion questions** asked only when they decide the result: income-tax payer, government job or pension.
- **A "my payment stopped" flow:** a short checklist (eKYC done? land seeded? Aadhaar linked to bank?) answered from the knowledge base. It's guidance, not a verdict.

## Home screen with two sectors (still zero onboarding)

- The orb stays first. "Bolo" works for everything, and the parser or agent routes by what's said ("pension", "wheelchair" → disability; "PM Kisan", "fasal", "zameen" → farmers).
- Below it, **two big picture cards**: ♿ दिव्यांग सहायता (disability support) / 🌾 किसान योजना (farmer schemes). Tapping one shows that sector's 4 need tiles. That's one extra tap only for people who tap instead of speak.
- One session can switch sectors ("aur kisan ka bhi batao" = "tell me about farmer schemes too") without losing facts both sectors share: age, state, BPL, bank account.

## Effort (after the Codex farmer corpus lands)

| Step | Est. |
|---|---|
| Refactor disability into a pack (no behaviour change; all 93 tests must still pass) | ~1 day |
| Farmer pack: fields, words, rules for PM-KISAN, PMFBY, KCC, PM-KMY and the Odisha scheme, plus land units | ~1–1.5 days |
| Two-sector home, agent prompt per sector, search by domain | ~0.5 day |
| Tests: farmer demo journeys, eval recall, live agent | ~0.5 day |

## Timing recommendation

Round 2 closes ~1 Dec; the finale is 13 Dec.

1. **Round 2:** submit the disability product as it is, polished and focused. Changing the core structure 2 days before the deadline risks breaking a working demo. The deck has a "platform" slide: same engine, a farmer pack next.
2. **Now, in parallel:** Codex runs the Hindi/Odia repair, then the farmer corpus. Neither touches app code.
3. **2–12 Dec:** pack refactor and farmer sector. At the finale, demo both live, including "PM Kisan ka paisa nahi aaya" in Odia. Showing a second sector built in about a week is the scalability proof.

## Risks

- **Rules accuracy:** farmer exclusions and state schemes change often. Every rule needs a quote and source, unverified revisions show as "confirm with office" (as today), and results are never presented as approval.
- **Land units vary by district** (bigha). Read the converted value back, and say "confirm at the tehsil" when the factor is uncertain.
- **Personal data:** never ingest beneficiary lists. Status checks link to the official portal; we never ask for an Aadhaar or account number.
