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
  // The agent reads the corpus (and, with Vertex RAG, the source list) from disk at runtime; ship only these files.
  outputFileTracingIncludes: {
    "/api/agent": ["./knowledge/processed/chunks.jsonl", "./knowledge/glossary/terms.jsonl", "./knowledge/sources.jsonl", "./public/data/open-schemes.json"],
    "/api/nearby": ["./knowledge/nearby.json"],
    // No-AI answers on scholarship and child-scheme screens search the same passages.
    "/api/search": ["./knowledge/processed/chunks.jsonl", "./knowledge/glossary/terms.jsonl", "./knowledge/sources.jsonl"],
  },
};

export default nextConfig;
