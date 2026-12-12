# Agent + RAG + Odia — plan

> **This is the plan from 28 November 2026, kept for the reasoning. It is built, and has moved on since.** For how it works now see
> [ARCHITECTURE.md](ARCHITECTURE.md). Main differences in version 1.0.0:
> - Gemini through ADK TypeScript was chosen (option B/C), not Claude. With Google Cloud set up it runs on Vertex AI in Mumbai, with a
>   backup region.
> - The tools are `set_facts`, `answer_confirmation`, `search_knowledge`, `check_eligibility`, `phrase_question`, `find_schemes` and
>   `open_scheme`.
> - Papers, amounts and where to go are read from the official card before the agent is asked.
> - The corpus is in place: 8,235 passages in 18 sectors. Meaning-based search uses Vertex AI RAG Engine; the keyless search is BM25.

Status: **agent built 28 Nov 2026** (ADK TypeScript 2.5 + Gemini `gemini-3.5-flash-lite`, ~1–2 s per turn, live tests in `tests/agent.live.test.ts`). Knowledge search uses a seed built from `data/schemes.json` until the Codex corpus lands. Researched 28 Nov 2026. Round 2 build window ends ~1 Dec 2026, so this is ordered to ship something real in 3 days.

## Principles that don't change

1. **Repo still starts with no keys.** The agent is an *upgrade layer*. Without `GEMINI_API_KEY` (or `SARVAM_API_KEY`) the app runs today's deterministic flow, and RAG search still works offline (keyword index, no embeddings needed).
2. **The LLM never decides eligibility.** It can only call `check_eligibility`, which runs the existing rules engine (`lib/core/rules.ts`). It explains results; it can't change them.
3. **Every answer is grounded.** Free-form answers come from retrieved chunks and carry a source link; if retrieval finds nothing good, the agent says it doesn't know and points to the helpline/office.
4. **Speech-sized replies.** Short sentences, one question at a time, read back numbers — same UX as now.

## Which LLM / framework (checked 28 Nov 2026)

You have a **Claude API key**. ADK's own model docs (adk.dev → Models → Anthropic) say: *"In TypeScript, Claude is available through Google Cloud Agent Platform only"* — i.e. ADK-TS + Claude needs a Google Cloud project with Claude enabled on Vertex, **not** an Anthropic API key, and its TS `Claude` class doesn't stream. A direct Anthropic key works with ADK only in Python, Go, Java or Kotlin.

| Option | Works with your Claude key? | Effort in 3 days | Notes |
|---|---|---|---|
| **A. Anthropic SDK tool runner inside Next.js** (`@anthropic-ai/sdk`, `betaZodTool` + `client.beta.messages.toolRunner`) | ✅ | Low — same repo, same tools | Streaming, prompt caching, zod tools. Not ADK. **Recommended.** |
| B. ADK TypeScript + Gemini | ❌ needs `GEMINI_API_KEY` | Low–medium | Keeps the "ADK" label; Node ≥ 24.13 per quickstart |
| C. ADK TypeScript + Claude via Vertex | ❌ needs GCP project + billing | Medium | No streaming in TS |
| D. ADK **Python** service + `AnthropicLlm` | ✅ | High — second service to deploy | Real ADK + Claude, but two deployments and cross-service session state |

Model (option A): `claude-opus-5-5` ($4 / $20 per M tokens) with `output_config.effort: "low"` for speech-speed replies; system prompt + tool list cached. Rough cost: a few US cents per conversation turn before caching. Cheaper/faster tiers (`claude-haiku-5-5`, `claude-sonnet-5-5`) are a one-line switch if you choose them. Anthropic's hosted *Managed Agents* would run the loop for us, but a per-session container is overkill for sub-second voice turns whose tools live in our own code.

Keys in `.env` today: only `SARVAM_API_KEY`. Add `ANTHROPIC_API_KEY=` (never committed; `.env.example` gets the empty name).

## Why Google ADK for TypeScript (if option B/C is chosen)

- `@google/adk` (ADK for TypeScript, 2.0 GA per adk.dev) runs in Node — same stack as our Next.js app, so **no separate Python service** to deploy. Tools are `FunctionTool` with zod schemas; agents are `LlmAgent`.
- Default model: Gemini (`gemini-flash-latest`, key `GEMINI_API_KEY`). ADK docs also list OpenAI-compatible / LiteLLM model routes — candidate for Sarvam-105B later (unverified in TS).
- ⚠ Docs disagree on Node version (README: ≥ 20.19; quickstart: ≥ 24.13). This machine has Node 22.17 — check the package's `engines` on install; upgrade Node if needed (also set on Vercel).

## Agent design

```
Phone ── speech (Sarvam STT / browser) ──▶ /api/agent (Next.js route, Node runtime)
                                               │
                                     ADK LlmAgent "sahayak"
                                               │ tools
        ┌──────────────┬───────────────┬───────┴────────┬──────────────────┬───────────────┐
  extract_facts   check_eligibility  search_knowledge  get_documents   find_office
  (normalize.ts + (rules.ts — the    (BM25 + glossary  (documents for  (office types,
   extract.ts,     only source of     expansion over    chosen schemes) Odisha DSSO list)
   now + Odia)     eligibility)       knowledge/ chunks)
```

- Session state = today's `Session` object (needs, facts, confirmed flags). The agent reads/writes it only through tools, so the state machine's guarantees (read-back of numbers, "pata nahi" never re-asked) still hold.
- Two kinds of turns:
  - **Screening** ("mere bete ko wheelchair chahiye") → agent drives the same question order via `extract_facts` / `check_eligibility`.
  - **Open questions** ("UDID card kitne din mein banta hai?", "ପେନସନ କେବେ ଆସିବ?") → `search_knowledge` → answer from L1/L2 chunks, cite L3.
- Guardrails: max 4 tool calls per turn, 8 s budget, then fall back to the deterministic prompt. Refuse/redirect anything unrelated to benefits.

## RAG

- Corpus built by Codex → `knowledge/processed/chunks.jsonl` + `glossary/terms.jsonl` + `catalog/*.jsonl` (prompt: `docs/prompts/codex-knowledge-base.md`).
- **Keyless retrieval first:** a prebuilt BM25 index (MiniSearch or similar, generated at build time) + query expansion through the glossary (spoken Hinglish/Odia variants → canonical terms in all languages) + filters (scheme, level, jurisdiction, language).
- **With a key:** add Gemini embeddings and rerank (hybrid). Optional; measured on `knowledge/eval/questions.jsonl` (recall@5 target ≥ 0.8 before switching on).
- Raw PDFs (50–200 MB) stay out of git; only processed text + index are committed.

## Odia (ଓଡ଼ିଆ)

Verified on Sarvam docs (28 Nov 2026): STT `saaras:v4` supports `od-IN` (incl. `codemix` mode); TTS `bulbul:v3` supports `od-IN` (our speaker `priya` is a v3 voice). Browser speech for Odia is unreliable, so **Odia voice needs the Sarvam key**; keyless Odia = Odia screen text + tap.

Work: add `Lang = "or"` → Odia strings for every UI text, question, chip, outcome and scheme name; Odia number words/digits (୦–୯), yes/no/"don't know" in the normaliser; language detection by script (U+0B00–U+0B7F); Sarvam locale `od-IN`; a 3-way language switch (हिं / EN / ଓଡ଼ିଆ). Hinglish stays auto-detected inside `hi`. Odisha schemes (e.g. Madhu Babu Pension Yojana) only once the corpus gives official numbers — web sources currently disagree on amounts.

## 3-day order

| Day | You | Me |
|---|---|---|
| 28–29 Nov | Run Codex corpus prompt (P0 + Odisha first) | Odia language end-to-end + tests; you test by voice |
| 29–30 Nov | Review Odia translations | ADK agent route + tools + keyless BM25 search over whatever corpus exists; eval on questions |
| 30 Nov–1 Dec | Record demo (incl. Wispr Flow) | Deploy (Vercel), deck PDF, README |

Cut line if time runs out: Odia + agent answering open questions from P0 corpus. Embeddings, wider catalog and Odisha schemes move to the finale (13 Dec).
