import { afterEach, describe, expect, it, vi } from "vitest";
import { ragCorpora, sourceIdOf, toHits, vertexRagEnabled } from "../lib/knowledge/vertex-rag.server";

afterEach(() => vi.unstubAllEnvs());

describe("Vertex AI RAG Engine search", () => {
  it("is off unless a project and corpora are set (keyless Docker keeps the built-in search)", () => {
    vi.stubEnv("GCP_PROJECT_ID", "");
    vi.stubEnv("RAG_CORPORA", "");
    expect(vertexRagEnabled()).toBe(false);
    vi.stubEnv("GCP_PROJECT_ID", "demo");
    expect(vertexRagEnabled()).toBe(false);
    vi.stubEnv("RAG_CORPORA", JSON.stringify({ disability: "projects/demo/locations/asia-south1/ragCorpora/1" }));
    expect(vertexRagEnabled()).toBe(true);
    vi.stubEnv("VERTEX_RAG", "0");
    expect(vertexRagEnabled()).toBe(false);
  });

  it("reads RAG_CORPORA safely", () => {
    vi.stubEnv("RAG_CORPORA", "{not json");
    expect(ragCorpora()).toEqual({});
    vi.stubEnv("RAG_CORPORA", JSON.stringify({ a: "projects/p/locations/l/ragCorpora/9", b: 5, c: "nonsense" }));
    expect(ragCorpora()).toEqual({ a: "projects/p/locations/l/ragCorpora/9" });
  });

  it("maps each passage back to its official source URL", () => {
    expect(sourceIdOf("gs://b/rag/disability/src_adip_hi_guide.txt")).toBe("src_adip_hi_guide");
    const hits = toHits(
      [
        { sourceUri: "gs://b/rag/disability/src_adip_hi_guide.txt", text: "ADIP  gives\nassistive devices.", score: 0.21 },
        { sourceUri: "gs://b/rag/disability/src_adip_hi_guide.txt", text: "ADIP gives assistive devices." }, // duplicate text
        { sourceUri: "gs://b/rag/new-sector/unknown_doc.pdf", text: "A document added straight to the bucket." },
      ],
      3,
    );
    expect(hits).toHaveLength(2);
    expect(hits[0]).toMatchObject({ text: "ADIP gives assistive devices.", source_url: "https://adip.depwd.gov.in/files/ADIP_Hindi.pdf", scheme: "adip" });
    expect(hits[1].source_url).toBe("gs://b/rag/new-sector/unknown_doc.pdf");
  });
});

describe("mixing built-in and Vertex results", () => {
  it("takes the best of each in turn, built-in first, without repeats", async () => {
    const { mergeHits } = await import("../lib/agent/agent.server");
    const h = (id: string, text: string) => ({ id, text, scheme: "", topic: "overview" as const, source_url: "", last_verified: "", score: 0 });
    const local = [h("l1", "UDID: no fee."), h("l2", "Papers: Aadhaar, photo.")];
    const remote = [h("r1", "UDID:  no fee."), h("r2", "Medical board decides the percentage."), h("r3", "Renewal rules.")];
    expect(mergeHits(local, remote, 4).map((x) => x.id)).toEqual(["l1", "l2", "r2", "r3"]);
    expect(mergeHits([], remote, 2).map((x) => x.id)).toEqual(["r1", "r2"]);
  });
});
