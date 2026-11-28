import { bytesToDecimal, gzip } from "./secureQr";

/**
 * Builds a FICTIONAL Secure-QR-shaped string for demos and tests.
 * Same byte layout as a real card, but the person is made up, the photo is
 * filler and the signature is random — so it always shows as "not checked".
 */
export interface SampleCard {
  name: string;
  dob: string;
  gender?: string;
  district: string;
  state: string;
}

export const SAMPLE_CARD: SampleCard = { name: "Ramesh Kumar", dob: "15-08-1981", gender: "M", district: "Lucknow", state: "Uttar Pradesh" };

export function samplePayload(c: SampleCard, opts: { versioned?: boolean; signature?: Uint8Array } = {}): Uint8Array {
  const enc = new TextEncoder();
  const fields = [
    ...(opts.versioned === false ? [] : ["V2"]),
    "0", // email/mobile indicator
    "0000SAMPLE000000", // reference id (fictional)
    c.name,
    c.dob,
    c.gender ?? "F",
    "S/O Sample",
    c.district,
    "Near Sample Chowk",
    "1",
    "Sample Nagar",
    "000000",
    "Sample PO",
    c.state,
    "Sample Street",
    "Sample Tehsil",
    "Sample Village",
    ...(opts.versioned === false ? [] : ["0000"]),
  ];
  const parts: number[] = [];
  for (const f of fields) parts.push(...enc.encode(f), 0xff);
  const photo = new Uint8Array(64).fill(0x42);
  const sig = opts.signature ?? crypto.getRandomValues(new Uint8Array(256));
  return Uint8Array.from([...parts, ...photo, ...sig]);
}

export async function sampleQrText(c: SampleCard = SAMPLE_CARD): Promise<string> {
  return bytesToDecimal(await gzip(samplePayload(c)));
}
