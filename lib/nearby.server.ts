import "server-only";
import fs from "node:fs";
import path from "node:path";
import { kmBetween, placeIn, type DistrictRow, type NearPlace, type NearResult, type OfficeKind } from "./core/nearby";

/**
 * Nearby offices, from the app's own copy of OpenStreetMap (knowledge/nearby.json, see scripts/build-nearby.ts).
 * No outside service is asked, so a location goes no further than this function, and nothing is logged.
 * The map is made by volunteers and has gaps, above all for service centres: an empty list means "not on the
 * map", never "there is none", and the screen offers a Google Maps search next to it.
 */
interface Data {
  updated: string;
  offices: Record<OfficeKind, [string, string, number, number][]>;
  towns: DistrictRow[];
}

let data: Data | null = null;
function load(): Data {
  data ??= JSON.parse(fs.readFileSync(path.join(process.cwd(), "knowledge", "nearby.json"), "utf8")) as Data;
  return data;
}

/**
 * How far to look, in km. People must use their own block's or panchayat's office, and there is a service centre
 * or ration shop in every panchayat: a far one only means the near one is not on the map.
 */
const REACH: Partial<Record<OfficeKind, number>> = {
  panchayat: 8, anganwadi: 8, ration: 8, csc: 12, aadhaar: 20, municipality: 15, block: 20, tehsil: 25, gas: 25,
};

/** The nearest first: within 25 km; a hospital, bank or district office up to 60 when there is nothing closer. */
export function findNearby(kind: OfficeKind, at: { lat: number; lng: number }, n = 5): NearResult[] {
  const near: { km: number; p: NearResult }[] = [];
  for (const [name, address, lat, lng] of load().offices[kind]) {
    if (Math.abs(lat - at.lat) > 0.6 || Math.abs(lng - at.lng) > 0.7) continue;
    const km = kmBetween(at, { lat, lng });
    if (km <= (REACH[kind] ?? 60)) near.push({ km, p: { name, address, lat, lng } });
  }
  near.sort((a, b) => a.km - b.km);
  const close = near.filter((x) => x.km <= 25);
  return (close.length ? close : near).slice(0, n).map((x) => x.p);
}

/** A town that is not in the phone's own list of districts and cities. */
export function findTown(q: string, region?: string): NearPlace | null {
  return placeIn(q, load().towns, region, true) ?? null;
}
