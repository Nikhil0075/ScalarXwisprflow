/**
 * Offline check of the UIDAI signature on a Secure QR (SHA256withRSA over all bytes
 * before the last 256). Uses Web Crypto — nothing is sent anywhere.
 *
 * The UIDAI public certificate is NOT bundled: download it yourself from UIDAI's
 * official Secure QR page and save it as `public/uidai/secure-qr.cer` (DER or PEM).
 * Without it the app still reads the card but labels it "not checked" and always
 * asks the person to confirm the details by voice/tap.
 */

export type VerifyStatus = "valid" | "invalid" | "unchecked";

const ALG = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } as const;

export function pemToDer(text: string): Uint8Array {
  const b64 = text.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

interface Tlv {
  tag: number;
  start: number;
  /** Offset of the value. */
  vStart: number;
  end: number;
}

function readTlv(b: Uint8Array, at: number): Tlv {
  const tag = b[at];
  let len = b[at + 1];
  let p = at + 2;
  if (len & 0x80) {
    const n = len & 0x7f;
    if (n < 1 || n > 4) throw new Error("bad der length");
    len = 0;
    for (let i = 0; i < n; i++) len = len * 256 + b[p++];
  }
  if (p + len > b.length) throw new Error("der overflow");
  return { tag, start: at, vStart: p, end: p + len };
}

function children(b: Uint8Array, parent: Tlv): Tlv[] {
  const out: Tlv[] = [];
  for (let p = parent.vStart; p < parent.end; ) {
    const t = readTlv(b, p);
    out.push(t);
    p = t.end;
  }
  return out;
}

/**
 * Accepts an X.509 certificate or a bare SubjectPublicKeyInfo (DER) and returns the SPKI.
 * Certificate ::= SEQ { tbs SEQ { [0] version?, serial, sigAlg, issuer, validity, subject, SPKI, … }, … }
 * SPKI        ::= SEQ { SEQ { OID, … }, BIT STRING }
 */
export function spkiFromDer(der: Uint8Array): Uint8Array {
  const outer = readTlv(der, 0);
  if (outer.tag !== 0x30) throw new Error("not der sequence");
  const first = children(der, outer)[0];
  if (!first || first.tag !== 0x30) throw new Error("unexpected der");
  const firstInner = children(der, first)[0];
  if (firstInner?.tag === 0x06) return der.slice(outer.start, outer.end); // already SPKI
  const tbs = children(der, first);
  const i = tbs[0]?.tag === 0xa0 ? 1 : 0; // optional explicit version
  const spki = tbs[i + 5];
  if (!spki || spki.tag !== 0x30) throw new Error("no spki");
  return der.slice(spki.start, spki.end);
}

export async function importKey(keyOrCert: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("spki", spkiFromDer(keyOrCert) as BufferSource, ALG, false, ["verify"]);
}

export async function verifySignature(signed: Uint8Array, signature: Uint8Array, key: CryptoKey | null): Promise<VerifyStatus> {
  if (!key) return "unchecked";
  try {
    return (await crypto.subtle.verify(ALG, key, signature as BufferSource, signed as BufferSource)) ? "valid" : "invalid";
  } catch {
    return "invalid";
  }
}

let cached: Promise<CryptoKey | null> | null = null;

/** Loads the operator-supplied UIDAI certificate once; null when none is installed. */
export function loadUidaiKey(): Promise<CryptoKey | null> {
  cached ??= (async () => {
    try {
      const r = await fetch("/uidai/secure-qr.cer", { cache: "force-cache" });
      if (!r.ok) return null;
      const buf = new Uint8Array(await r.arrayBuffer());
      const text = new TextDecoder().decode(buf);
      return await importKey(text.includes("-----BEGIN") ? pemToDer(text) : buf);
    } catch {
      return null;
    }
  })();
  return cached;
}
