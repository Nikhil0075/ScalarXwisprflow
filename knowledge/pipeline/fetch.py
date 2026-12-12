from __future__ import annotations

import argparse
import os
import re
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit

import requests
from lxml import etree, html

from . import manual
from .expansion_intake import NAME_LIST, clear_pages, directory_links, is_expansion, safe_link

from .common import BUILD, MB, RAW, json_file, load_yaml, now, official, plain, read_json, sectors, sha

USER_AGENT = "SahayakSetuKB/1.0 (public welfare reference index)"
ROBOT_TOKEN = "sahayaksetukb"
TIMEOUT = (8, 20)
MAX_FILE = 36 * MB
SCAN_LOCK = threading.Lock()
SKIP = re.compile(
    r"beneficiar(?:y|ies)\s+list|(?:list|details|record)\s+of\s+(?:beneficiar|applicant|select(?:ed|ion)|candidates|officers)|"
    r"results?\s+(?:of|for)\s+(?:application|candidate|scholar)|(?:list-of-dssos|staff_listing|who.s-who|awardees|merit-list)|"
    r"selected candidates|individual court orders|names of beneficiaries", re.I
)


class FetchError(Exception):
    pass


def robots_rules(text):
    groups = []
    agents, rules = [], []
    for line in text.splitlines():
        name, sep, value = line.split("#", 1)[0].partition(":")
        if not sep:
            continue
        name, value = name.strip().lower(), value.strip()
        if name == "user-agent":
            if rules:
                groups.append((agents, rules))
                agents, rules = [], []
            agents.append(value.lower())
        elif name in {"allow", "disallow", "crawl-delay"} and value and agents:
            rules.append((name, value))
    groups.append((agents, rules))
    specific = [rules for agents, rules in groups if ROBOT_TOKEN in agents]
    return [rule for group in (specific or [rules for agents, rules in groups if "*" in agents]) for rule in group]


def permitted(rules, url):
    parts = urlsplit(requests.utils.unquote_unreserved(url))
    target = parts.path or "/"
    if parts.query:
        target += "?" + parts.query
    matches = []
    for kind, path in rules:
        if kind == "crawl-delay":
            continue
        path = requests.utils.unquote_unreserved(path)
        pattern = re.escape(path.removesuffix("$")).replace(r"\*", ".*")
        if re.match(pattern + ("$" if path.endswith("$") else ""), target):
            matches.append((len(path.replace("*", "").removesuffix("$")), kind == "allow"))
    return not matches or max(matches)[1]


class Fetcher:
    def __init__(self, refresh=False, offline=False, recover=False):
        self.refresh = refresh
        self.offline = offline
        self.recover = recover
        self.robots_fallback = set()
        self.guard = threading.Lock()
        self.locks = {}
        self.last = {}
        self.robots = {}
        self.delays = {}
        self.local = threading.local()
        self.blobs = BUILD / "downloads"
        self.blobs.mkdir(parents=True, exist_ok=True)

    def session(self):
        if not hasattr(self.local, "session"):
            self.local.session = requests.Session()
            self.local.session.headers["User-Agent"] = USER_AGENT
        return self.local.session

    def system_session(self):
        import ssl
        import truststore
        import certifi
        from requests.adapters import HTTPAdapter

        class SystemCA(HTTPAdapter):
            def init_poolmanager(self, *a, **kw):
                context = truststore.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
                context.load_verify_locations(certifi.where())
                kw["ssl_context"] = context
                return super().init_poolmanager(*a, **kw)

        if not hasattr(self.local, "system_session"):
            session = requests.Session()
            session.headers["User-Agent"] = USER_AGENT
            session.mount("https://", SystemCA())
            self.local.system_session = session
        return self.local.system_session

    def request(self, url, headers):
        timeout = (12, 60) if self.recover else TIMEOUT
        try:
            return self.session().get(url, headers=headers, timeout=timeout, stream=True, allow_redirects=False)
        except requests.exceptions.SSLError:
            if not self.recover:
                raise
            return self.system_session().get(url, headers=headers, timeout=timeout, stream=True, allow_redirects=False)

    def get(self, url, headers=None, limit=MAX_FILE, robot=False):
        origin = None
        for _ in range(6):
            if not official(url):
                raise FetchError("URL or redirect outside official domains")
            parts = urlsplit(url)
            host = parts.hostname
            origin = f"{parts.scheme}://{parts.netloc}"
            if not robot:
                self.load_robots(origin)
                if not permitted(self.robots[origin], url):
                    raise FetchError("robots.txt disallows this URL")
            with self.guard:
                host_lock = self.locks.setdefault(host, threading.Lock())
            with host_lock:
                wait = self.last.get(host, 0) + self.delays.get(host, 1) - time.monotonic()
                if wait > 0:
                    time.sleep(wait)
                self.last[host] = time.monotonic()
                with self.request(url, headers) as response:
                    status = response.status_code
                    result_headers = dict(response.headers.items())
                    if status in {301, 302, 303, 307, 308}:
                        location = response.headers.get("Location")
                        if not location:
                            raise FetchError("redirect has no location")
                        url = urljoin(url, location)
                        continue
                    if status in {429, 503} and response.headers.get("Retry-After"):
                        retry = response.headers["Retry-After"]
                        try:
                            delay = int(retry) if retry.isdigit() else (parsedate_to_datetime(retry).timestamp() - time.time())
                            self.last[host] = max(self.last[host], time.monotonic() + max(0, delay) - self.delays.get(host, 1))
                        except (ValueError, TypeError, OverflowError):
                            pass
                    if status != 200:
                        return status, result_headers, b"", url
                    length = response.headers.get("Content-Length", "")
                    if length.isdigit() and int(length) > limit:
                        raise FetchError(f"file exceeds {limit // MB} MB intake limit")
                    data = bytearray()
                    for part in response.iter_content(64 * 1024):
                        data.extend(part)
                        if len(data) > limit:
                            raise FetchError(f"file exceeds {limit // MB} MB intake limit")
                    return status, result_headers, bytes(data), url
        raise FetchError("too many redirects")

    def load_robots(self, origin):
        with self.guard:
            robot_lock = self.locks.setdefault(origin + "/robots.txt", threading.Lock())
        with robot_lock:
            if origin in self.robots:
                return
            try:
                status, headers, data, _ = self.get(origin + "/robots.txt", limit=500_000, robot=True)
            except (requests.RequestException, FetchError) as exc:
                raise FetchError(f"robots.txt unavailable ({type(exc).__name__})") from exc
            if status not in {200, 204, 404, 410}:
                raise FetchError(f"robots.txt returned HTTP {status}")
            rules = robots_rules(data.decode("utf-8", errors="replace"))
            host = urlsplit(origin).hostname
            for kind, value in rules:
                if kind == "crawl-delay":
                    try:
                        self.delays[host] = max(self.delays.get(host, 1), float(value))
                    except ValueError:
                        pass
            self.robots[origin] = rules

    def refreshes(self, seed):
        """Scheduled runs can re-check only some priority tiers (SAHAYAK_REFRESH_PRIORITIES=P0,P1)
        and sectors (SAHAYAK_REFRESH_SECTORS=agriculture); the rest come from the cache."""
        if not self.refresh:
            return False
        tiers = {t.strip().upper() for t in os.environ.get("SAHAYAK_REFRESH_PRIORITIES", "").split(",") if t.strip()}
        wanted = {t.strip() for t in os.environ.get("SAHAYAK_REFRESH_SECTORS", "").split(",") if t.strip()}
        return (not tiers or str(seed.get("priority", "")).upper() in tiers) and (
            not wanted or seed.get("domain", "disability") in wanted)

    def cached(self, url, limit=MAX_FILE, refresh=None, *, snapshot=None, persist=True):
        if not official(url):
            raise FetchError("URL outside approved intake policy")
        refresh = self.refresh if refresh is None else refresh
        key = sha(url.encode())
        meta_path = self.blobs / (key + ".json")
        blob_path = self.blobs / (key + ".bin")
        previous = snapshot or (read_json(meta_path) if persist else None)
        if not previous and persist:
            # A portable ZIP includes accepted originals and their fetch records.
            baseline = read_json(RAW / "fetch_manifest.json", {}).get(url)
            if baseline:
                previous = baseline["fetch"]
                blob_path = RAW / baseline["path"]
        available = previous and (snapshot is not None or blob_path.is_file())
        if url in load_exclusions():
            raise FetchError("excluded by privacy review")
        manual_input = manual.read(url) if persist else None
        if manual_input:
            receipt, payload = manual_input
            if previous and previous["sha256"] == receipt["sha256"] and previous.get("fetched_via") == "manual":
                return previous, payload
            return receipt, payload
        if self.offline or not refresh:
            if available:
                if snapshot:
                    return previous, b""
                data = blob_path.read_bytes()
                if sha(data) == previous["sha256"]:
                    return previous, data
            if self.offline:
                previous_errors = read_json(RAW / "fetch_errors.json", read_json(BUILD / "fetch_errors.json", {}))
                raise FetchError(previous_errors.get(url, "not available in offline cache"))
        elif available and not any((previous.get("etag"), previous.get("last_modified"))):
            return {**previous, "refresh_note": "cached copy retained; server gave no conditional validators"}, b"" if snapshot else blob_path.read_bytes()
        headers = {}
        if available and refresh:
            if previous.get("etag"):
                headers["If-None-Match"] = previous["etag"]
            if previous.get("last_modified"):
                headers["If-Modified-Since"] = previous["last_modified"]
        for attempt in range(3):
            try:
                status, response_headers, data, final = self.get(url, headers, limit)
            except (requests.ConnectionError, requests.Timeout):
                if not self.recover or attempt == 2:
                    raise
                time.sleep(2 ** attempt)
                continue
            if attempt == 2 or status not in {408, 429, 500, 502, 503, 504}:
                break
            # Retry-After is honoured by the existing per-host scheduler.
            time.sleep(2 ** attempt)
        if status == 304 and available:
            return previous, b"" if snapshot else blob_path.read_bytes()
        if status != 200:
            raise FetchError(f"HTTP {status}")
        digest = sha(data)
        info = {key.lower(): value for key, value in response_headers.items()}
        if available and digest == previous["sha256"]:
            return previous, b"" if snapshot else data
        fetched = dict(
            url=final, requested_url=url, sha256=digest, bytes=len(data), fetched_at=now(),
            content_type=info.get("content-type", ""), etag=info.get("etag"),
            last_modified=info.get("last-modified"),
            **({"robots_note": "robots.txt could not be reached; fetched only a pinned document at five-second minimum spacing"}
               if any(f"{urlsplit(u).scheme}://{urlsplit(u).netloc}" in self.robots_fallback for u in (url, final)) else {}),

        )
        if persist:
            target = self.blobs / (key + ".bin")
            target.write_bytes(data)
            json_file(meta_path, fetched)
        return fetched, data





def load_exclusions():
    return read_json(RAW / "excluded.json", read_json(BUILD / "excluded.json", {}))


def link_records(tree, url):
    for anchor in tree.xpath("self::a[@href]|.//a[@href]"):
        href = anchor.get("href", "").strip()
        if not href or href.startswith(("#", "mailto:", "tel:", "javascript:")):
            continue
        dest = urljoin(url, href)
        if urlsplit(dest).scheme not in {"https", "http"}:
            continue
        label = plain(" ".join(anchor.itertext())) or anchor.get("aria-label") or anchor.get("title")
        if not label:
            continue
        yield label, dest, anchor


def select_links(tree, url, pattern, limit, query_params=()):
    rule = re.compile(pattern, re.I)
    seen = set()
    for label, dest, node in link_records(tree, url):
        row = node.xpath("ancestor::tr[1]")
        context = plain(" ".join(row[0].itertext())) if row else label
        if len(context) > 350:
            context = label
        if not official(dest) or not rule.search(f"{context} {dest}") or SKIP.search(f"{context} {dest}"):
            continue
        parts = urlsplit(dest)
        dest = urlunsplit((*parts[:4], ""))
        if dest == url or dest in seen or (parts.query and "download" not in dest.lower()
                and not any(parts.query.casefold().startswith(param + "=") for param in query_params)):
            continue
        date = re.search(r"\b(\d\d)/(\d\d)/(\d{4})\b", context)
        seen.add(dest)
        issued = "-".join(reversed(date.groups())) if date else None
        title = re.split(r"\s+\d\d/\d\d/\d{4}|\s+Download\s*\(|\s+Accessible Version\b", context, maxsplit=1)[0].strip()
        yield {"url": dest, "title": title, "issue_date": issued}
        if len(seen) >= limit:
            break


def fetch_one(fetcher, seed):
    try:
        if is_expansion(seed) and seed.get("discovered_scheme") and NAME_LIST.search(seed["title"]):
            raise FetchError("excluded named-person directory")
        if not official(seed["url"]) or is_expansion(seed) and not safe_link(seed["url"]):
            raise FetchError("source host or URL is outside the approved intake policy")
        if SKIP.search(f"{seed['title']} {seed['url']}"):
            raise FetchError("excluded by privacy intake rule")
        excerpt = RAW / "evidence" / (seed["id"] + ".json")
        if is_expansion(seed):
            return fetch_expansion(fetcher, seed, excerpt)
        if (seed.get("page_allowlist") or seed.get("office_directory")) and excerpt.is_file() and not fetcher.refreshes(seed):
            cached = read_json(excerpt)
            if cached.get("page_allowlist") == seed.get("page_allowlist"):
                return seed, {**cached["fetch"], "excerpt_format": cached.get("format", "pdf_excerpt")}, excerpt.read_bytes(), True, None
        meta, data = fetcher.cached(seed["url"], refresh=fetcher.refreshes(seed))
        if len(data) < 120:
            raise FetchError("empty response")
        pdf = b"%PDF-" in data[:1024]
        if seed.get("pdf") and not pdf:
            raise FetchError("expected PDF but received HTML or another format")
        if not pdf and b"<html" not in data[:4096].lower() and b"<!doctype html" not in data[:4096].lower():
            raise FetchError("unsupported content type")
        return seed, meta, data, pdf, None
    except (FetchError, requests.RequestException, OSError, ValueError, etree.LxmlError, RuntimeError) as exc:
        if isinstance(exc, requests.RequestException):
            exc = f"network error ({type(exc).__name__})"
        return seed, None, None, False, str(exc)


def fetch_expansion(fetcher, seed, path):
    from .extract import ExtractionError

    signature = {k: seed.get(k) for k in ("url", "language", "page_allowlist", "discover", "scheme_directory")}
    for key in ("content_pattern", "sections"):
        if seed.get(key):
            signature[key] = seed[key]
    if seed.get("ocr_discovery"):
        signature["ocr_discovery"] = True
    for flag in ("match_language", "decode_kruti_dev_010"):
        if seed.get(flag):
            signature[flag] = True
    from .public_contacts import toll_free_numbers

    if numbers := toll_free_numbers(seed["id"]):
        signature["public_toll_free"] = {"extractor": 2, "numbers": numbers}
    cached = read_json(path, {})
    if cached.get("request") != signature:
        cached = {}
    try:
        meta, data = fetcher.cached(seed["url"], refresh=fetcher.refreshes(seed), snapshot=cached.get("fetch"), persist=False)
        if data:
            if len(data) < 120:
                raise FetchError("empty response")
            pdf = b"%PDF-" in data[:1024]
            if seed.get("pdf") and not pdf:
                raise FetchError("expected a PDF")
            if not pdf and not re.search(rb"<(?:html|!doctype html|body|main)\b", data[:8192], re.I):
                raise FetchError("response is neither a PDF nor an HTML document")
            # MuPDF contexts must not run concurrently in Python threads.
            if pdf:
                with SCAN_LOCK:
                    pages, excluded = clear_pages(data, seed, meta["url"], pdf)
            else:
                pages, excluded = clear_pages(data, seed, meta["url"], pdf)
            links = list(directory_links(data, seed, meta["url"])) if seed.get("discover") and not pdf else []
            cached = {"fetch": meta, "pages": pages, "format": "pdf_excerpt" if pdf else "html_excerpt",
                      "page_allowlist": seed.get("page_allowlist"), "excluded_pages": excluded, "discovery": links,
                      "request": signature}
            json_file(path, cached)
    except ExtractionError as exc:
        raise FetchError(str(exc)) from exc
    return seed, {**meta, "excerpt_format": cached["format"], "discovery": cached.get("discovery", []),
                  "excluded_pages": cached.get("excluded_pages", [])}, path.read_bytes(), False, None


def seeds():
    # Sectors added through the registry bring their own seed file (sectors.yaml → seeds:).
    for sector in sectors():
        if sector.get("seeds"):
            for seed in load_yaml(sector["seeds"]):
                yield {"domain": sector["id"], **seed}


def batch(fetcher, entries):
    with ThreadPoolExecutor(max_workers=14) as pool:
        return list(pool.map(lambda seed: fetch_one(fetcher, seed), entries))


def collect(fetcher, expand, only=None):
    entries = list(seeds())
    entries += manual.additional_seeds({seed["url"] for seed in entries})
    if only:
        entries = [seed for seed in entries if seed.get("domain", "disability") in only or seed.get("scheme_directory")]
    first = batch(fetcher, entries)
    extra = []
    visited = {seed["url"] for seed in entries}
    for seed, meta, data, pdf, error in first:
        if error or pdf or not expand or not seed.get("discover") or meta.get("robots_note"):
            continue
        if is_expansion(seed):
            links = meta.get("discovery", [])
        else:
            tree = html.fromstring(data)
            main = tree.xpath("//main|//*[@id='main-content']|//*[@role='main']")
            links = select_links(main[0] if main else tree, meta["url"], seed["discover"], seed.get("limit", 15))
        for found in links:
            new = found
            if seed.get("scheme_directory"):
                from .expansion_intake import route_candidate
                new = route_candidate(found, seed, sectors())
                if not new:
                    continue
            if new["url"] in visited or only and new.get("domain", seed.get("domain", "disability")) not in only:
                continue
            visited.add(new["url"])
            extra.append({
                **{k: v for k, v in seed.items() if k not in {"discover", "limit", "issue_date", "effective_date", "superseded_by", "scheme_directory", "page_allowlist", "index_only", "content_pattern", "office_type", "district_office"}},
                **new, "id": seed["id"] + "_" + sha(new["url"].encode())[:10],
                **({"categories": ["general"], "priority": "P1"} if new.get("discovered_scheme") else {}),
                **({"native_only": True} if is_expansion(seed) and not seed.get("ocr_discovery") else {}),
                "doc_type": "guideline" if ".pdf" in new["url"].lower() else "portal_page",
            })
    results = first + batch(fetcher, extra)
    if not fetcher.offline:
        errors = read_json(RAW / "fetch_errors.json", read_json(BUILD / "fetch_errors.json", {}))
        for seed, _, _, _, error in results:
            errors.pop(seed["url"], None)
            if error:
                errors[seed["url"]] = error
        json_file(RAW / "fetch_errors.json", errors)
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--refresh", action="store_true")
    parser.add_argument("--recover", action="store_true")
    args = parser.parse_args()
    for seed, meta, _, _, error in collect(Fetcher(args.refresh, recover=args.recover), expand=True):
        print(seed["id"], error or f"{meta['bytes']:,} bytes", flush=True)
