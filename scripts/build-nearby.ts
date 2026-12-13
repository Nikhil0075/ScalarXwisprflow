/**
 * Builds knowledge/nearby.json: the offices and towns the app can look up, from knowledge/raw/osm (scripts/fetch-offices.py).
 * © OpenStreetMap contributors, Open Database License (ODbL). Run: npm run nearby:build
 */
import fs from "node:fs";
import { kmBetween, OFFICE_KINDS, type DistrictRow, type OfficeKind } from "../lib/core/nearby";
import { kindsOf, toResult, type RawPlace } from "../lib/nearby-kinds";

const DIR = "knowledge/raw/osm";
/** The states in the app. A fetched state not named here stays out until its office names have been looked at. */
const STATES = "IN-AS IN-BR IN-CG IN-DL IN-GJ IN-HP IN-HR IN-JH IN-KA IN-MH IN-MP IN-OD IN-PB IN-RJ IN-UK IN-UP IN-WB".split(" ");
const CODES: Record<string, string> = { "IN-OD": "IN-OR", "IN-CG": "IN-CT" }; // the codes used in the rest of the app
const offices = Object.fromEntries(OFFICE_KINDS.map((k) => [k, [] as [string, string, number, number][]])) as Record<OfficeKind, [string, string, number, number][]>;
const towns: DistrictRow[] = [];
const seen = new Set<string>();
const places: { state: string; raw: RawPlace; kinds: OfficeKind[] }[] = [];
/** The first three digits of a PIN code are one postal district: where most places with them are is where they belong. */
const postal = new Map<string, [number, number][]>();
const pin = (raw: RawPlace) => raw.t["addr:postcode"]?.replace(/\s/g, "").match(/^[1-9]\d{5}$/)?.[0].slice(0, 3);
const plain = (s = "") => s.toLowerCase().replace(/\b(district|city)\b|[^a-z]/g, "");
const seats = new Map((JSON.parse(fs.readFileSync("public/data/districts.json", "utf8")) as DistrictRow[]).map((d) => [`${d[0]}:${plain(d[1])}`, { lat: d[4], lng: d[5] }]));
let misplaced = 0;

for (const state of STATES) {
  for (const raw of JSON.parse(fs.readFileSync(`${DIR}/${state}.json`, "utf8")) as RawPlace[]) {
    const r = toResult(raw);
    if (raw.t.place) {
      towns.push([CODES[state] ?? state, r.name, raw.t["name:hi"] ?? "", raw.t["name:or"] ?? "", Math.round(r.lat * 100) / 100, Math.round(r.lng * 100) / 100]);
      continue;
    }
    const kinds = kindsOf(raw);
    if (kinds.length) places.push({ state: CODES[state] ?? state, raw, kinds });
    const z = pin(raw);
    if (z) postal.set(z, [...(postal.get(z) ?? []), raw.p]);
  }
}
const mid = (n: number[]) => n.sort((a, b) => a - b)[Math.floor(n.length / 2)];
const centre = new Map([...postal].filter(([, p]) => p.length >= 5).map(([z, p]) => [z, { lat: mid(p.map((x) => x[0])), lng: mid(p.map((x) => x[1])) }]));
for (const { state, raw, kinds } of places) {
  const r = toResult(raw);
  // Its PIN code belongs far from where it is drawn: one of the two is wrong, and nobody should travel on it.
  const home = centre.get(pin(raw) ?? "");
  if (home && kmBetween(home, r) > 110) {
    misplaced++;
    continue;
  }
  // The pin fits the PIN code, but the address names a far district: show no address.
  const named = [raw.t["addr:district"], raw.t["addr:city"]].map((x) => seats.get(`${state}:${plain(x)}`)).find(Boolean);
  if (named && kmBetween(named, r) > 110) r.address = raw.t["addr:postcode"] ?? "";
  for (const k of kinds) {
    // The same place drawn twice (a building and a point in it) counts once.
    const id = `${k}:${r.name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")}:${Math.round(r.lat * 100)}:${Math.round(r.lng * 100)}`;
    if (seen.has(id)) continue;
    seen.add(id);
    offices[k].push([r.name, r.address, r.lat, r.lng]);
  }
}
const line = (x: unknown) => JSON.stringify(x);
fs.writeFileSync(
  "knowledge/nearby.json",
  `{"_source":"© OpenStreetMap contributors, ODbL 1.0 (openstreetmap.org/copyright). Built by scripts/build-nearby.ts","updated":"${new Date(fs.statSync(DIR).mtimeMs).toISOString().slice(0, 10)}",\n"offices":{\n` +
    OFFICE_KINDS.map((k) => `"${k}":[\n${offices[k].map(line).join(",\n")}\n]`).join(",\n") +
    `},\n"towns":[\n${towns.map(line).join(",\n")}\n]}\n`,
);
console.log(Object.fromEntries(OFFICE_KINDS.map((k) => [k, offices[k].length])), "towns", towns.length, "left out as misplaced", misplaced, `${Math.round(fs.statSync("knowledge/nearby.json").size / 1024)} KB`);
