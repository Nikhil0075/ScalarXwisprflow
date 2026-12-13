"""Fetch offices and towns from OpenStreetMap (ODbL), one state at a time, into knowledge/raw/osm/<state>.json.

Only named places: hospitals, clinics, banks, post offices, government offices, service centres, towns.
Already fetched states are skipped, so a stopped run can be started again. Then: npm run nearby:build
Run: python -X utf8 scripts/fetch-offices.py [IN-OD IN-UP ...]
"""
import json, pathlib, sys, time, urllib.parse, urllib.request

STATES = "IN-OD IN-UP IN-BR IN-MP IN-RJ IN-JH IN-CG IN-HP IN-UK IN-PB IN-HR IN-DL IN-GJ IN-MH IN-WB IN-AS IN-TG IN-AP IN-KA IN-KL IN-TN IN-GA IN-JK IN-LA IN-SK IN-AR IN-NL IN-MN IN-MZ IN-TR IN-ML IN-PY IN-CH IN-DH IN-AN IN-LD".split()
WORDS = ("common service|(^|[^a-z])csc([^a-z]|$)|jan ?se[vw]a|lok ?se[vw]a|e-?mitra|panchayat|block (development )?off|tah?a?e?h?sil|collector|municipal|nagar ?(nigam|palika|parishad)"
         "|social welfare|angan|aadha|ration|fair price|one stop|sakhi|legal (service|aid)|labou?r off|agricultur|krishi|krushi|gas agency|indane|bharat ?gas|hp gas"
         "|जन सेवा|पंचायत|ब्लॉक|प्रखंड|तहसील|आंगनवा|आधार|राशन|कलेक्ट|नगर|विधिक|कृषि|श्रम|समाज")
out = pathlib.Path("knowledge/raw/osm")
out.mkdir(parents=True, exist_ok=True)

for st in sys.argv[1:] or STATES:
    f = out / f"{st}.json"
    if f.exists():
        continue
    q = f"""[out:json][timeout:170];area["ISO3166-2"="{st}"]->.a;(
nwr[amenity~"^(hospital|clinic|post_office|bank|townhall|social_facility|community_centre)$"][name](area.a);
nwr[healthcare][name](area.a);
nwr[office][name](area.a);
nwr[shop][name~"{WORDS}",i](area.a);
node[place~"^(city|town)$"][name](area.a););out center tags;"""
    for attempt in range(6):
        t = time.time()
        try:
            req = urllib.request.Request("https://overpass-api.de/api/interpreter", data=urllib.parse.urlencode({"data": q}).encode(), headers={"User-Agent": "nearby-offices-build/1.0"})
            d = json.load(urllib.request.urlopen(req, timeout=200))
            if d.get("remark") or not d["elements"]:
                raise RuntimeError(d.get("remark", "empty"))
            f.write_text(json.dumps([{"t": e["tags"], "p": [e.get("lat") or e["center"]["lat"], e.get("lon") or e["center"]["lon"]]} for e in d["elements"]], ensure_ascii=False), encoding="utf-8")
            print(st, len(d["elements"]), round(time.time() - t), "s", d["osm3s"]["timestamp_osm_base"], flush=True)
            break
        except Exception as x:
            print(st, "try", attempt + 1, str(x)[:120], flush=True)
            time.sleep(20 * (attempt + 1))
    time.sleep(5)
