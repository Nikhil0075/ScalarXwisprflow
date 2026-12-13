# What changed

Newest first. Numbers in brackets are pull requests.

## 1.1.0 — 13 December 2026

### Find the nearest office
- A green 📍 button on every card with a place to go, on the result and under a missing paper. It lists the nearest offices of the
  kind the card names, with the distance and the way.
- Works by voice too: "सीतापुर में सबसे नज़दीकी अस्पताल कहाँ है?"
- Uses the phone's location, or a district or town said or typed in Hindi, Odia or English.
- The places are the app's own copy of OpenStreetMap. No map service is asked, and the location is not stored.
- Where the map has no such office, the app says so and offers a Google Maps search.
- Places are loaded for 17 states and territories so far: Assam, Bihar, Chhattisgarh, Delhi, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Madhya Pradesh, Maharashtra, Odisha, Punjab, Rajasthan, Uttar Pradesh, Uttarakhand and West Bengal.
- 659 automatic tests.

## 1.0.0 — 12 December 2026

The hackathon final. Eighteen kinds of help instead of two, and three rounds of testing on the live site.

### Microphone
- **A silent microphone no longer produces answers.** The app used to pass a silent turn to the browser's own recogniser, which
  listens to an input the app cannot check. In 7 of 34 silent test turns it returned words, and the app answered them. The turn
  now ends quietly, and the next press tries again. After two silent presses in a row the app says that no sound arrived.
- Someone who takes a few seconds to start is still heard: the wait is the normal 6–10 seconds, also when the phone sends pure silence.
- Recording starts with the mic, so nothing is lost when the live service is slow or drops out. Speaking over the greeting keeps
  the first words. (#10)
- Words appear under the mic, which no longer moves. ✕ stops it. (#9)

### Safety
- Official helplines at once, without AI, for someone who doesn't want to live, for violence, and for danger signs in pregnancy.
  Also for someone asking on behalf of another person. A denial ("he does not hit me") is not an emergency. (#5, #10, #13)
- Aadhaar, bank and phone numbers are hidden in any script and with any separators, also while speaking. (#5, #13)
- Fixed warning about fake papers and touts, with the Aadhaar helpline 1947. (#10, #13)
- The AI may name a paper only if an official source lists it. (#6)

### Answers
- 16 new sectors with 123 official scheme cards, every line quoted from an official page. (#1, #4)
- A planning step reads papers, amounts, conditions and where to go straight from the card, without AI. (#9, #13)
- The state's own pension card comes first, and the full papers list is spoken. (#7, #8)
- Changing the state or the scheme moves the card, the answer and the source together. (#10, #13)
- "Which papers for UDID?" has a fixed answer from the 2024 rules. (#11)
- A sample picture for every paper. (#9)

### Screen
- Picture grid of all 18 kinds of help. The phone's Back button goes back one screen. (#3, #8)

### Behind the scenes
- Gemini on Vertex AI in Mumbai, with Google's global region as backup when Mumbai is slow or failing. (#12)
- Official documents run through a data platform on Google Cloud, with history, quality checks and a `/data` status page.
- 569 automatic tests.

### Not done yet
- Testing on physical Android phones after the microphone change, and with an older person on their own.
- A native speaker's check of the Hindi and Odia safety wording.
- Two small open points: Mission Shakti's card lists papers confirmed for one district only (and says so), and the order of the
  Rajasthan pilgrimage tile.

## 0.1.0 — 30 November 2026

The round 2 entry, and the version in the demo video.

- Voice conversation in Hindi, Hinglish, English and Odia, with no signup.
- Eligibility check for disability and farming schemes by a fixed rules engine.
- Agent with Google ADK and Gemini, with checks against made-up numbers.
- Aadhaar QR quick start, decoded on the phone.
- Starts with no API keys, or with one Docker command.
