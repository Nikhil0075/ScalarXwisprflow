import io
from requests import RequestException

from PIL import Image, UnidentifiedImageError

from .clean import AADHAAR, PHONE
from .common import RAW, cite, json_file, load_yaml, official, read_json, sha
from .fetch import FetchError

IMAGE_CAP = 7_000_000


def collect_media(sources, pages, fetcher, budget=IMAGE_CAP):
    total = 0
    records = []
    seen = set()
    contents = {}
    cache_file = RAW / "media" / "cache.json"
    cached = read_json(cache_file, {})
    manifest = {}
    visuals = load_yaml("visuals.yaml")
    for page in pages:
        if page["source_id"] == visuals["source_id"] and page["page"] == 1:
            page["media"] += [
                {"url": url, "caption": caption, "kind": "image", "reuse_policy": visuals["policy"]}
                for url, caption in visuals["assets"]
            ]
        if page["source_id"] == "src_udid_rules_2024" and page["page"] == 19:
            page["media"].append({"caption": "Official blank examples of the three UDID card designs", "kind": "card_example"})
        source = sources[page["source_id"]]
        if source["doc_type"] == "form" and source["format"] == "pdf" and not page["media"]:
            page["media"].append({"kind": "form", "caption": source["title"]})
        for item in page.get("media", []):
            dest = item.get("url") or page["url"]
            caption = item["caption"]
            if AADHAAR.search(caption) or PHONE.search(caption):
                continue
            key = (dest, caption if not item.get("url") or item["kind"] != "image" else "")
            if key in seen:
                continue
            seen.add(key)
            media = {
                "media_id": "media_" + sha(repr(key).encode())[:16],
                "kind": item["kind"], "caption": caption,
                "page_id": page["page_id"], "asset_url": dest, **cite(source, page),
                "reuse_policy": item.get("reuse_policy"),
                "local_path": None, "asset_sha256": None,
                "inline_images_on_page": item.get("inline_images_on_page"),
            }
            if not item.get("url") and source["local_path"]:
                fragment = f"#page={page['page']}" if source["format"] == "pdf" else ""
                media["local_page"] = source["local_path"] + fragment
            if item.get("reuse_policy") and item["kind"] == "image" and official(dest):
                try:
                    saved = cached.get(dest)
                    if saved and not fetcher.refresh:
                        preview = (RAW.parent / saved["local_path"]).read_bytes()
                        if sha(preview) != saved["local_sha256"]:
                            raise ValueError("preview hash mismatch")
                        original_sha = saved["asset_sha256"]
                    else:
                        _, wire = fetcher.cached(dest, limit=4_000_000)
                        original_sha = sha(wire)
                        with Image.open(io.BytesIO(wire)) as image:
                            if image.width * image.height > 24_000_000 or min(image.size) < 100:
                                raise ValueError("image dimensions")
                            image.thumbnail((1200, 1200))
                            buf = io.BytesIO()
                            image.convert("RGB").save(buf, "WEBP", quality=83, method=5)
                            preview = buf.getvalue()
                    digest = sha(preview)
                    if digest not in contents and total + len(preview) <= budget:
                        path = RAW / "media" / (digest[:18] + ".webp")
                        path.parent.mkdir(parents=True, exist_ok=True)
                        path.write_bytes(preview)
                        contents[digest] = path.relative_to(RAW.parent).as_posix()
                        total += len(preview)
                    if digest in contents:
                        media["local_path"] = "knowledge/" + contents[digest]
                        media["asset_sha256"] = original_sha
                        media["local_sha256"] = digest
                        manifest[dest] = {
                            "local_path": contents[digest], "asset_sha256": original_sha, "local_sha256": digest,
                        }
                except (FetchError, OSError, ValueError, UnidentifiedImageError, RequestException):
                    media["local_status"] = "image request unavailable"
            records.append(media)
    if manifest:
        json_file(cache_file, manifest)
    return records, contents
