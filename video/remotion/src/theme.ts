import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadBalooOdia } from "@remotion/google-fonts/BalooBhaina2";

const baloo = loadBaloo("normal", { weights: ["500", "700", "800"], subsets: ["latin", "devanagari"] });
const odia = loadBalooOdia("normal", { weights: ["500", "700", "800"], subsets: ["latin", "oriya"] });

export const FONT = `${baloo.fontFamily}, ${odia.fontFamily}, "Nirmala UI", sans-serif`;

// Same colours as the app (app/globals.css)
export const C = {
  cream: "#fff7ea",
  cream2: "#ffefd9",
  ink: "#3b1f0e",
  inkSoft: "#7a5a45",
  saffron: "#ff9a1f",
  coral: "#ff5a3c",
  marigold: "#ffc43d",
  leaf: "#2e9e5b",
  leafSoft: "#e6f6ea",
  peach: "#ffdccf",
  lilac: "#e8e3fa",
  yellow: "#fff0c2",
  green: "#dff3e2",
};

export const FPS = 30;
export const s = (seconds: number) => Math.round(seconds * FPS);
