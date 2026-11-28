import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from pipeline.catalog import find_quote
from pipeline.chunk import DuplicateCheck, split_long
from pipeline.clean import AADHAAR, clean_text, language
from pipeline.fetch import permitted, robots_rules
from pipeline.glossary import NUMBERS_OR
from pipeline.common import official


def test_clean_preserves_devanagari_and_odia_graphemes():
    assert clean_text("क िताब\nସ୍ କୁଲ") == "किताब ସ୍କୁଲ"
    assert clean_text("ଦ ିବ୍ୟାଙ୍ଗ") == "ଦିବ୍ୟାଙ୍ଗ"
    assert clean_text("प्रमाणप त् र") == "प्रमाणप त्र"
    assert language("ଦିବ୍ୟାଙ୍ଗଙ୍କ ପାଇଁ ସୁବିଧା") == "or"
    assert language("आपका दिव्यांगता प्रमाणपत्र") == "hi"


def test_long_paragraph_chunks_fit_and_have_limited_overlap():
    text = " ".join(f"token{i}" for i in range(830))
    chunks = split_long(text)
    assert len(chunks) == 3
    assert all(150 <= len(chunk.split()) <= 450 for chunk in chunks)
    for first, second in zip(chunks, chunks[1:]):
        assert first.split()[-42:] == second.split()[:42]


def test_near_duplicate_rejection():
    original = " ".join(f"entry{i}" for i in range(150))
    filter_ = DuplicateCheck()
    assert filter_.accept(original)
    assert not filter_.accept(original.replace("entry0", "record0"))
    assert not filter_.accept(original.upper())


def test_source_ids_urls_and_robot_overrides():
    assert official("https://depwd.gov.in/en/adip/")
    assert not official("https://depwd.gov.in.example/test")
    assert not official("https://depwd.gov.in@evil.com/test")
    rules = robots_rules("User-agent: *\nDisallow: /private/*\nAllow: /private/read$\n")
    assert not permitted(rules, "https://depwd.gov.in/private/a")
    assert permitted(rules, "https://depwd.gov.in/private/read")
    assert not permitted(rules, "https://depwd.gov.in/private/read?different=1")


def test_fact_quote_requires_original_and_non_ocr_page():
    source = {"source_id": "src_test", "url": "https://depwd.gov.in/p.pdf", "sha256": "x", "fetched_at": "date"}
    page = {"page_id": "p2", "url": source["url"] + "#page=2", "evidence": "up to 40 per cent", "ocr": False}
    pinned = find_quote(["src_test"], "40 per cent", {"src_test": [page]}, {"src_test": source})
    assert pinned["quote"] == "40 per cent"
    assert pinned["page_id"] == "p2"
    assert find_quote(["src_test"], "41 per cent", {"src_test": [page]}, {"src_test": source}) is None
    page["ocr"] = True
    assert find_quote(["src_test"], "40 per cent", {"src_test": [page]}, {"src_test": source}) is None


def test_no_complete_aadhaar_identifier_and_odia_number_inventory():
    assert AADHAAR.search("Aadhaar: 2345 6789 0123")
    assert not AADHAAR.search("Notification date 19.11.2026")
    assert len(NUMBERS_OR) == 101
    assert NUMBERS_OR[100] == "ଶହ"


def test_multilingual_glossary_matches_compound_source_terms():
    from pipeline.glossary import cards

    source = {
        "source_id": "src_test", "categories": ["certificate"], "title": "UDID",
        "url": "https://depwd.gov.in/example", "fetched_at": "2026-11-28", "sha256": "x",
    }
    page = {"page_id": "p1", "source_id": "src_test", "url": source["url"], "evidence": "Check the application status."}
    result = {term["term_id"]: term for term in cards({"src_test": source}, [page], [])}
    assert result["t_application_status"]["hi"]["canonical"]
    assert result["t_application_status"]["or"]["canonical"]
    assert result["t_application_status"]["source_id"] == "src_test"
