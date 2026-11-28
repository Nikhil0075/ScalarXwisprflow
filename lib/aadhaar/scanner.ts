"use client";

/**
 * Reads a QR code from the camera or a photo, entirely in the browser.
 * Native BarcodeDetector (Android Chrome) first; jsQR fallback everywhere else.
 */

interface Detector {
  detect(src: CanvasImageSource): Promise<{ rawValue: string }[]>;
}

let native: Promise<Detector | null> | null = null;
function nativeDetector(): Promise<Detector | null> {
  native ??= (async () => {
    const BD = (globalThis as unknown as { BarcodeDetector?: { new (o: { formats: string[] }): Detector; getSupportedFormats(): Promise<string[]> } }).BarcodeDetector;
    if (!BD) return null;
    try {
      const formats = await BD.getSupportedFormats();
      return formats.includes("qr_code") ? new BD({ formats: ["qr_code"] }) : null;
    } catch {
      return null;
    }
  })();
  return native;
}

async function jsqrDecode(canvas: HTMLCanvasElement): Promise<string | null> {
  const { default: jsQR } = await import("jsqr");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(img.data, img.width, img.height, { inversionAttempts: "attemptBoth" })?.data ?? null;
}

function drawTo(canvas: HTMLCanvasElement, src: CanvasImageSource, w: number, h: number, max: number) {
  const k = Math.min(1, max / Math.max(w, h));
  canvas.width = Math.round(w * k);
  canvas.height = Math.round(h * k);
  canvas.getContext("2d", { willReadFrequently: true })!.drawImage(src, 0, 0, canvas.width, canvas.height);
}

async function decodeCanvas(canvas: HTMLCanvasElement): Promise<string | null> {
  const d = await nativeDetector();
  if (d) {
    try {
      const r = await d.detect(canvas);
      if (r[0]?.rawValue) return r[0].rawValue;
    } catch {
      /* fall through to jsQR */
    }
  }
  return jsqrDecode(canvas);
}

/** Decode a QR from a picked photo. */
export async function decodeImageFile(file: Blob): Promise<string | null> {
  const bmp = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  // Secure QR is dense; try full-ish resolution first, then a smaller copy.
  for (const max of [2000, 1200]) {
    drawTo(canvas, bmp, bmp.width, bmp.height, max);
    const v = await decodeCanvas(canvas);
    if (v) return v;
  }
  return null;
}

export type CameraError = "denied" | "unavailable";

/** Start the rear camera into `video` and resolve with the first QR text seen. */
export async function scanCamera(video: HTMLVideoElement, signal: AbortSignal): Promise<string> {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error("unavailable" satisfies CameraError);
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } },
      audio: false,
    });
  } catch (e) {
    const name = e instanceof DOMException ? e.name : "";
    throw new Error((name === "NotAllowedError" || name === "SecurityError" ? "denied" : "unavailable") satisfies CameraError);
  }
  const stop = () => stream.getTracks().forEach((t) => t.stop());
  signal.addEventListener("abort", stop, { once: true });
  try {
    video.srcObject = stream;
    video.setAttribute("playsinline", "true");
    video.muted = true;
    await video.play();
    const canvas = document.createElement("canvas");
    while (!signal.aborted) {
      if (video.videoWidth) {
        drawTo(canvas, video, video.videoWidth, video.videoHeight, 1600);
        const v = await decodeCanvas(canvas);
        if (v) return v;
      }
      await new Promise((r) => setTimeout(r, 180));
    }
    throw new DOMException("aborted", "AbortError");
  } finally {
    stop();
    video.srcObject = null;
  }
}
