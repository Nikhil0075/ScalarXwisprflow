"""Build the app's catalog for the 'ask about a scheme' sectors.

Reads knowledge/catalog/schemes.jsonl (the Codex-built catalog) and public/illustrations/manifest.json,
writes public/data/open-schemes.json (loaded by the phone only when a sector is opened) (what a scheme card shows, in en/hi/or, only fields that have official
evidence) and 256 px WebP thumbnails under public/illustrations/thumb/ (the 1024 px originals are
~60 KB each; a sector screen shows up to ten tiles).

    python scripts/build_open_catalog.py
"""
from __future__ import annotations

import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LEGACY = {"disability", "agriculture"}  # guided journeys with their own rules in data/
THUMB = 256


def jsonl(p: Path) -> list[dict]:
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()]


def tri(v) -> dict | None:
    """{en,hi,or} with at least English, else None."""
    if not isinstance(v, dict) or not (v.get("en") or "").strip():
        return None
    return {k: (v.get(k) or "").strip() for k in ("en", "hi", "or")}


def thumb(rel: str) -> str:
    src = ROOT / "public/illustrations" / rel
    out = ROOT / "public/illustrations/thumb" / rel
    if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(src)
        im = im.convert("RGBA" if "A" in im.getbands() else "RGB").resize((THUMB, THUMB), Image.LANCZOS)
        im.save(out, "WEBP", quality=82, method=6)
    return "/illustrations/thumb/" + rel


def main() -> None:
    sectors = json.loads((ROOT / "data/open-sectors.json").read_text(encoding="utf-8"))["sectors"]
    ids = {s["id"] for s in sectors}
    manifest = json.loads((ROOT / "public/illustrations/manifest.json").read_text(encoding="utf-8"))
    img = {m["scheme_id"]: m["file"] for m in manifest if m.get("scheme_id")}
    sector_img = {m["sector"]: m["file"] for m in manifest if m.get("kind") == "sector"}

    schemes = []
    for c in jsonl(ROOT / "knowledge/catalog/schemes.jsonl"):
        d = c.get("domain")
        if d in LEGACY or d not in ids or c.get("status") == "historical":
            continue
        name = c.get("name") or {}
        docs = [tri(x.get("label")) for x in c.get("documents") or [] if isinstance(x, dict)]
        hl = c.get("helpline") if isinstance(c.get("helpline"), dict) else None
        portal = c.get("portal") or ""
        schemes.append({
            "id": c["scheme_id"],
            "sector": d,
            "state": c.get("state") or "IN",
            "minor": bool(c.get("minor_likely")),
            "status": c.get("status"),
            "name": {k: name.get(k) or name.get("en") or c["scheme_id"] for k in ("en", "hi", "or")},
            "aliases": [a for a in c.get("aliases") or [] if isinstance(a, str) and a.strip()],
            "benefit": tri(c.get("benefit_summary")),
            "where": tri(c.get("where_to_apply")),
            "docs": [x for x in docs if x],
            # Eligibility is shown as the plain paraphrase of a verbatim official quote (English only for now).
            "who_en": [r["text_en"] for r in c.get("eligibility") or [] if isinstance(r, dict) and r.get("text_en")][:4],
            "portal": portal if portal.startswith("http") and not portal.lower().split("?")[0].endswith(".pdf") else "",
            "helpline": {"number": hl["number"], "label": hl.get("label", "")} if hl and hl.get("number") else None,
            "source_url": c.get("url") or "",
            "last_verified": c.get("last_verified") or "",
            "img": thumb(img[c["scheme_id"]]) if c["scheme_id"] in img else None,
        })
    # Cards with the most evidence first inside each sector (the screen shows the first ten).
    score = lambda s: (bool(s["where"]) + bool(s["docs"]) + bool(s["who_en"]) + bool(s["benefit"]) + bool(s["img"]), s["state"] == "IN")
    schemes.sort(key=lambda s: (s["sector"], tuple(-int(x) for x in score(s)), s["id"]))
    out = {
        "sectors": [{**s, "img": thumb(sector_img[s["id"]]) if s["id"] in sector_img else None} for s in sectors],
        "schemes": schemes,
    }
    dest = ROOT / "public/data/open-schemes.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    for l in LEGACY:  # tab icons for the two guided sectors too
        if l in sector_img:
            thumb(sector_img[l])
    full = sum(1 for s in schemes if s["where"] and s["docs"])
    print(f"open-schemes.json: {len(sectors)} sectors, {len(schemes)} schemes ({full} with where + documents)")


if __name__ == "__main__":
    main()
