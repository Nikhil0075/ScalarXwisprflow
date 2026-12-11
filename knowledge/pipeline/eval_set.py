from .sector import LEGACY, input_path

LANGUAGES = ("en", "hi", "hinglish", "or")


def spoken_questions(path, schemes, sources, domain):
    result = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line or line.startswith("#"):
            continue
        lang, intent, scheme_id, source_ids, question = [field.strip() for field in line.split("|", 4)]
        if lang not in LANGUAGES:
            raise ValueError(f"Unsupported evaluation language {lang} in {path}")
        expected_schemes = [scheme_id] if scheme_id in schemes else []
        expected_sources = [source_id for source_id in source_ids.split(",") if source_id in sources]
        answerable = bool(expected_schemes and expected_sources)
        row = {
            "q": question, "lang": lang, "domain": domain, "intent": intent,
            "expected_scheme_ids": expected_schemes, "expected_source_ids": expected_sources,
            "answerable": answerable, "scope": "in_scope" if scheme_id else "out_of_scope",
            "answerability_note": "official evidence unavailable in this build" if scheme_id and not answerable else None,
        }
        if scheme_id and not expected_schemes:
            row["requested_scheme_id"] = scheme_id
        if lang == "or":
            row["review"] = "native_speaker_needed"
        result.append(row)
    return result


def questions(schemes, sources, domain="disability"):
    path = input_path(domain, "questions.psv")
    if domain not in LEGACY:
        return spoken_questions(path, schemes, sources, domain)
    result = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line or line.startswith("#"):
            continue
        raw_ids, source_ids, *translations = [item.strip() for item in line.split("|")]
        intent = "payment_status_correction" if raw_ids.startswith("!") else None
        raw_ids = raw_ids.removeprefix("!")
        if len(translations) != 4:
            raise ValueError(f"Expected four questions in row {line}")
        keys = raw_ids.split(",") if raw_ids else []
        candidates = source_ids.split(",") if source_ids else []
        available = [source for source in candidates if source in sources]
        answerable = bool(keys and available and (set(keys) & schemes or keys == ["rights"] or keys == ["grievance"]))
        for lang, question in zip(LANGUAGES, translations):
            result.append({
                "q": question, "lang": lang, "domain": domain, "expected_scheme_ids": [k for k in keys if k in schemes],
                "expected_source_ids": available, "answerable": answerable,
                "scope": "in_scope" if keys else "out_of_scope",
                **({"intent": intent} if intent else {}),
                "answerability_note": "official evidence unavailable in this build" if keys and not answerable else None,
            })
    return result
