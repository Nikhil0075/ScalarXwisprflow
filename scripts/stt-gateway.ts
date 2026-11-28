/**
 * Local live-transcription gateway (because `next dev` cannot upgrade WebSockets).
 *   npm run stt:gateway            → ws://localhost:3008
 * then start the app with NEXT_PUBLIC_STT_LIVE_URL=ws://localhost:3008
 * Same relay code as the Vercel route (app/api/stt-live/route.ts).
 */
import { WebSocketServer } from "ws";
import { relayToSarvam } from "../lib/speech/realtime-relay";

const port = Number(process.env.STT_GATEWAY_PORT || 3008);
const allowed = (process.env.STT_GATEWAY_ORIGINS || "http://localhost:3000,http://localhost:3007").split(",");
const wss = new WebSocketServer({
  port,
  maxPayload: 128 * 1024,
  verifyClient: ({ origin }: { origin?: string }) => !origin || allowed.includes(origin),
});
wss.on("connection", (ws) => relayToSarvam(ws, process.env.SARVAM_API_KEY?.trim() || null));
console.log(`stt gateway on ws://localhost:${port} (origins: ${allowed.join(", ")})`);
