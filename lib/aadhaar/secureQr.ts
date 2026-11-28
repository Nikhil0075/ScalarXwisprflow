/**
 * Aadhaar Secure QR decoder. Runs entirely on the phone; nothing leaves the device.
 *
 * Layout (UIDAI Secure QR, 2019+; cross-checked against the open-source pyaadhaar decoder):
 *   QR text = one big base-10 integer
 *   → big-endian bytes → gzip stream → payload
 *   payload = text fields separated by 0xFF, then photo (JPEG 2000),
 *             optional email/mobile hashes (32 B each), then a 256-byte signature.
 *   Signed data = everything before the last 256 bytes.
 *
 * Field order (no version marker):
 *   0 email_mobile_indicator, 1 reference_id, 2 name, 3 dob, 4 gender, 5 care_of,
 *   6 district, 7 landmark, 8 house, 9 location, 10 pincode, 11 post_office,
 *   12 state, 13 street, 14 sub_district, 15 vtc
 * Versioned cards ("V2", "V3", …) put the version first, shifting everything by one.
 *
 * We keep only what helps the conversation: name, age (from DOB), state, district.
 * Reference ID, address, gender, photo and hashes are never read into app state.
 */

export type QrErrorCode = "not_aadhaar" | "old_format" | "corrupt";

export class QrError extends Error {
  constructor(public code: QrErrorCode) {
    super(code);
  }
}

export interface AadhaarScan {
  version: string | null;
  name: string;
  /** As printed on the card, e.g. "15-08-1981". */
  dob: string;
  age: number | null;
  state: string;
  district: string;
  /** Bytes the UIDAI signature covers, and the signature itself — for verify.ts. */
  signed: Uint8Array;
  signature: Uint8Array;
}

const DELIM = 0xff;
const SIG_LEN = 256;

/** True for the long digit string of a Secure QR. Old cards hold XML instead. */
export function classifyQr(text: string): "secure" | "old_xml" | "other" {
  const t = text.trim();
  if (/^\d{200,}$/.test(t)) return "secure";
  if (/^<\?xml|<PrintLetterBarcodeData/i.test(t)) return "old_xml";
  return "other";
}

export function decimalToBytes(dec: string): Uint8Array {
  let hex = BigInt(dec).toString(16);
  if (hex.length % 2) hex = "0" + hex;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function bytesToDecimal(bytes: Uint8Array): string {
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return BigInt("0x" + hex).toString(10);
}

async function pipe(bytes: Uint8Array, stream: GenericTransformStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream as unknown as ReadableWritablePair<Uint8Array, Uint8Array>);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export const gunzip = (b: Uint8Array) => pipe(b, new DecompressionStream("gzip"));
export const gzip = (b: Uint8Array) => pipe(b, new CompressionStream("gzip"));

function decodeText(b: Uint8Array): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(b).trim();
  } catch {
    return new TextDecoder("latin1").decode(b).trim();
  }
}

/** Age in whole years on `now`. Accepts DD-MM-YYYY, DD/MM/YYYY, YYYY-MM-DD or a bare year. */
export function ageFromDob(dob: string, now: Date): number | null {
  const s = dob.trim();
  let y: number, m = 1, d = 1;
  let r: RegExpMatchArray | null;
  if ((r = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) [d, m, y] = [+r[1], +r[2], +r[3]];
  else if ((r = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/))) [y, m, d] = [+r[1], +r[2], +r[3]];
  else if ((r = s.match(/^(\d{4})$/))) y = +r[1];
  else return null;
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--;
  return age >= 0 && age <= 120 ? age : null;
}

/** Parse a decompressed payload. Exported for tests. */
export function parsePayload(p: Uint8Array, now: Date): AadhaarScan {
  if (p.length <= SIG_LEN + 16) throw new QrError("corrupt");
  const versioned = p[0] === 0x56 /* V */ && p[1] >= 0x30 && p[1] <= 0x39;
  const off = versioned ? 1 : 0;
  const need = off + 13; // up to and including "state"

  const fields: Uint8Array[] = [];
  let start = 0;
  for (let i = 0; i < p.length - SIG_LEN && fields.length < need; i++) {
    if (p[i] === DELIM) {
      fields.push(p.subarray(start, i));
      start = i + 1;
    }
  }
  if (fields.length < need) throw new QrError("corrupt");

  const name = decodeText(fields[off + 2]);
  const dob = decodeText(fields[off + 3]);
  if (!name || !/\d{4}/.test(dob)) throw new QrError("corrupt");

  return {
    version: versioned ? decodeText(fields[0]) : null,
    name,
    dob,
    age: ageFromDob(dob, now),
    district: decodeText(fields[off + 6]),
    state: decodeText(fields[off + 12]),
    signed: p.slice(0, p.length - SIG_LEN),
    signature: p.slice(p.length - SIG_LEN),
  };
}

export async function decodeSecureQr(text: string, now = new Date()): Promise<AadhaarScan> {
  const kind = classifyQr(text);
  if (kind === "old_xml") throw new QrError("old_format");
  if (kind !== "secure") throw new QrError("not_aadhaar");
  let payload: Uint8Array;
  try {
    payload = await gunzip(decimalToBytes(text.trim()));
  } catch {
    throw new QrError("corrupt");
  }
  return parsePayload(payload, now);
}

/** First name only, nicely cased, for the greeting. */
export function firstName(full: string): string {
  const w = full.trim().split(/\s+/)[0] ?? "";
  return /^[a-z]/i.test(w) ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w;
}
