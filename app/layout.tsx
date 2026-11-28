import type { Metadata, Viewport } from "next";
import { Baloo_2, Baloo_Bhaina_2 } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

// Same Baloo design for Odia script (Baloo 2 has no Odia glyphs).
const balooOdia = Baloo_Bhaina_2({
  subsets: ["oriya"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo-odia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sahayak Setu — सहायक सेतु",
  description: "Aapki awaaz, aapka adhikar. Bolkar divyang sahayata ki jaankari paayein — a voice-first guide to disability benefits in India.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF7EA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${baloo.variable} ${balooOdia.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
