# Demo video — what to record

> For the round 2 video (30 November 2026, version 0.1.0). The home screen has changed since: 18 kinds of help, and the words appear under the mic.

Final video: **YouTube, 2:50 max (rule: ≤ 3:00)**, 1920×1080, 30 fps. I edit it in Remotion: phone clips go inside a phone frame, titles/diagrams/subtitles are made in code, your OpenArt voiceover goes on top.

You record **7 clips**. Put them in `video/clips/` with exactly these names (any of .mp4/.mov/.webm is fine). Raw and long is OK — I cut them. Don't edit anything.

## Before you record (phone, S23)

1. **Screen recorder sound → "Media sounds and mic"** (quick panel → long-press *Screen recorder*). This captures the app's voice *and* yours.
2. Video quality **1080p**. Turn off "show touches" only if it looks messy (touches are actually helpful — leave them on).
3. **Do Not Disturb on**, battery saver off, brightness up, close other apps.
4. Open https://sahayak-setu-six.vercel.app in Chrome, **reset the page** (🔄 / start over) before each take so it starts clean.
5. Quiet room. Hold the phone ~20 cm from your mouth, speak normally — slow and clear, like a real user.
6. Pause **2 seconds** of silence at the start and end of every clip (gives me cut room).

---

## Clip list

| # | File name | Device | Length | What it shows |
|---|-----------|--------|--------|---------------|
| 1 | `01_disability_hindi.mp4` | Phone screen rec | 1.5–3 min raw | Full Hindi journey, brother + wheelchair, results, documents |
| 2 | `02_followup.mp4` | Phone screen rec | 1–2 min raw | Asking more questions on the results screen (memory of "brother") |
| 3 | `03_farmer_odia.mp4` | Phone screen rec | 1–2 min raw | Odia sharecropper, crop insurance |
| 4 | `04_monitor_broll.mp4` | Your phone's **camera** filming the vertical monitor | 15–30 s | The app big on the vertical monitor, you speaking to it (real-life feel) |
| 5 | `05_aadhaar_scan.mp4` | Phone screen rec | 30–60 s | Quick start by scanning a **sample** Aadhaar QR shown on the monitor |
| 6 | `06_keyless_demo.mp4` | Laptop screen rec | 30–45 s | `npm run dev` with no keys → demo mode works |
| 7 | `07_safety.mp4` | Phone screen rec | 30–60 s | The app refusing to guess (honest "I don't know") |

---

### Clip 1 — `01_disability_hindi.mp4` (the main demo, most important)

Start screen recording, open the app (already loaded and reset).

1. Tap the big mic. If the privacy notice appears, let it speak, tap the agree button.
2. Say: **"Mera bhai chal nahi sakta, usko wheelchair chahiye."**
3. App asks about the certificate → say: **"Nahi bana."**
4. App asks household income → say: **"Pandrah hazaar mahina."**
5. App reads the number back → say: **"Haan, sahi hai."**
6. Let the spoken summary play **fully**. Don't touch anything while it talks.
7. Slowly scroll the result cards (2–3 s per card).
8. Tap one document on the checklist → let the sample picture + "how to recognise it" play.
9. Scroll to **"🗣 दफ़्तर में यह बोलिए"** (what to say at the office) and tap its play button.
10. Stop recording.

If the app mishears something, just keep going — or reset and redo. Do 2 takes; I'll pick the cleaner one.

### Clip 2 — `02_followup.mp4` (conversation memory)

Continue straight from Clip 1's results screen (or redo steps 1–5 quickly).

1. Tap **"और कुछ पूछना है? दबाकर पूछिए"** (the button under the results).
2. Say: **"Wheelchair wali yojana ke baare mein detail mein batao."** Let the answer finish.
3. It keeps listening → say: **"Aur isme kaun se kagaz lagenge?"**
4. Then: **"Mere bhai ke liye kahan jana hoga?"**
5. Make sure the **👤 किसके लिए: भाई** chip is visible at some point (scroll up a little at the end).

### Clip 3 — `03_farmer_odia.mp4`

Reset. Switch language to **ଓଡ଼ିଆ** first.

1. Tap mic. Say (Odia): **ମୁଁ ଭାଗଚାଷ କରେ, ଫସଲ ନଷ୍ଟ ହେଲା, ବୀମା ମିଳିବ କି?**
   Pronounced: *"Mu bhaga-chasa kare, phasala nashta hela, bima miliba ki?"* ("I'm a sharecropper, my crop was ruined, will I get insurance?")
2. Answer its questions as they come (yes = **"ହଁ" (han)**, no = **"ନା" (na)**). If you can't follow the Odia, use the picture/Haan-Nahi buttons — tapping is part of the design, that's fine on camera.
3. Let the results speak, scroll the cards.

If speaking Odia is hard: ask an Odia-speaking friend to say it, or play the demo journey (▶ next to the mic → **"ଓଡ଼ିଆ: କୃଷକ (ଓଡ଼ିଶା)"**). Tell me which you used.

### Clip 4 — `04_monitor_broll.mp4` (real-life shot, optional)

Uses the vertical monitor instead of a second phone.

1. On the laptop, open https://sahayak-setu-six.vercel.app in Chrome on the **vertical monitor**, maximised (it then looks like a giant phone screen). Reset it.
2. Film the monitor with your **phone's camera** in **landscape**, propped steady on something, 1080p 30 fps.
3. Stand or sit beside the monitor, click the mic with the mouse, and speak the Clip 1 sentence (the laptop mic hears you). Let the app answer.
4. Do 2–3 short takes: one straight on, one from the side so your hand/shoulder is in frame, one slightly wider.
5. Room lights on, monitor brightness ~70% (too bright looks washed out on camera). No faces needed.

If this is fiddly, skip it — I'll make the opening from Clip 1 with motion graphics.

### Clip 5 — `05_aadhaar_scan.mp4` (quick start with Aadhaar QR)

**Never film a real Aadhaar card**, not even yours. Use the fictional sample I made: `video/sample-aadhaar-qr.png` (made-up person "Ramesh Kumar", Lucknow, random signature; it really scans). Re-make it any time with `npm run sample:qr`.

1. Open `video/sample-aadhaar-qr.png` full-screen on the vertical monitor (or any screen).
2. On the S23: start screen recording, reset the app, tap **"आधार QR से जल्दी"** (Quick start with Aadhaar QR). Let the privacy points show ("nothing is saved / read only on this phone / never the Aadhaar number").
3. Tap **"📷 कैमरा खोलें"**, point it at the QR on the monitor, fit it in the box.
4. It shows the **"🧪 नमूना — नकली कार्ड"** badge (sample, fictional card), then asks **"यह कार्ड किसका है?"** → tap **"जिन्हें मदद चाहिए, उनका"**.
5. It reads back name, age and district → tap **"✓ हाँ, सही"**, then continue the conversation for 1–2 questions.

If the camera struggles with the screen glare: tilt the phone slightly, or lower monitor brightness. Backup: open `/?demo=1`, then the sheet shows a **"🧪 नमूना कार्ड (नकली, डेमो)"** button that loads the same sample without the camera.

### Clip 6 — `06_keyless_demo.mp4`

Laptop screen recording, no mic needed.

1. Terminal in a fresh folder: `git clone https://github.com/Nikhil0075/ScalarXwisprflow.git` → `cd ScalarXwisprflow` → `npm install` (you can pause the recording during install) → `npm run dev`.
2. Show there's **no `.env` file** (`ls -a` or the file explorer).
3. Open http://localhost:3000, tap ▶ next to the mic, play one demo journey for ~15 s.

### Clip 7 — `07_safety.mp4` (it won't make things up)

Phone, Hindi, after finishing any journey (or on a fresh session):

1. Ask: **"Certificate banwane mein kitne din lagte hain?"** — it should give an honest answer or say it doesn't have confirmed info and point you to the office/helpline.
2. Ask something off-topic: **"Kal cricket match kaun jeeta?"** — it should decline politely.
3. Optional: say an age, e.g. **"Meri maa basath saal ki hain, pension chahiye"** → show it **reads the number back** (62) before using it.

---

## Also send me (optional, nice to have)

- A screenshot of your hackathon submission rules page, if the length/format rules changed.
- Your team name / names exactly as they should appear in the end card.
- Any photo you'd like as the thumbnail background.

## Handing over

Copy the files into `D:\scalarXwishperflow\video\clips\` (they're git-ignored, won't be pushed) and tell me. Then I'll:

1. Build the Remotion project and a rough cut timed to the voiceover script (`video/VOICEOVER.md`).
2. You generate the voice lines in OpenArt from that script → drop them in `video/voice/`.
3. I place the voice, duck the app audio under it, add English subtitles for Hindi/Odia speech, and render the final MP4.
