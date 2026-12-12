# Google Cloud (Vertex AI) setup

Optional. Without it the app uses the Gemini API key and its built-in search, and `docker compose up`
still starts with no keys at all.

With it:
- **Gemini runs on Vertex AI**, billed to your Google Cloud project (and its credits).
- **Knowledge search uses Vertex AI RAG Engine**: one corpus per sector (18 today, and any sector you add), built from the official documents. If RAG Engine is slow or fails, the app
  falls back to the built-in search for that question.

## 1. Project (Google Cloud console)

1. Create a project (or pick the one your credits are on) and check billing shows the credits.
2. Enable the **Vertex AI API** and the **Cloud Storage API**.

## 2. Build the knowledge corpora (your computer)

```powershell
gcloud auth application-default login
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```

Add to `.env`:

```
GCP_PROJECT_ID=YOUR_PROJECT_ID
```

Then:

```powershell
npm run rag:setup
```

It uploads one text file per official source to a private bucket (`gs://YOUR_PROJECT_ID-sahayak-rag/rag/<sector>/`),
creates a RAG corpus per sector in Mumbai (`asia-south1`) with a multilingual embedding model, imports
the files, and prints a `RAG_CORPORA=…` line. Put that line in `.env`. Re-running is safe: unchanged
files are skipped.

`npm run rag:setup` is the quick path. The production path is the **data platform**
(`knowledge/dataplatform/`, see its README). It runs the full flow: bronze, silver and gold in Cloud
Storage and BigQuery, with history, quality gates, a scheduled refresh, Knowledge Catalog and the
glossary. It publishes to the same search stores.

```powershell
cd knowledge
python -m pip install -r pipeline/requirements.txt -r dataplatform/requirements.txt
python -m dataplatform setup
python -m dataplatform run --mode offline --trigger bootstrap
python -m dataplatform.deploy
```

**Adding a sector:** add it to `knowledge/pipeline/sectors.yaml` with a seeds file of its official
sources. The next platform run builds its layers, its search store and its glossary category.

## 3. Vercel

Create a service account for the app with the role **Vertex AI User** only, create a JSON key for it,
and add these environment variables in Vercel (Settings → Environment Variables), then redeploy:

| Name | Value |
|---|---|
| `GCP_PROJECT_ID` | your project ID |
| `GCP_SERVICE_ACCOUNT_KEY` | the key file's JSON (or its base64) |
| `RAG_CORPORA` | the line printed by `npm run rag:setup`, with every sector (a sector that is missing here uses the built-in search) |
| `GEMINI_VERTEX_LOCATION` | `asia-south1` |
| `GEMINI_VERTEX_BACKUP_LOCATION` | leave unset (uses `global` when Mumbai is slow or failing; those requests may be processed outside India). `off` = Mumbai only |

For the live `/data` page, also give the same service account **Storage Object Viewer** on the bucket
`YOUR_PROJECT_ID-sahayak-gold` only (bucket → Permissions → Grant access). Without it, `/data` shows
the snapshot bundled in `public/data-status.json`.

Keep `GEMINI_API_KEY` as a fallback: set `VERTEX_GEMINI=0` to switch back without a redeploy of code.

## Costs

- Gemini on Vertex: per token, as on the API key.
- RAG Engine stores vectors in a managed database that is billed while it exists, and embedding the
  documents is billed once per import. Check the Vertex AI pricing page; delete the corpora
  (`sahayak-*`) in the console after the event if you no longer need them.
