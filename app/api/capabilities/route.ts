import { agentKey } from "@/lib/agent/agent.server";
import { sarvamKey } from "@/lib/sarvam.server";

export const dynamic = "force-dynamic";

/** Which optional AI layers are switched on (keys present). The app runs fine with all false. */
export function GET() {
  return Response.json({ sarvam: Boolean(sarvamKey()), agent: Boolean(agentKey()) });
}
