
from pipeline.chunk import DuplicateCheck
from pipeline.common import official
from pipeline.expansion_intake import NAME_LIST, clear_pages, redact, route_candidate, safe_link
from pipeline.fetch import Fetcher
from pipeline.public_contacts import extract_public_quotes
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


def test_only_source_approved_public_number_is_retained_as_separate_evidence():
    quote = "National Toll Free:- 1800 11 0001"
    text = f"{quote} / 1800 222 2222. Applicant phone: 9876543210."
    assert extract_public_quotes(text, ["1800110001", "9876543210"]) == [quote]
    assert extract_public_quotes("Mobile 1800 11 0001", ["1800110001"]) == []
    page = {"source_id": "src_example", "page": 1, "page_id": "p1",
            "url": "https://example.gov.in/help", "ocr": False,
            "evidence": "National Toll Free:- [contact omitted]",
            "public_contact_evidence": [quote]}
    source = {"source_id": "src_example", "sha256": "digest", "fetched_at": "2026-12-11"}
    cards = CardEvidence({"src_example": source}, [page])
    assert cards.proof(["src_example", 1, quote], {"src_example"}, field="helpline")["quote"] == quote
    assert cards.proof(["src_example", 1, quote], {"src_example"}, field="eligibility") is None


def test_section_selection_requires_both_heading_boundaries():
    from pipeline.expansion_intake import select_sections

    blocks = [
        {"kind": "paragraph", "text": "Unrelated text"},
        {"kind": "heading", "text": "Eligibility and applications"},
        {"kind": "paragraph", "text": "Apply at the public desk"},
        {"kind": "heading", "text": "Case studies"},
        {"kind": "paragraph", "text": "Unrelated private example"},
    ]
    page = {"page": 4, "blocks": blocks, "links": [{"url": "unrelated"}], "media": [{"kind": "image"}]}
    [excerpt] = select_sections([page], {"4": [["Eligibility", "Case studies"]]})
    assert excerpt["blocks"] == blocks[1:3]
    assert excerpt["links"] == excerpt["media"] == []
    assert select_sections([page], {"4": [["Eligibility", "Missing heading"]]}) == []
    assert page["blocks"] == blocks


def test_article_layout_indexes_text_once_and_keeps_data_rows():
    from pipeline.chunk import page_fragments

    first = "Eligible households can apply at the service desk and obtain assistance during published office hours."
    second = "Applicants should retain their registration acknowledgment for any subsequent change or complaint."
    data_row = "Households with a ration card | Any participating fair price shop"
    page = {
        "title": "Public scheme guidance",
        "blocks": [
            {"kind": "paragraph", "text": first},
            {"kind": "paragraph", "text": second},
            {"kind": "row", "text": " ".join([first, second] * 6)},
            {"kind": "row", "text": data_row},
        ],
    }
    seed = {"domain": "food_security", "language": "en", "doc_type": "portal_page", "article_layout": True}
    text = " ".join(row[1] for row in page_fragments(page, seed))
    assert text.count(first) == text.count(second) == 1
    assert "Any participating fair price shop" in text


def test_reviewed_kruti_font_decodes_hindi_instead_of_latin():
    import pytest

    from pipeline import repair
    from pipeline.legacy_hindi import decoded_blocks

    pytest.importorskip("krutidev_unicode")

    class Page:
        def get_text(self, *args, **kwargs):
            bbox = (0, 0, 10, 20)
            return {"blocks": [
                {"bbox": bbox, "lines": [{"spans": [
                    {"font": "KrutiDev010Condensed", "text": "ns’k Hkj ds fiNys dqN o”kks± esa"},
                ]}]},
                {"bbox": bbox, "lines": [{"spans": [
                    {"font": "KrutiDev240", "text": "unsupported"},
                ]}]},
            ]}

    blocks, converter_used = decoded_blocks(Page())
    assert converter_used
    assert [block[-1] for block in blocks] == ["देश भर के पिछले कुछ वर्षों में"]

def test_same_official_welfare_file_selects_same_source_and_search_hash():
    from pipeline.chunk import DuplicateCheck, build_chunks
    from run_all import canonical_order

    body = (
        "Applicants must submit proof of age with their signed application to the nearest authorised district "
        "office. Staff can verify the application and issue a receipt so households can track their request."
    )
    page = {"page": 1, "page_id": "page_1", "title": "Official application guide", "url": "https://example.gov.in/guide",
            "blocks": [{"kind": "paragraph", "text": body}], "ocr": False, "extraction_lang": "en",
            "extraction_method": "official_html", "garble_score": 0}

    def entry(identifier):
        seed = {"id": identifier, "domain": "social_welfare", "priority": "P1", "state": "IN",
                "jurisdiction": "central", "doc_type": "portal_page", "language": "en",
                "categories": ["general"], "schemes": ["example_scheme"]}
        meta = {"url": page["url"], "sha256": "original_hash"}
        return seed, meta, b"", False, None

    def extract(entries):
        seed, meta, *_ = canonical_order(entries)[0]
        source = {**seed, **meta, "source_id": seed["id"], "title": "Scheme guide", "trust": "official",
                  "effective_date": None, "policy_state": "dated_source", "fetched_at": "2026-12-11"}
        return [(row["chunk_id"], row["sha256"]) for row in build_chunks(
            seed, source, [page], [], DuplicateCheck()
        )]

    inputs = [entry("src_mirror_z"), entry("src_mirror_a")]
    first = extract(inputs)
    assert first
    assert first == extract(list(reversed(inputs)))
