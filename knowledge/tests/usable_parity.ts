// Prints the chunk_ids the app's serving-quality rule accepts (used by test_dataplatform.py).
import fs from "node:fs";
import { usable } from "../../lib/knowledge/quality";

const administrativeBlocks = JSON.parse(fs.readFileSync("knowledge/tests/administrative_blocks.json", "utf8"));
for (const { kind, text, app_usable } of administrativeBlocks) {
  const actual = usable({ chunk_id: kind, source_id: kind, url: "", text, lang: "en", trust: "official", ocr: false, level: "L2" });
  if (actual !== app_usable) throw new Error(`Review the knowledge pipeline parity expectation for ${kind}`);
}

const ids = fs
  .readFileSync("knowledge/processed/chunks.jsonl", "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l))
  .filter((c) => usable(c))
  .map((c) => c.chunk_id);
process.stdout.write(JSON.stringify(ids));
