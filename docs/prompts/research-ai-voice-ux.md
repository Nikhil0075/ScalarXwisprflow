# Research prompt — making Sahayak Setu's voice assistant feel truly conversational

Paste everything below the line into a deep-research tool (Gemini Deep Research, ChatGPT deep research, Perplexity, etc.).

---

## Context (read carefully)

I'm building **Sahayak Setu**, a voice-first web app (Next.js 15 / React 19, runs in a phone browser, deployed on Vercel) that helps low-literacy people in India find and apply for government benefits. Two user groups: (1) persons with disabilities and their caregivers, (2) small farmers, sharecroppers and farm labourers. Languages: Hindi, Hinglish (code-mixed), English, **Odia**. Many users cannot read; everything is spoken. Zero onboarding: open link → tap mic → talk.

Current pipeline (one conversational turn):
1. Browser records audio (MediaRecorder + simple volume-based end-of-speech detection, ~1.2 s silence) → **Sarvam AI** speech-to-text (`saaras:v4`, codemix mode, `od-IN` for Odia).
2. A deterministic parser + state machine extracts facts (age, land size, certificate…) and decides the next question; a **deterministic rules engine** decides eligibility (the AI is never allowed to decide eligibility).
3. A **Google ADK (TypeScript) agent on Gemini** (`gemini-3.5-flash-lite`, ~1–3 s/turn) handles messy speech and side questions via tools (`set_facts`, `answer_confirmation`, `search_knowledge` over a BM25 index of ~4,700 official-document chunks, `check_eligibility`, `phrase_question`). The app, not the model, appends the next question; numbers are always read back for confirmation; summaries are checked so they contain no number the rules engine didn't produce.
4. Reply spoken with **Sarvam Bulbul** text-to-speech (`bulbul:v3`, voice "priya"); fixed questions and ~33 filler phrases ("एक पल रुकिए…") are pre-recorded MP3s played instantly while the agent works.

Typical wait today: ~1 s STT + 1–3 s agent + ~1 s TTS. It works, but it still feels turn-by-turn and somewhat robotic. **Goal: the most natural, warm, fast, interactive voice assistant possible for these users — without losing the safety guarantees above.**

## What I need researched

For every point give: what the evidence says (studies, official docs, production case studies), concrete numbers where they exist (latency, accuracy, cost), the exact product/API names and current versions (as of late 2026), and how it would fit *my* stack. Flag anything unverified or marketing-only. Prefer primary sources (official docs, papers, engineering blogs) and cite them.

### A. Speed and turn-taking (the biggest perceived-quality lever)
1. **Latency budgets** for voice agents: what end-to-end delay feels natural vs. robotic (human turn-gap research, voice-agent industry benchmarks)? Is ~3–5 s acceptable for low-literacy rural users or does it break trust?
2. **Streaming everything**: streaming STT (partial transcripts), streaming LLM output, streaming/chunked TTS that starts speaking the first sentence early. Does **Sarvam** offer streaming/WebSocket STT and TTS for Hindi and Odia? Latency figures? Browser-compatible?
3. **End-of-speech detection** (endpointing / VAD): better than a fixed 1.2 s silence — semantic turn detection, models like Silero VAD in the browser (WebAssembly/ONNX), adaptive thresholds for slow or hesitant speakers, people with speech impairments, noisy rural settings.
4. **Barge-in / interruption**: letting the user talk over the assistant; echo cancellation in mobile browsers; how production voice agents handle it.
5. **Backchannels and fillers**: research on conversational fillers ("hmm", "ek pal…"), how often and when they help vs. annoy; cultural norms in Hindi/Odia conversation; should fillers be pre-recorded or generated?

### B. Real-time voice models vs. my pipeline
6. **Gemini Live API (native audio)**: supported languages (is **Odia** supported? Hindi? code-mixing?), latency, function/tool calling during live audio, barge-in, pricing, browser/WebRTC integration, limits. Can it keep my hard guarantees (rules engine decides eligibility; exact read-back of numbers; no invented facts)?
7. Compare with: OpenAI Realtime API, Sarvam's own conversational/agent offerings, other Indic voice-agent platforms (e.g. Bhashini/ULCA services, AI4Bharat IndicTrans/IndicTTS, others you find). Odia quality specifically.
8. **Hybrid architectures**: e.g. a real-time model for conversation + my deterministic engine as a tool, or a fast small model for chit-chat + a slower checked path for facts. What do production teams in regulated domains (benefits, health, banking) do?

### C. Conversation design for low-literacy, multilingual users
9. Evidence from **ICT4D / HCI research** on voice services for low-literacy users in India (e.g. IVR/voice-forum studies like CGNet Swara, Avaaj Otalo, Kisan Call Centre usage, Gram Vaani): what made them trusted and usable? Common failure modes?
10. **Confirmation & repair strategies**: best ways to confirm numbers and recover from misunderstanding without frustrating users; how many retries before switching to buttons.
11. **Persona and tone**: female vs. male voice, formality (आप/ଆପଣ), speaking rate, how much empathy is appropriate, honorifics for elders; regional differences between Hindi belt and Odisha.
12. **Code-mixing**: handling Hinglish and Odia-English mixing in recognition and in replies.
13. **Accessibility for disabled users**: users with speech impairments (dysarthria), hearing impairments (captions, visual feedback, vibration), visual impairments (screen readers), intellectual disabilities (simplified language). Concrete design guidance and any speech-recognition approaches for atypical speech in Indian languages.
14. **Farmers specifically**: what they actually ask (e.g. PM-KISAN payment not received, eKYC, crop insurance claims), when they use phones (time of day, shared phones), literacy and trust patterns.

### D. Trust, safety and correctness
15. Patterns to prevent hallucination in **public-benefit / legal advice** voice assistants: grounding, citation, refusals, human handoff (e.g. to a helpline), how to say "I don't know" well in Hindi/Odia.
16. Privacy & consent for voice data of vulnerable users in India: DPDP Act 2023 obligations, what to tell users, data-retention for STT/LLM vendors (Sarvam, Google Gemini paid tier).

### E. Proactivity and engagement
17. Ways an assistant can be helpfully proactive without being pushy: suggesting related schemes across sectors (a farmer family with a disabled child), reminders, "what to say at the office" scripts, generating a spoken checklist the user can replay.
18. Channels beyond the web app: **WhatsApp voice notes**, IVR/missed-call, feature phones — cost, latency, and which reaches these users best.

### F. Measuring "excellent"
19. How to evaluate voice-agent UX: task-completion rate, time-to-answer, interruptions, repair turns, user-rated warmth/trust; lightweight field-testing protocols with 5–10 rural users; any public Hindi/Odia voice-agent benchmarks.

## Deliverable format

1. **Executive summary** (≤ 1 page): the 10 highest-impact changes ranked by (user-perceived impact × feasibility in 1–2 weeks), each with expected effect and evidence strength (strong / moderate / anecdotal).
2. **Comparison table** of real-time / streaming options (Sarvam streaming, Gemini Live, OpenAI Realtime, others): languages incl. Odia, latency, barge-in, tool calling, cost per minute, browser support, fit with deterministic guardrails.
3. **Recommended target architecture** for my stack (one diagram in text + bullet steps), keeping: rules engine decides eligibility, exact numeric read-back, citations, keyless fallback.
4. **Conversation design playbook**: 15–25 concrete rules with Hindi and Odia example phrasings (fillers, confirmations, repairs, empathy, "I don't know").
5. **Risks and open questions**, with what to verify before relying on each claim.
6. **Full source list** with links and dates.
