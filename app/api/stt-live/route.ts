import { upgradeWebSocket } from "@vercel/functions";
import { sarvamKey } from "@/lib/sarvam.server";
import { relayToSarvam } from "@/lib/speech/realtime-relay";

export const runtime = "nodejs";
export const maxDuration = 300;

/**
 * Live transcription over a WebSocket (words appear while the person speaks).
 * Works on Vercel (Fluid compute) or under `vc dev`; plain `next dev` cannot upgrade —
 * locally use `npm run stt:gateway` and NEXT_PUBLIC_STT_LIVE_URL=ws://localhost:3008.
 * The client falls back to record-then-upload (/api/stt) whenever this is unavailable.
 */
export async function GET(req: Request) {
  if (req.headers.get("upgrade")?.toLowerCase() !== "websocket") {
    return Response.json({ live: Boolean(sarvamKey()) }, { status: 426 });
  }
  try {
    return await upgradeWebSocket((ws) => relayToSarvam(ws, sarvamKey()), { maxPayload: 128 * 1024 });
  } catch {
    return Response.json({ error: "websocket_unsupported" }, { status: 501 });
  }
}
