import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets a check build run beside `npm run dev` without overwriting its .next folder
  // (NEXT_DIST_DIR=.next-check npm run build:check). Vercel uses the default .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Load ws as a normal Node package: bundling it breaks its optional native helper
  // ("b.unmask is not a function" on the first frame of /api/stt-live).
  serverExternalPackages: ["ws", "@vercel/functions"],
  // The agent reads the corpus from disk at runtime; ship only these two files with its function.
  outputFileTracingIncludes: {
    "/api/agent": ["./knowledge/processed/chunks.jsonl", "./knowledge/glossary/terms.jsonl"],
  },
};

export default nextConfig;
