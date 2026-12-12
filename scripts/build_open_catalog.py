"""Build the app's catalog for the 'ask about a scheme' sectors.

Reads knowledge/catalog/schemes.jsonl (the Codex-built catalog) and public/illustrations/manifest.json,
writes public/data/open-schemes.json (loaded by the phone only when a sector is opened) (what a scheme card shows, in en/hi/or, only fields that have official
evidence) and 256 px WebP thumbnails under public/illustrations/thumb/ (the 1024 px originals are
~60 KB each; a sector screen shows up to ten tiles).

    python scripts/build_open_catalog.py

A national scheme's papers, office, helpline or conditions often come from ONE state's or district's page
("Aadhaar and PAN on Peddapalli's Mudra checklist"). Those lines are not true for everyone, so on a national
card they go under local[<state>] and the app adds them only for people from that state. The card's own
fields hold only what applies across India.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LEGACY = {"disability", "agriculture"}  # guided journeys with their own rules in data/
THUMB = 256

# Words in a line that tie it to one state. Districts are listed under their state.
PLACES = {
    "IN-AP": "Andhra Pradesh", "IN-AR": "Arunachal", "IN-AS": "Assam", "IN-BR": "Bihar", "IN-CT": "Chhattisgarh",
    "IN-DL": "Delhi", "IN-GA": "Goa", "IN-GJ": "Gujarat", "IN-HP": "Himachal", "IN-HR": "Haryana",
    "IN-JH": "Jharkhand|Dhanbad", "IN-JK": "J&K|Jammu|Kashmir", "IN-KA": "Karnataka", "IN-KL": "Kerala",
    "IN-MH": "Maharashtra|Thane|Buldhana", "IN-ML": "Meghalaya", "IN-MN": "Manipur", "IN-MP": "Madhya Pradesh",
    "IN-MZ": "Mizoram", "IN-NL": "Nagaland", "IN-OR": "Odisha|Malkangiri|Gajapati", "IN-PB": "Punjab",
    "IN-PY": "Puducherry", "IN-RJ": "Rajasthan", "IN-SK": "Sikkim", "IN-TG": "Telangana|Peddapalli",
    "IN-TN": "Tamil Nadu", "IN-TR": "Tripura", "IN-UK": "Uttarakhand", "IN-UP": "Uttar Pradesh|Ghaziabad",
    "IN-WB": "West Bengal",
}
# Checked by hand: national rules or numbers that were only read on a state's website.
NATIONAL = {"naps_identity_apprentice", "nalsa_survivor_compensation_support", "helpline:1098"}
# Checked by hand: papers for people who want to RUN a service centre, not for people visiting one.
NOT_FOR_APPLICANTS = {"csc_uk_tec", "csc_uk_aadhaar"}


def place_of(text: str, source_state: str | None = None, key: str = "") -> str | None:
    """The state a line belongs to, or None when it holds across India."""
    if key in NATIONAL:
        return None
    for code, words in PLACES.items():
        if re.search(rf"\b(?:{words})\b", text or ""):
            return code
    return source_state if source_state and source_state != "IN" else None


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

    source_state = {x["source_id"]: x.get("state") or "IN" for x in jsonl(ROOT / "knowledge/sources.jsonl")}

    schemes = []
    for c in jsonl(ROOT / "knowledge/catalog/schemes.jsonl"):
        d = c.get("domain")
        if d in LEGACY or d not in ids or c.get("status") == "historical":
            continue
        name = c.get("name") or {}
        central = (c.get("state") or "IN") == "IN"
        local: dict[str, dict] = {}

        def scope(text: str, src: str | None, key: str = "") -> str | None:
            return place_of(text, source_state.get(src or ""), key) if central else None

        docs = []
        for x in c.get("documents") or []:
            label = tri(x.get("label")) if isinstance(x, dict) else None
            if not label or x.get("doc_id") in NOT_FOR_APPLICANTS:
                continue
            at = scope(label["en"], x.get("source_id"), x.get("doc_id") or "")
            into = local.setdefault(at, {}).setdefault("docs", []) if at else docs
            # Two official pages can list the same paper. The page is kept when it is not the card's own source.
            if not any(have["en"] == label["en"] for have in into):
                url = x.get("url") or ""
                into.append({**label, **({"url": url} if url and url != c.get("url") else {})})
        # Eligibility is shown as the plain paraphrase of a verbatim official quote (English only for now).
        who = []
        for r in c.get("eligibility") or []:
            if isinstance(r, dict) and r.get("text_en"):
                at = scope(r["text_en"], r.get("source_id"))
                (local.setdefault(at, {}).setdefault("who_en", []) if at else who).append(r["text_en"])
        where = tri(c.get("where_to_apply"))
        if where and (at := scope(where["en"], None)):
            local.setdefault(at, {})["where"] = where
            where = None
        hl = c.get("helpline") if isinstance(c.get("helpline"), dict) else None
        helpline = {"number": hl["number"], "label": hl.get("label", "")} if hl and hl.get("number") else None
        if helpline and (at := scope(helpline["label"], hl.get("source_id"), f"helpline:{helpline['number']}")):
            local.setdefault(at, {})["helpline"] = helpline
            helpline = None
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
            # The page the amount was read from, when it is not the card's own source.
            **({"benefit_url": u} if (u := next((x.get("url") for x in c.get("citations") or [] if x.get("field") == "benefit_summary"), "")) and u != c.get("url") else {}),
            "where": where,
            "docs": docs,
            "who_en": who[:4],
            "portal": portal if portal.startswith("http") and not portal.lower().split("?")[0].endswith(".pdf") else "",
            "helpline": helpline,
            **({"local": local} if local else {}),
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
    print(f"open-schemes.json: {len(sectors)} sectors, {len(schemes)} schemes ({full} with where + documents for everyone the card is for)")
    moved = [f"{s['id']} ({', '.join(s['local'])})" for s in schemes if s.get("local")]
    print(f"{len(moved)} national cards have state-only lines: {'; '.join(moved)}")


if __name__ == "__main__":
    main()
