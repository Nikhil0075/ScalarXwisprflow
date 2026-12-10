"use client";

import { useMemo, useState } from "react";

type Row = Record<string, string | number | boolean | null | string[]>;
const tone: Record<string, string> = { fresh: "bg-leaf-soft text-leaf", due: "bg-tile-yellow text-ink", stale: "bg-tile-peach text-coral" };

export default function DataExplorer({ sources, glossary, sectors }: { sources: Row[]; glossary: Row[]; sectors: { id: string; name: string }[] }) {
  const [tab, setTab] = useState<"sources" | "glossary">("glossary");
  const [sector, setSector] = useState("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const match = (r: Row, keys: string[]) =>
    (sector === "all" || r.domain === sector) && (!needle || keys.some((k) => String(r[k] ?? "").toLowerCase().includes(needle)));
  const terms = useMemo(() => glossary.filter((r) => match(r, ["en", "hi", "hinglish", "or", "category"])), [glossary, sector, needle]); // eslint-disable-line react-hooks/exhaustive-deps
  const srcs = useMemo(() => sources.filter((r) => match(r, ["title", "url", "priority", "freshness"])), [sources, sector, needle]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="mt-6 rounded-2xl bg-white/70 p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        {(["glossary", "sources"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${tab === t ? "bg-ink text-cream" : "bg-cream-2"}`}>
            {t === "glossary" ? `Glossary (${glossary.length})` : `Official sources (${sources.length})`}
          </button>
        ))}
        <select value={sector} onChange={(e) => setSector(e.target.value)} className="rounded-full bg-cream-2 px-3 py-1 text-sm" aria-label="Sector">
          <option value="all">All sectors</option>
          {sectors.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tab === "glossary" ? "Search: UDID, किसान, ପେନସନ…" : "Search sources"}
          className="min-w-0 flex-1 rounded-full bg-cream-2 px-3 py-1 text-sm" aria-label="Search" />
      </div>
      <div className="mt-3 max-h-[28rem] overflow-auto">
        {tab === "glossary" ? (
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-cream text-left text-ink-soft"><tr><th>English</th><th>हिन्दी</th><th>Hinglish</th><th>ଓଡ଼ିଆ</th><th>Category</th></tr></thead>
            <tbody>
              {terms.slice(0, 300).map((r) => (
                <tr key={String(r.term_id)} className="border-t border-cream-2 align-top">
                  <td className="py-1 font-semibold">{String(r.en ?? "")}</td><td>{String(r.hi ?? "")}</td>
                  <td className="text-ink-soft">{String(r.hinglish ?? "")}</td><td>{String(r.or ?? "")}</td>
                  <td className="text-ink-soft">{String(r.category ?? "").replace(/_/g, " ")}{r.reviewed ? "" : " · unreviewed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-cream text-left text-ink-soft"><tr><th>Source</th><th>Priority</th><th>Freshness</th><th>Versions</th><th>Passages</th><th>Last checked</th></tr></thead>
            <tbody>
              {srcs.map((r) => (
                <tr key={String(r.source_id)} className="border-t border-cream-2 align-top">
                  <td className="py-1"><a href={String(r.url)} target="_blank" rel="noreferrer" className="underline decoration-cream-2">{String(r.title)}</a></td>
                  <td>{String(r.priority)}</td>
                  <td><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${tone[String(r.freshness)] ?? ""}`}>{String(r.freshness)}</span></td>
                  <td>{String(r.versions)}</td><td>{String(r.passages)}</td>
                  <td className="text-ink-soft">{r.days_since_check === 0 ? "today" : `${r.days_since_check} d ago`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === "glossary" && terms.length > 300 && <p className="mt-2 text-xs text-ink-soft">Showing 300 of {terms.length} — search to narrow.</p>}
      </div>
    </section>
  );
}
