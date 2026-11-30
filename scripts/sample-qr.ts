/**
 * Writes a scannable QR of the FICTIONAL sample Aadhaar card (same layout as a real Secure QR, made-up
 * person, random signature) to video/sample-aadhaar-qr.png — for filming the scan without a real card.
 *   npm run sample:qr
 */
import { writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { sampleQrText } from "../lib/aadhaar/sample";

const text = await sampleQrText();
const png = await QRCode.toBuffer(text, { errorCorrectionLevel: "M", margin: 4, width: 1400 });
writeFileSync("video/sample-aadhaar-qr.png", png);
console.log(`video/sample-aadhaar-qr.png (${text.length} digits)`);
