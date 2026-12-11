import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from pipeline.quality import editorial_noise, reasons, usable
from pipeline.repair import logical_matra
from pipeline.chunk import retrieval_blocks


def row(text, lang="hi", **kwargs):
    return {"text": text, "lang": lang, "level": "L1", "trust": "official", **kwargs}


def test_rejects_misencoded_hindi_and_private_glyphs():
    assert "legacy_font" in reasons(row("सामाजजक न्याय और अजधकाररता का जनयम लिखा गया।"))
    assert "glyph_order" in reasons(row("िवभाग का सद᭭य सिमित कᳱ सूचना जारी हुई।"))
    assert logical_matra("िवभाग की िक्रया") == "विभाग की क्रिया"


def test_drops_noisy_odia_and_distinguishes_repaired_ocr_from_node_gate():
    noisy = row("ଗକ୩୦୭୫କ୫୮୩୭୭୦୭୦୮୭ ୩ ର Normal ଜଜ ଆ 0। [ 2 _ i", "or")
    assert not usable(noisy)
    clean = row("ଆପଣ ଆବେଦନ କରି ନିଜର ପେନସନ ସ୍ଥିତି ଦେଖିପାରିବେ।", "or", ocr=True)
    assert not usable(clean)
    clean["extraction_method"] = "ocr_300_psm6"
    assert usable(clean)
    assert not usable(clean, allow_repaired_ocr=False)


def test_minimum_words_applies_to_procedural_chunks():
    sample = row("Check the application status.", "en")
    assert usable(sample)
    sample["level"] = "L2"
    assert reasons(sample) == ("too_short",)


def test_retrieval_omits_unverified_ocr_figures_without_rewriting_source():
    text = "आवेदक अपना आवेदन दे सकते हैं। राशि 400 प्रतिशत है। अपने कार्यालय से संपर्क करें।"
    page = {"extraction_method": "ocr_300_psm6", "blocks": [{"kind": "paragraph", "text": text}]}
    assert [b["text"] for b in retrieval_blocks(page)] == [
        "आवेदक अपना आवेदन दे सकते हैं।", "अपने कार्यालय से संपर्क करें।",
    ]
    assert page["blocks"][0]["text"] == text
    assert list(retrieval_blocks({**page, "extraction_method": "pdf_text"})) == page["blocks"]


def test_expanded_corpus_drops_administrative_blocks_before_indexing():
    fixtures = json.loads(Path(__file__).with_name("administrative_blocks.json").read_text(encoding="utf-8"))
    for sample in fixtures:
        assert editorial_noise(sample["text"]) == sample["kind"]
        assert usable(row(sample["text"], "en"), allow_repaired_ocr=False) == sample["app_usable"]
    assert editorial_noise("Students may apply for a travel grant before their course starts.") is None
