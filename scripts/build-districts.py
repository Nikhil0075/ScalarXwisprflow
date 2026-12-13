"""Build public/data/districts.json: India's districts, their headquarters and big cities, with names in English, Hindi and Odia and a point on the map.

Source: Wikidata (CC0). Used on the phone to turn "मैं सीतापुर में हूँ" into a point on the map.
Run: python -X utf8 scripts/build-districts.py
"""
import json, re, urllib.parse, urllib.request

LABELS = """?{0} rdfs:label ?{1}en FILTER(LANG(?{1}en)="en")
  OPTIONAL {{ ?{0} rdfs:label ?{1}hi FILTER(LANG(?{1}hi)="hi") }} OPTIONAL {{ ?{0} rdfs:label ?{1}or FILTER(LANG(?{1}or)="or") }}"""
STATE = '?{0} wdt:P131+ ?s. ?s wdt:P300 ?st. FILTER(STRSTARTS(?st, "IN-"))'
DISTRICTS = f"""SELECT * WHERE {{ ?d wdt:P31 ?k; wdt:P17 wd:Q668; wdt:P625 ?c. ?k wdt:P279* wd:Q1149652.
  FILTER NOT EXISTS {{ ?d wdt:P576 ?gone }} {STATE.format("d")} {LABELS.format("d", "")}
  OPTIONAL {{ ?d wdt:P36 ?h. ?h wdt:P625 ?hc. {LABELS.format("h", "h")} }} }}"""
CITIES = f"""SELECT * WHERE {{ ?d wdt:P31 wd:Q1549591; wdt:P17 wd:Q668; wdt:P625 ?c. {LABELS.format("d", "")} }}"""


def ask(q):
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": q, "format": "json"})
    rows = json.load(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "districts-build/1.0"}), timeout=90))["results"]["bindings"]
    return [{k: x["value"] for k, x in r.items()} for r in rows]


DROP = re.compile(r"\s*\(.*?\)|\b(district|revenue district)\b|ज़िला|जिला|जनपद|ଜିଲ୍ଲା", re.I)
clean = lambda s: re.sub(r"\s+", " ", DROP.sub("", s)).strip(" ,")
CODES = {"IN-OD": "IN-OR", "IN-CG": "IN-CT", "IN-TS": "IN-TG"}  # the codes used in the rest of the app


def point(wkt):
    lng, lat = map(float, re.findall(r"-?[\d.]+", wkt)[:2])
    return (round(lat, 2), round(lng, 2)) if 6 < lat < 38 and 68 < lng < 98 else None


out = {}
def add(st, en, hi, od, p):
    if p and en:
        out.setdefault((CODES.get(st, st), clean(en).lower()), [CODES.get(st, st), clean(en), clean(hi), clean(od), *p])

rows = ask(DISTRICTS)
for v in rows:  # offices are in the headquarters town, not in the middle of the fields
    add(v["st"], v["en"], v.get("hi", ""), v.get("or", ""), point(v.get("hc", v["c"])) or point(v["c"]))
for v in rows:
    if "hc" in v:
        add(v["st"], v["hen"], v.get("hhi", ""), v.get("hor", ""), point(v["hc"]))
towns = list(out.values())
for v in ask(CITIES):  # a city's state is the one of the nearest headquarters
    p = point(v["c"])
    if p and not any(clean(v["en"]).lower() == t[1].lower() for t in towns):
        near = min(towns, key=lambda t: (t[4] - p[0]) ** 2 + (t[5] - p[1]) ** 2)
        add(near[0], v["en"], v.get("hi", ""), v.get("or", ""), p)
# Wikidata's point or name is wrong here; checked against OpenStreetMap towns and the offices around them.
FIXED = {
    ("IN-UP", "amethi"): ["अमेठी", "ଆମେଠି", 26.21, 81.69],  # the offices are in Gauriganj
    ("IN-UP", "gauriganj"): ["गौरीगंज", "", 26.21, 81.69],
    ("IN-UP", "hathras"): ["हाथरस", "ହାଥରସ", 27.6, 78.05],
    ("IN-MP", "khargone"): ["खरगोन", "ଖରଗୋନ", 21.83, 75.61],
    ("IN-MP", "ashoknagar"): ["अशोकनगर", "ଅଶୋକନଗର", 24.58, 77.73],
    ("IN-GJ", "dahod"): ["दाहोद", "ଦାହୋଦ", 22.84, 74.26],
    ("IN-PB", "patiala"): ["पटियाला", "ପଟିଆଲା", 30.33, 76.4],
    ("IN-MP", "singrauli"): ["सिंगरौली", "ସିଙ୍ଗରୌଲୀ", 24.2, 82.67],
}
for k, v in FIXED.items():
    out[k][2:] = v
data = sorted(out.values())
with open("public/data/districts.json", "w", encoding="utf-8", newline="\n") as f:
    f.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in data) + "\n]\n")
from collections import Counter
print(len(data), Counter(x[0] for x in data))
print("no Hindi", sum(not x[2] for x in data), "no Odia", sum(not x[3] for x in data))
