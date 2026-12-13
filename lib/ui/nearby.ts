"use client";
import type { DistrictRow, NearPlace, NearResult, OfficeKind } from "../core/nearby";

let rows: Promise<DistrictRow[]> | null = null;
/** District and city names, loaded once, only when someone looks for an office (~30 KB gzipped). */
export function loadDistricts(): Promise<DistrictRow[]> {
  rows ??= fetch("/data/districts.json")
    .then((r) => (r.ok ? (r.json() as Promise<DistrictRow[]>) : Promise.reject(new Error("districts"))))
    .catch(() => {
      rows = null;
      return [];
    });
  return rows;
}

async function post(body: unknown): Promise<Record<string, unknown> | null> {
  try {
    const r = await fetch("/api/nearby", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(15_000) });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

const near = (x: number) => Math.round(x * 100) / 100; // about 1 km: the exact spot stays on the phone

/** null = could not be looked up (no network). `instead`: no district hospital near, these are other government hospitals. */
export async function fetchNearby(kind: OfficeKind, at: NearPlace): Promise<{ places: NearResult[]; instead?: boolean } | null> {
  const r = await post({ kind, lat: near(at.lat), lng: near(at.lng) });
  return r?.places ? (r as { places: NearResult[]; instead?: boolean }) : null;
}

/** A smaller town, from the server's longer list. */
export async function fetchPlace(q: string, region?: string): Promise<NearPlace | null> {
  return ((await post({ place: q.slice(0, 80), region }))?.place as NearPlace | null | undefined) ?? null;
}

/** The phone's own location, asked for only when the person taps the button. */
export function phoneLocation(): Promise<NearPlace | "denied" | "failed"> {
  return new Promise((done) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) return done("failed");
    navigator.geolocation.getCurrentPosition(
      (p) => done({ lat: p.coords.latitude, lng: p.coords.longitude }),
      (e) => done(e.code === e.PERMISSION_DENIED ? "denied" : "failed"),
      { enableHighAccuracy: false, timeout: 12_000, maximumAge: 300_000 },
    );
  });
}
