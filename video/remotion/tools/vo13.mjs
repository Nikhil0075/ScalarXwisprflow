// Closing line vo_13 in the app's own voice (Sarvam Bulbul, "priya").
import { writeFileSync } from "node:fs";
import { sarvamKey } from "./env.mjs";
const text = "सहायक सेतु — हर सरकारी मदद तक, बस एक आवाज़ में। लिंक खोलिए, माइक दबाइए, और बोलिए।";
const r = await fetch("https://api.sarvam.ai/text-to-speech", {
  method: "POST",
  headers: { "Content-Type": "application/json", "api-subscription-key": sarvamKey() },
  body: JSON.stringify({ text, target_language_code: "hi-IN", model: "bulbul:v3", speaker: "priya", pace: 0.9, speech_sample_rate: 44100, output_audio_codec: "mp3" }),
});
if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
const { audios } = await r.json();
writeFileSync(new URL("../../voice/vo_13.mp3", import.meta.url), Buffer.from(audios[0], "base64"));
console.log("wrote video/voice/vo_13.mp3");
