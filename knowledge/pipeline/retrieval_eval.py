from collections import Counter, defaultdict
import math
import re

from .common import BUILD, write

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


def report_retrieval(chunks, terms, questions):
    index = defaultdict(list)
    lengths = []
    domain_counts, domain_lengths = Counter(), Counter()
    terms_by_domain = defaultdict(list)
    for term in terms:
        terms_by_domain[term.get("domain", "disability")].append(term)
    for i, chunk in enumerate(chunks):
        domain = chunk.get("domain", "disability")
        words = tokens(chunk["title"] + " " + " ".join(chunk["section_path"]) + " " + chunk["text"])
        lengths.append(len(words))
        domain_counts[domain] += 1
        domain_lengths[domain] += len(words)
        for token, frequency in Counter(words).items():
            index[(domain, token)].append((i, frequency))
    totals, hits = Counter(), Counter()
    failures = []
    for q in questions:
        if not q["answerable"]:
            continue
        lang = q["lang"]
        domain = q.get("domain", "disability")
        group = (domain, lang)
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
        top = sorted(scores, key=lambda i: (-scores[i], i))[:5]
        expected = set(q["expected_source_ids"])
        if any(chunks[i]["source_id"] in expected for i in top):
            hits[group] += 1
        else:
            failures.append(q)
    before = {}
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
    write("reports/retrieval.md", "\n".join(lines) + "\n")
