import { inIndia, OFFICE_KINDS, type OfficeKind } from "@/lib/core/nearby";
import { bigHospitals, findNearby, findTown } from "@/lib/nearby.server";

export const runtime = "nodejs";

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * { kind, lat, lng } → the nearest offices of that kind; { place, region } → where a town is.
 * Sent as a POST body so a location never sits in a web address or a server log. Nothing is stored or passed on.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 500) return json({ error: "too_large" }, 413);
  let b: { kind?: unknown; lat?: unknown; lng?: unknown; place?: unknown; region?: unknown };
  try {
    b = JSON.parse(raw) ?? {};
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  if (typeof b.place === "string") {
    const q = b.place.trim();
    if (!q || q.length > 80) return json({ error: "bad_request" }, 400);
    return json({ place: findTown(q, typeof b.region === "string" ? b.region : undefined) });
  }
  const { kind, lat, lng } = b;
  if (!OFFICE_KINDS.includes(kind as OfficeKind) || typeof lat !== "number" || typeof lng !== "number" || !inIndia({ lat, lng })) return json({ error: "bad_request" }, 400);
  const at = { lat, lng };
  const places = findNearby(kind as OfficeKind, at);
  if (kind === "district_hospital" && !places.length) return json({ places: bigHospitals(at), instead: true });
  return json({ places });
}
