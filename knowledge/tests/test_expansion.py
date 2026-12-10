
from pipeline.chunk import DuplicateCheck
from pipeline.common import official
from pipeline.expansion_intake import NAME_LIST, clear_pages, redact, route_candidate, safe_link
from pipeline.fetch import Fetcher
from pipeline.scheme_cards import CardEvidence, is_portal
from pipeline.sector import STATE_CODES, metadata, routing


def test_myscheme_is_excluded_from_cache_and_link_discovery():
    for url in ("https://myscheme.gov.in/", "https://www.myscheme.gov.in/schemes/food",
                "https://api.myscheme.gov.in/robots.txt"):
        assert not official(url)
        assert not safe_link(url)
    assert official("https://static.pib.gov.in/official.pdf")


def test_expansion_privacy_filters_identifiers_and_detects_name_lists():
    record = "Phone: +91 98765 43210. IFSC: EXAM0123456. Aadhaar: 2345 6789 0123"
    for raw in ("98765", "EXAM0123456", "2345"):
        assert raw not in redact(record)
    assert NAME_LIST.search("List of Selected Candidates")
    assert not safe_link("https://official.gov.in/application?phone=1234")
    assert safe_link("https://official.gov.in/files/2026261243-operational-guidelines.pdf")


def test_indic_html_without_charset_keeps_its_native_script():
    title = "समग्र सामाजिक सुरक्षा पेंशन योजना"
    data = (f"<html><body><main><h1>{title}</h1>"
            "<p>पात्र लोग पेंशन के लिए आवेदन कर सकते हैं। आवेदन के लिए पंचायत कार्यालय से संपर्क करें।</p>"
            "</main></body></html>").encode()
    pages, excluded = clear_pages(data, {"title": title, "language": "hi", "content_pattern": title},
                                  "https://example.gov.in/pension", False)
    assert not excluded
    assert any(page["title"] == title and page["extraction_lang"] == "hi" for page in pages)


def test_routing_has_all_states_and_protects_child_schemes():
    assert len(STATE_CODES) == 37
    assert routing({"id": "src", "jurisdiction": "odisha", "district_office": "Khordha"},
                   "https://khordha.odisha.gov.in/") == {
        "state": "IN-OR", "jurisdiction": "state", "district": "Khordha"}
    assert metadata("disability", "pre_matric", {})["minor_likely"]
    assert metadata("health", "child_health", {"audience": ["child"]})["minor_likely"]


def test_directory_routes_child_scheme_to_the_registered_domain():
    link = {"title": "Rural housing scheme", "url": "https://bhopal.nic.in/scheme/rural-housing/"}
    item = route_candidate(link, {"state": "IN-MP"}, [{"id": "housing", "discovery_pattern": "housing"}])
    assert item["domain"] == "housing"
    assert item["schemes"] == ["mp_rural_housing_scheme"]


def test_empty_successful_robots_response_means_no_rules(monkeypatch):
    fetcher = Fetcher(offline=True)
    monkeypatch.setattr(fetcher, "get", lambda *args, **kwargs: (204, {}, b"", "https://example.gov.in/robots.txt"))
    fetcher.load_robots("https://example.gov.in")
    assert fetcher.robots["https://example.gov.in"] == []


def test_duplicates_record_the_canonical_chunk_id():
    check = DuplicateCheck()
    assert check.accept("Common application instructions", {"chunk_id": "first"})
    assert not check.accept("Common application instructions", {"chunk_id": "second"})
    assert check.removed == [{"chunk_id": "second", "duplicate_of": "first"}]


def test_card_evidence_requires_a_cited_page_and_verbatim_public_quote():
    quote = "Applicants must submit proof of age."
    page = {"source_id": "src_example", "page": 4, "page_id": "page_4",
            "url": "https://example.gov.in/guidelines.pdf#page=4", "ocr": False,
            "evidence": f"{quote} Contact [contact omitted] for help."}
    source = {"source_id": "src_example", "url": page["url"], "title": "Scheme guidelines",
              "publisher": "Example Department", "fetched_at": "2026-12-11", "sha256": "hash"}
    cards = CardEvidence({"src_example": source}, [page])
    assert cards.proof(["src_example", 4, quote], {"src_example"})["url_fragment"] == "#page=4"
    assert cards.proof(["src_example", 5, quote], {"src_example"}) is None
    assert cards.proof(["src_example", 4, quote], {"src_other"}) is None
    assert cards.proof(["src_example", 4, "submit proof [contact omitted]"], {"src_example"}) is None


def test_card_portals_exclude_downloads_and_press_releases():
    assert is_portal("https://example.gov.in/apply")
    assert not is_portal("https://example.gov.in/guide.pdf#page=4")
    assert not is_portal("https://www.pib.gov.in/PressReleasePage.aspx?PRID=123")
