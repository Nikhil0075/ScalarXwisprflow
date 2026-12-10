// Prints the chunk_ids the app's serving-quality rule accepts (used by test_dataplatform.py).
import fs from "node:fs";
import { usable } from "../../lib/knowledge/quality";

const ids = fs
  .readFileSync("knowledge/processed/chunks.jsonl", "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l))
  .filter((c) => usable(c))
  .map((c) => c.chunk_id);
process.stdout.write(JSON.stringify(ids));
