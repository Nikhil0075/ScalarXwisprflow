# Sahayak Setu — demo video (Remotion)

The ≤ 3-minute submission video, built from the raw clips in `video/clips/` and the voice lines in `video/voice/`. Media files are git-ignored; the code is the edit.

## Rebuild from scratch

```bash
cd video/remotion
npm install
sh tools/proxies.sh            # edit-friendly copies of the raw clips → public/clips/ (30 fps, 1600 px / 1080p)
cp ../voice/vo_*.mp3 ../voice/user_wheelchair.wav public/voice/
# user_wheelchair.wav = clip 4, src 4.6–8.9 s (+2.8 dB): the full "…व्हीलचेयर चाहिए" — clip 1's own audio cuts off mid-word
# sped-up parts (Remotion renders playbackRate > 1 blank with this footage) — needs a full ffmpeg with setpts:
#   05_promise_2x, 05_scan_3x, 05_readback_3x, 06_terminal_40x, 06_app_2x  (see the scene comments for source times)
npm run dev                     # Remotion Studio
npx remotion render SahayakDemo out/sahayak-setu-demo.mp4 --codec=h264 --crf=18
```

## Layout

- `src/SahayakDemo.tsx` — the full timeline (11 scenes, 8-frame cross-fades). `src/Root.tsx` registers it plus each scene on its own.
- `src/scenes/*` — one file per scene. Phone clips list their **source times** in comments; subtitles (`<Cue>`) are English translations of what is said.
- Speech parts of the phone clips play at 1.1× to fit the 3-minute limit.

## Tools (need `SARVAM_API_KEY` in the app's `.env`; never printed)

- `tools/vo13.mjs` — makes `vo_13` (closing line) in the app's own voice.
- `tools/analyze.mjs` / `tools/fine.mjs` — timestamped transcripts of the raw clips (native + English), used to pick cut points.
- `tools/sheets.py` — contact sheets (one frame every N seconds).
