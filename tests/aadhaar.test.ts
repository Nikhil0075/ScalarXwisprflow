import { describe, expect, it } from "vitest";
import { SAMPLE_CARD, samplePayload, sampleQrText } from "../lib/aadhaar/sample";
import { ageFromDob, bytesToDecimal, classifyQr, decimalToBytes, decodeSecureQr, firstName, gzip, parsePayload, QrError } from "../lib/aadhaar/secureQr";
import { importKey, pemToDer, spkiFromDer, verifySignature } from "../lib/aadhaar/verify";
import { applyScan, newSession, nextStep } from "../lib/core/session";
import { summarize } from "../lib/core/explain";

const NOW = new Date(2026, 10, 28); // 28 Nov 2026

describe("Secure QR decode (fictional cards)", () => {
  it("round-trips big-int ↔ bytes", () => {
    const b = Uint8Array.from([0x1f, 0x8b, 0, 255, 7]);
    expect(Array.from(decimalToBytes(bytesToDecimal(b)))).toEqual(Array.from(b));
  });

  it("reads name, age, district, state from a V2 card", async () => {
    const card = await decodeSecureQr(await sampleQrText(), NOW);
    expect(card.version).toBe("V2");
    expect(card.name).toBe("Ramesh Kumar");
    expect(card.dob).toBe("15-08-1981");
    expect(card.age).toBe(45);
    expect(card.district).toBe("Lucknow");
    expect(card.state).toBe("Uttar Pradesh");
    expect(card.signature.length).toBe(256);
  });

  it("reads an un-versioned card", async () => {
    const text = bytesToDecimal(await gzip(samplePayload({ ...SAMPLE_CARD, name: "Sunita Devi", dob: "01-01-1992" }, { versioned: false })));
    const card = await decodeSecureQr(text, NOW);
    expect(card.version).toBeNull();
    expect(card.name).toBe("Sunita Devi");
    expect(card.age).toBe(34);
  });

  it("ignores 0xFF bytes inside the signature", () => {
    const p = samplePayload(SAMPLE_CARD, { signature: new Uint8Array(256).fill(0xff) });
    expect(parsePayload(p, NOW).state).toBe("Uttar Pradesh");
  });

  it("rejects old XML, random QR and garbage", async () => {
    expect(classifyQr('<?xml version="1.0"?><PrintLetterBarcodeData name="x"/>')).toBe("old_xml");
    await expect(decodeSecureQr('<?xml version="1.0"?><PrintLetterBarcodeData/>')).rejects.toMatchObject({ code: "old_format" });
    await expect(decodeSecureQr("https://example.com")).rejects.toMatchObject({ code: "not_aadhaar" });
    await expect(decodeSecureQr("9".repeat(400))).rejects.toBeInstanceOf(QrError);
  });

  it("computes age around the birthday", () => {
    expect(ageFromDob("28-11-2000", NOW)).toBe(26);
    expect(ageFromDob("29-11-2000", NOW)).toBe(25);
    expect(ageFromDob("2000-11-29", NOW)).toBe(25);
    expect(ageFromDob("1990", NOW)).toBe(36);
    expect(ageFromDob("nonsense", NOW)).toBeNull();
  });

  it("uses a friendly first name", () => {
    expect(firstName("RAMESH KUMAR")).toBe("Ramesh");
    expect(firstName("सुनीता देवी")).toBe("सुनीता");
  });
});

// --- signature -------------------------------------------------------------

/** Minimal DER writer, just enough to wrap an SPKI in a certificate-shaped structure. */
function der(tag: number, ...parts: Uint8Array[]): Uint8Array {
  const body = Uint8Array.from(parts.flatMap((p) => Array.from(p)));
  const n = body.length;
  const len = n < 128 ? [n] : n < 256 ? [0x81, n] : [0x82, n >> 8, n & 0xff];
  return Uint8Array.from([tag, ...len, ...body]);
}
const seq = (...p: Uint8Array[]) => der(0x30, ...p);

describe("UIDAI signature check", () => {
  const ALG = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" } as const;

  async function keys() {
    const kp = await crypto.subtle.generateKey({ ...ALG, modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["sign", "verify"]);
    const spki = new Uint8Array(await crypto.subtle.exportKey("spki", kp.publicKey));
    return { kp, spki };
  }

  it("accepts a correctly signed card and rejects a tampered one", async () => {
    const { kp, spki } = await keys();
    const body = samplePayload(SAMPLE_CARD, { signature: new Uint8Array(0) });
    const sig = new Uint8Array(await crypto.subtle.sign(ALG, kp.privateKey, body as BufferSource));
    const card = parsePayload(Uint8Array.from([...body, ...sig]), NOW);
    const key = await importKey(spki);
    expect(await verifySignature(card.signed, card.signature, key)).toBe("valid");

    const tampered = card.signed.slice();
    tampered[10] ^= 1;
    expect(await verifySignature(tampered, card.signature, key)).toBe("invalid");
    expect(await verifySignature(card.signed, card.signature, null)).toBe("unchecked");
  });

  it("extracts the public key from an X.509 certificate structure", async () => {
    const { spki } = await keys();
    const oid = der(0x06, Uint8Array.from([0x2a, 0x86, 0x48, 0x86, 0xf7, 0x0d, 0x01, 0x01, 0x0b]));
    const tbs = seq(
      der(0xa0, der(0x02, Uint8Array.from([2]))), // version v3
      der(0x02, Uint8Array.from([1])), // serial
      seq(oid), // signature alg
      seq(), // issuer
      seq(), // validity
      seq(), // subject
      spki,
    );
    const cert = seq(tbs, seq(oid), der(0x03, Uint8Array.from([0, 1, 2])));
    expect(Array.from(spkiFromDer(cert))).toEqual(Array.from(spki));
    expect(Array.from(spkiFromDer(spki))).toEqual(Array.from(spki));
    const pem = `-----BEGIN CERTIFICATE-----\n${btoa(String.fromCharCode(...cert))}\n-----END CERTIFICATE-----`;
    expect(Array.from(pemToDer(pem))).toEqual(Array.from(cert));
  });
});

// --- session ---------------------------------------------------------------

describe("applyScan", () => {
  const scan = { firstName: "Ramesh", age: 45, state: "Uttar Pradesh", district: "Lucknow" };

  it("sets a confirmed age only when it is the beneficiary's card", () => {
    const b = applyScan(newSession(), scan, "beneficiary");
    expect(b.facts.age).toMatchObject({ value: 45, confirmed: true, source: "scan" });
    expect(b.name).toBe("Ramesh");

    const c = applyScan(newSession(), scan, "caregiver");
    expect(c.facts.age).toBeUndefined();
    expect(c.name).toBe("Ramesh");
    expect(c.place).toEqual({ state: "Uttar Pradesh", district: "Lucknow" });
  });

  it("skips the age question for pension and shows the district in the next step", () => {
    let s = applyScan(newSession(), scan, "beneficiary");
    s = { ...s, needs: ["pension"] };
    const st = nextStep(s);
    expect(st.kind === "ask" && st.field === "age").toBe(false);
    s = { ...s, facts: { ...s.facts, certificate: { value: "yes", confirmed: true, source: "tap" }, disabilityPercent: { value: 85, confirmed: true, source: "tap" }, bpl: { value: true, confirmed: true, source: "tap" } } };
    expect(nextStep(s).kind).toBe("done");
    expect(summarize(s).nextStep?.place).toBe("Lucknow, Uttar Pradesh");
  });
});
