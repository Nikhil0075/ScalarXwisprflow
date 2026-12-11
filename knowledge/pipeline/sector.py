
"""Load inputs and normalize routing metadata for registered welfare sectors."""
from collections import defaultdict
import re
from urllib.parse import urlsplit

from .common import INPUT, load_yaml, sectors

LEGACY = {"disability", "agriculture"}
AUDIENCE = set("farmer pwd senior widow woman child student sc st obc minority bpl worker street_vendor artisan transgender any".split())
STATES = dict(row.split(":", 1) for row in (
    "OR:Odisha|UP:Uttar Pradesh|BR:Bihar|MP:Madhya Pradesh|RJ:Rajasthan|JH:Jharkhand|CT:Chhattisgarh|"
    "AN:Andaman and Nicobar Islands|AP:Andhra Pradesh|AR:Arunachal Pradesh|AS:Assam|CH:Chandigarh|"
    "DH:Dadra and Nagar Haveli and Daman and Diu|DL:Delhi|GA:Goa|GJ:Gujarat|HR:Haryana|HP:Himachal Pradesh|"
    "JK:Jammu and Kashmir|KA:Karnataka|KL:Kerala|LA:Ladakh|LD:Lakshadweep|MH:Maharashtra|MN:Manipur|"
    "ML:Meghalaya|MZ:Mizoram|NL:Nagaland|PY:Puducherry|PB:Punjab|SK:Sikkim|TN:Tamil Nadu|TG:Telangana|"
    "TR:Tripura|UK:Uttarakhand|WB:West Bengal"
).split("|"))
STATE_CODES = {"IN", *("IN-" + code for code in STATES)}
BELT = tuple("IN-" + code for code in list(STATES)[:7])
LOOKUP = {re.sub(r"[^a-z]", "", name.lower()): "IN-" + code for code, name in STATES.items()}
LOOKUP.update(orissa="IN-OR", odisha="IN-OR", uttarakhand="IN-UK", delhi="IN-DL", nctdelhi="IN-DL")


def input_path(domain, name):
    return INPUT / "sectors" / domain / name


def sector_data(domain, name):
    return load_yaml("sectors/" + domain + "/" + name)


def configurations():
    return {item["id"]: sector_data(item["id"], "catalog.yaml") for item in sectors()}


def slug(text):
    return re.sub(r"[^a-z0-9]+", "_", text.casefold()).strip("_")


def state_code(value):
    if not value or value == "central":
        return "IN"
    normalized = str(value).upper().replace("_", "-")
    return normalized if normalized in STATE_CODES else LOOKUP.get(re.sub(r"[^a-z]", "", str(value).lower()))


def routing(seed, url):
    value = seed.get("state") or seed.get("jurisdiction")
    code = state_code(value)
    if code is None:
        host = urlsplit(url).hostname or ""
        code = next((c for name, c in LOOKUP.items() if name in host.split(".")), None)
        if code is None and seed.get("district_office"):
            code = "IN-OR"
    if code is None:
        raise ValueError(f"Unknown jurisdiction {value!r} for {seed['id']}")
    return {"state": code, "jurisdiction": "central" if code == "IN" else "state",
            "district": seed.get("district") or seed.get("district_office")}


def metadata(domain, scheme_id, entry):
    defaults = {"agriculture": ["farmer"], "disability": ["pwd"], "education": ["student"],
                "women_child": ["woman"], "labour": ["worker"]}
    audience = entry.get("audience", defaults.get(domain, ["any"]))
    minor = bool(entry.get("minor_likely") or domain == "education" or "child" in audience or re.search(
        r"scholarship|pre_matric|post_matric|banishree|student_bus|schoolchild", scheme_id, re.I))
    return {"audience": audience,
            "minor_likely": minor, "life_events": entry.get("life_events", [])}


def apply_routing(sources, pages, schemes, chunks, offices):
    refs = defaultdict(list)
    for source in sources.values():
        for key in source["scheme_ids"]:
            refs[key].append(source)
    languages = defaultdict(set)
    states = defaultdict(set)
    for page in pages:
        lang = page.get("extraction_lang")
        if lang and not page.get("unusable_reason") and page.get("garble_score") == 0:
            languages[page["source_id"]].add(lang)
    for office in offices:
        source = sources[office["source_id"]]
        office["state"] = state_code(office.get("state")) if office.get("state") is not None else source["state"]
        for key in source["scheme_ids"]:
            if office["state"] != "IN" and not source.get("local_example"):
                states[key].add(office["state"])
    by_scheme = {s["scheme_id"]: s for s in schemes}
    for scheme in schemes:
        key = scheme["scheme_id"]
        source = sources[scheme["source_id"]]
        scheme["state"] = source["state"]
        scheme["jurisdiction"] = source["jurisdiction"]
        scheme["languages_available"] = sorted(set().union(*(languages[s["source_id"]] for s in refs[key])))
        local = states[key] | {s["state"] for s in refs[key] if s["state"] != "IN" and not s.get("local_example")}
        scheme["states_applicable"] = (sorted(local) or ["IN"]) if source["state"] == "IN" else [source["state"]]
    for chunk in chunks:
        source = sources[chunk["source_id"]]
        chunk["state"] = source["state"]
        chunk["jurisdiction"] = source["jurisdiction"]
        entries = [by_scheme[k] for k in chunk["scheme_ids"] if k in by_scheme]
        audience = sorted({tag for entry in entries for tag in entry["audience"]} - {"any"})
        fallback = metadata(source["domain"], "", {})
        chunk["audience"] = audience or fallback["audience"]
        chunk["minor_likely"] = (any(s["minor_likely"] for s in entries) or fallback["minor_likely"]
            or bool(re.search(r"_(?:child|children|minor|schoolchild)(?:_|$)", source["source_id"])))
