from .common import INPUT

LANGUAGES = ("en", "hi", "hinglish", "or")


def questions(schemes, sources, domain="disability"):
    result = []
    for line in (INPUT / ("agriculture_questions.psv" if domain == "agriculture" else "questions.psv")).read_text(encoding="utf-8").splitlines():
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
