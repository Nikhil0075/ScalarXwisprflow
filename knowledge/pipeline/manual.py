import re
from urllib.parse import urlsplit

from .common import ROOT, now, official, sha

PRIVATE = re.compile(r"beneficiar(?:y|ies)[\s_.-]*list|selected[\s_.-]*candidate", re.I)

INBOX = ROOT / "manual_inbox"


def read(url):
    if not official(url) or not INBOX.is_dir():
        return None
    for sidecar in sorted(INBOX.glob("*.url.txt")):
        if sidecar.is_symlink():
            continue
        pinned = sidecar.read_text(encoding="utf-8-sig").strip()
        if pinned != url:
            continue
        document = sidecar.with_name(sidecar.name.removesuffix(".url.txt"))
        if document.is_symlink() or document.suffix.lower() not in {".pdf", ".html", ".htm"} or not document.is_file():
            continue
        content = document.read_bytes()
        return {"url": url, "requested_url": url, "sha256": sha(content), "bytes": len(content),
                "fetched_at": now(), "fetched_via": "manual"}, content
    return None

def additional_seeds(known_urls):
    rows = []
    for sidecar in sorted(INBOX.glob("*.url.txt")):
        if sidecar.is_symlink():
            continue
        url = sidecar.read_text(encoding="utf-8-sig").strip()
        if not official(url) or url in known_urls or PRIVATE.search(url):
            continue
        path = sidecar.with_name(sidecar.name.removesuffix(".url.txt"))
        if not path.is_file() or path.is_symlink() or PRIVATE.search(path.stem) or path.suffix.lower() not in {".pdf", ".html", ".htm"}:
            continue
        host = urlsplit(url).hostname
        domain = "agriculture" if host.startswith(("agri", "pmkisan", "pmfby", "cmkisan", "soilhealth", "horticulture", "enam")) else "disability"
        rows.append({"id": "src_inbox_" + sha(url.encode())[:16], "url": url,
                     "title": path.stem.replace("_", " "), "publisher": host,
                     "domain": domain, "priority": "P2", "schemes": [], "categories": ["general"],
                     "jurisdiction": "odisha" if host.endswith("odisha.gov.in") else "central",
                     "doc_type": "guideline" if path.suffix.lower() == ".pdf" else "portal_page",
                     "language": "en"})
        known_urls.add(url)
    return rows
