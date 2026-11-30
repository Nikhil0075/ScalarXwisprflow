// Reads SARVAM_API_KEY from the app's .env without printing it.
import { readFileSync } from "node:fs";
export function sarvamKey() {
  const txt = readFileSync(new URL("../../../.env", import.meta.url), "utf8");
  const m = txt.match(/^SARVAM_API_KEY=(.*)$/m);
  if (!m) throw new Error("SARVAM_API_KEY missing in .env");
  return m[1].trim().replace(/^["']|["']$/g, "");
}
