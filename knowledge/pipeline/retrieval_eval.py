from collections import Counter, defaultdict
import math
import re

from .common import BUILD, RAW, write
from .sector import LEGACY

TOKEN = re.compile(r"[^\W_]|[\u0900-\u097f\u0b00-\u0b7f]")
WORDS = re.compile(r"[\w\u0900-\u097f\u0b00-\u0b7f]+")
STOP = set("the and from for with into which what this that you can how where does get there is have my am i do need in a to of me by".split())


def tokens(text):
    return [word for word in WORDS.findall(text.casefold()) if len(word) >= 2 and word not in STOP]


def terms_in_query(terms, query, lang):
    found = set()
    for term in terms:
        lane = term[lang]
        aliases = [lane["canonical"], *lane.get("variants", []), *lane.get("spoken", [])]
        if any(alias and len(alias) >= 3 and alias.casefold() in query.casefold() for alias in aliases):
            found.update(tokens(term["en"]["canonical"]))
    return found


def report_retrieval(chunks, terms, questions, schemes=()):
    index = defaultdict(list)
    lengths = []
    domain_counts, domain_lengths = Counter(), Counter()
    terms_by_domain = defaultdict(list)
    names = defaultdict(list)
    scheme_chunks = defaultdict(list)
    for scheme in schemes:
        names[scheme["domain"]].append((scheme["scheme_id"], scheme["name"], scheme.get("aliases", [])))
    for term in terms:
        terms_by_domain[term.get("domain", "disability")].append(term)
    for i, chunk in enumerate(chunks):
        domain = chunk.get("domain", "disability")
        words = tokens(chunk["title"] + " " + " ".join(chunk["section_path"]) + " " + chunk["text"])
        lengths.append(len(words))
        domain_counts[domain] += 1
        domain_lengths[domain] += len(words)
        if domain not in LEGACY:
            for scheme_id in chunk["scheme_ids"]:
                scheme_chunks[(domain, scheme_id)].append(i)
        for token, frequency in Counter(words).items():
            index[(domain, token)].append((i, frequency))
    totals, hits = Counter(), Counter()
    in_scope = Counter((q["domain"], q["lang"]) for q in questions if q["scope"] == "in_scope")
    failures = []
    for q in questions:
        if not q["answerable"]:
            continue
        lang = q["lang"]
        domain = q.get("domain", "disability")
        group = (domain, lang)
        routed = None
        if domain not in LEGACY:
            lane = "en" if lang == "hinglish" else lang
            normalized = " ".join(tokens(q["q"]))
            matches = []
            for key, labels, aliases in names[domain]:
                for label in (labels.get(lane), *aliases):
                    phrase = " ".join(tokens(label or ""))
                    if len(phrase) > 4 and f" {phrase} " in f" {normalized} ":
                        matches.append((len(phrase), key))
            if matches:
                routed = max(matches)[1]
        totals[group] += 1
        length_mean = domain_lengths[domain] / max(1, domain_counts[domain])
        weights = {w: 1 for w in tokens(q["q"])}
        weights.update({w: 0.8 for w in terms_in_query(terms_by_domain[domain], q["q"], lang) if w not in weights})
        scores = defaultdict(float)
        for word, weight in weights.items():
            entries = index[(domain, word)]
            idf = math.log(1 + (domain_counts[domain] - len(entries) + 0.5) / (len(entries) + 0.5))
            for i, tf in entries:
                norm = 1.2 * (0.25 + 0.75 * lengths[i] / max(1, length_mean))
                scores[i] += weight * idf * (2.2 * tf / (tf + norm))
        if routed:
            for i in scheme_chunks[(domain, routed)]:
                scores[i] += max(10, 3 * scores[i])
        ranked = sorted(scores, key=lambda i: (-scores[i], i))
        if domain in LEGACY:
            top = ranked[:5]
        else:
            top, seen = [], set()
            for i in ranked:
                source = chunks[i]["source_id"]
                if source not in seen:
                    top.append(i)
                    seen.add(source)
                    if len(top) == 5:
                        break
        expected = set(q["expected_source_ids"])
        if any(chunks[i]["source_id"] in expected for i in top):
            hits[group] += 1
        else:
            failures.append(q)
    before = {}
    baseline = RAW / "tooling" / "repair-baseline" / "retrieval.md"
    if not baseline.is_file():
        baseline = BUILD / "repair-baseline" / "retrieval.md"
    if baseline.exists():
        for line in baseline.read_text(encoding="utf8").splitlines():
            cells = [cell.strip() for cell in line.strip("|").split("|")]
            if len(cells) == 3 and cells[0] in {"en", "hi", "hinglish", "or"}:
                before[cells[0]] = "/".join(cells[1:])
    lines = ["# Retrieval smoke test", "",
             "A local lexical baseline scored the five highest-ranked chunks after glossary expansion.",
             "Scores measure whether a cited source appears in the top five. They do not measure answer accuracy.",
             "", "| Domain | Language | Before (source hits / answerable) | After (source hits / answerable) |", "| --- | --- | ---: | ---: |"]
    for (domain, lang), n in sorted(totals.items()):
        previous = before.get(lang, "—") if domain == "disability" else "—"
        lines.append(f"| {domain} | {lang} | {previous} | {hits[(domain, lang)]}/{n} |")
    lines += ["", "## Answerable queries to improve", ""] + [f'- {q["lang"]} · {q["q"]}' for q in failures]
    lines.extend(["", "## Unanswerable in-scope queries", ""])
    lines.extend(f'- {q["domain"]} · {q["lang"]} · {q["q"]}' for q in questions if q["scope"] == "in_scope" and not q["answerable"])
    write("reports/retrieval.md", "\n".join(lines) + "\n")
    return {group: (hits[group], count) for group, count in in_scope.items()}
