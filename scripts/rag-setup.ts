/**
 * Builds the Vertex AI RAG Engine knowledge base: one corpus per sector, filled from official sources.
 *
 *   npm run rag:setup                 # upload + create corpora + import (safe to re-run)
 *   npm run rag:setup -- --dry-run    # only write the documents locally (knowledge/out/rag/)
 *
 * Needs: GCP_PROJECT_ID in .env, and Google credentials — `gcloud auth application-default login`
 * (or GOOGLE_APPLICATION_CREDENTIALS / GCP_SERVICE_ACCOUNT_KEY). Optional: GCP_LOCATION (asia-south1),
 * RAG_BUCKET (default <project>-sahayak-rag), RAG_EMBEDDING_MODEL (multilingual by default).
 *
 * Layout: gs://<bucket>/rag/<sector>/<source_id>.txt — one file per official source, starting with its
 * title and URL. To add a sector later, put its documents (PDF, HTML, TXT…) under gs://<bucket>/rag/<sector>/
 * and re-run; it becomes its own corpus. Prints the RAG_CORPORA value to put in .env and on Vercel.
 */
import fs from "node:fs";
import path from "node:path";
import { GoogleAuth } from "google-auth-library";
import { usable, type CorpusChunk } from "../lib/knowledge/quality";

const DRY = process.argv.includes("--dry-run");
const PROJECT = process.env.GCP_PROJECT_ID?.trim();
const LOCATION = process.env.GCP_LOCATION?.trim() || "asia-south1";
const BUCKET = process.env.RAG_BUCKET?.trim() || `${PROJECT}-sahayak-rag`;
const EMBEDDING = process.env.RAG_EMBEDDING_MODEL?.trim() || "text-multilingual-embedding-002"; // Hindi + Odia + English
const PREFIX = "sahayak-";

// ---------------------------------------------------------------- 1. documents from the official corpus

type Source = { source_id: string; url: string; title: string; domain?: string; scheme_ids?: string[]; language?: string; publisher?: string };
const readJsonl = <T>(f: string): T[] =>
  fs
    .readFileSync(f, "utf8")
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as T);

function buildDocuments(): Map<string, Map<string, string>> {
  const sources = new Map(readJsonl<Source>("knowledge/sources.jsonl").map((s) => [s.source_id, s]));
  const bySource = new Map<string, CorpusChunk[]>();
  for (const c of readJsonl<CorpusChunk>("knowledge/processed/chunks.jsonl")) {
    if (!usable(c)) continue;
    const list = bySource.get(c.source_id) ?? [];
    list.push(c);
    bySource.set(c.source_id, list);
  }
  const docs = new Map<string, Map<string, string>>(); // sector → (source_id → text)
  for (const [id, chunks] of bySource) {
    const src = sources.get(id);
    const sector = chunks[0].domain || src?.domain || "general";
    const header = [
      `Title: ${src?.title ?? chunks[0].title ?? id}`,
      `Official source: ${src?.url ?? chunks[0].url}`,
      src?.publisher ? `Publisher: ${src.publisher}` : "",
      src?.scheme_ids?.length ? `Schemes: ${src.scheme_ids.join(", ")}` : "",
    ].filter(Boolean);
    const body = chunks.map((c) => c.text.trim()).join("\n\n");
    if (!docs.has(sector)) docs.set(sector, new Map());
    docs.get(sector)!.set(id, `${header.join("\n")}\n\n${body}\n`);
  }
  return docs;
}

// ---------------------------------------------------------------- 2. Google Cloud calls

const auth = new GoogleAuth({ scopes: ["https://www.googleapis.com/auth/cloud-platform"] });
async function gcp(url: string, init: RequestInit = {}, okStatus: number[] = []): Promise<any> {
  const token = await auth.getAccessToken();
  const r = await fetch(url, { ...init, headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init.headers ?? {}) } });
  if (!r.ok && !okStatus.includes(r.status)) throw new Error(`${init.method ?? "GET"} ${url.split("?")[0]} → ${r.status}: ${(await r.text()).slice(0, 400)}`);
  const text = await r.text();
  return text ? { status: r.status, ...JSON.parse(text) } : { status: r.status };
}
const vertex = `https://${LOCATION}-aiplatform.googleapis.com/v1`;
const parent = `projects/${PROJECT}/locations/${LOCATION}`;

async function waitFor(op: { name: string; done?: boolean }, what: string) {
  let o: any = op;
  for (let i = 0; !o.done; i++) {
    if (i > 360) throw new Error(`${what}: still running after 30 min — check the console`);
    await new Promise((r) => setTimeout(r, 5000));
    o = await gcp(`${vertex}/${op.name}`);
    if (i % 6 === 5) console.log(`   … ${what} still running`);
  }
  if (o.error) throw new Error(`${what} failed: ${JSON.stringify(o.error).slice(0, 400)}`);
  return o.response;
}

async function ensureBucket() {
  const r = await gcp(`https://storage.googleapis.com/storage/v1/b/${BUCKET}`, {}, [404]);
  if (r.status !== 404) return console.log(`✓ bucket gs://${BUCKET}`);
  await gcp(`https://storage.googleapis.com/storage/v1/b?project=${PROJECT}`, {
    method: "POST",
    body: JSON.stringify({ name: BUCKET, location: LOCATION.toUpperCase(), iamConfiguration: { uniformBucketLevelAccess: { enabled: true }, publicAccessPrevention: "enforced" } }),
  });
  console.log(`✓ created bucket gs://${BUCKET} (${LOCATION}, private)`);
}

async function upload(name: string, text: string) {
  const token = await auth.getAccessToken();
  const r = await fetch(`https://storage.googleapis.com/upload/storage/v1/b/${BUCKET}/o?uploadType=media&name=${encodeURIComponent(name)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "text/plain; charset=utf-8" },
    body: text,
  });
  if (!r.ok) throw new Error(`upload ${name} → ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

/** The RAG Engine service agent reads the bucket when importing. */
async function grantRagReader() {
  const proj = await gcp(`https://cloudresourcemanager.googleapis.com/v1/projects/${PROJECT}`);
  const member = `serviceAccount:service-${proj.projectNumber}@gcp-sa-vertex-rag.iam.gserviceaccount.com`;
  const policy = await gcp(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/iam`);
  const role = "roles/storage.objectViewer";
  const binding = (policy.bindings ?? []).find((b: { role: string }) => b.role === role);
  if (binding?.members?.includes(member)) return;
  if (binding) binding.members.push(member);
  else (policy.bindings ??= []).push({ role, members: [member] });
  delete policy.status;
  try {
    await gcp(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/iam`, { method: "PUT", body: JSON.stringify(policy) });
    console.log("✓ RAG Engine may read the bucket");
  } catch (e) {
    console.warn(`! could not grant the RAG service agent read access yet (${String(e).slice(0, 120)}). If the import fails, re-run once Vertex AI has created it.`);
  }
}

async function ensureCorpus(sector: string): Promise<string> {
  const display = `${PREFIX}${sector}`;
  const list = await gcp(`${vertex}/${parent}/ragCorpora?pageSize=100`);
  const found = (list.ragCorpora ?? []).find((c: { displayName: string }) => c.displayName === display);
  if (found) return found.name;
  console.log(`… creating corpus ${display} (embedding: ${EMBEDDING})`);
  const op = await gcp(`${vertex}/${parent}/ragCorpora`, {
    method: "POST",
    body: JSON.stringify({
      displayName: display,
      description: `Sahayak Setu — official ${sector} scheme documents`,
      vectorDbConfig: {
        ragManagedDb: {},
        ragEmbeddingModelConfig: { vertexPredictionEndpoint: { endpoint: `projects/${PROJECT}/locations/${LOCATION}/publishers/google/models/${EMBEDDING}` } },
      },
    }),
  });
  const corpus = await waitFor(op, `create ${display}`);
  return corpus.name;
}

async function importSector(corpus: string, sector: string): Promise<number> {
  const op = await gcp(`${vertex}/${corpus}/ragFiles:import`, {
    method: "POST",
    body: JSON.stringify({
      importRagFilesConfig: {
        gcsSource: { uris: [`gs://${BUCKET}/rag/${sector}/`] },
        ragFileTransformationConfig: { ragFileChunkingConfig: { fixedLengthChunking: { chunkSize: 400, chunkOverlap: 60 } } },
        maxEmbeddingRequestsPerMin: 600,
      },
    }),
  });
  const res = await waitFor(op, `import ${sector}`);
  const failed = Number(res?.failedRagFilesCount ?? 0);
  console.log(`${failed ? "✗" : "✓"} ${sector}: imported ${res?.importedRagFilesCount ?? 0}, skipped ${res?.skippedRagFilesCount ?? 0} (unchanged), failed ${failed}`);
  return failed;
}

// ---------------------------------------------------------------- main

async function main() {
  const docs = buildDocuments();
  const outDir = path.join("knowledge", "out", "rag");
  for (const [sector, files] of docs) {
    fs.mkdirSync(path.join(outDir, sector), { recursive: true });
    for (const [id, text] of files) fs.writeFileSync(path.join(outDir, sector, `${id}.txt`), text);
    const kb = Math.round([...files.values()].reduce((n, t) => n + Buffer.byteLength(t), 0) / 1024);
    console.log(`• ${sector}: ${files.size} official documents, ${kb} KB → ${path.join(outDir, sector)}`);
  }
  if (DRY) return;
  if (!PROJECT) throw new Error("Set GCP_PROJECT_ID in .env first (see docs/GCP_SETUP.md)");

  await ensureBucket();
  for (const [sector, files] of docs) {
    let n = 0;
    for (const [id, text] of files) {
      await upload(`rag/${sector}/${id}.txt`, text);
      if (++n % 50 === 0) console.log(`   … ${sector}: uploaded ${n}/${files.size}`);
    }
    console.log(`✓ uploaded ${files.size} files to gs://${BUCKET}/rag/${sector}/`);
  }
  await grantRagReader();

  // Every folder under rag/ is a sector — including ones added by hand later.
  const listing = await gcp(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/o?prefix=rag/&delimiter=/`);
  const sectors = (listing.prefixes ?? []).map((p: string) => p.split("/")[1]).filter(Boolean) as string[];
  const corpora: Record<string, string> = {};
  let failed = 0;
  for (const sector of sectors) {
    corpora[sector] = await ensureCorpus(sector);
    // On a brand-new project the RAG service agent only exists after the first corpus: grant it now.
    await grantRagReader();
    failed += await importSector(corpora[sector], sector);
  }
  console.log("\nAdd this line to .env and to Vercel (Settings → Environment Variables):\n");
  console.log(`RAG_CORPORA=${JSON.stringify(corpora)}\n`);
  if (failed) {
    console.error(`✗ ${failed} files failed to import — run again (unchanged files are skipped).`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(`✗ ${e instanceof Error ? e.message : e}`);
  process.exit(1);
});
