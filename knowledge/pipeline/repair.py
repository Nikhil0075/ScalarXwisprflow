"""Try source-derived text alternatives for damaged Indic PDF pages."""

import io
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from contextlib import ExitStack

from PIL import Image, ImageOps
import pymupdf

from .clean import AADHAAR, clean_text, language
from .common import BUILD, RAW, json_file, read_json, sha
from .quality import measure_page

# Local Windows builds can install the optional repair wheels under .build.
LOCAL_DEPS = BUILD / "deps"
if LOCAL_DEPS.is_dir() and str(LOCAL_DEPS) not in sys.path:
    sys.path.append(str(LOCAL_DEPS))
    sibling_numpy = LOCAL_DEPS / "numpy.libs"
    if os.name == "nt" and sibling_numpy.is_dir():
        NUMPY_LIBS = os.add_dll_directory(str(sibling_numpy))

VISUAL_SHORT_I = re.compile(r"(?<![\u0900-\u097f])\u093f([\u0915-\u0939](?:\u094d[\u0915-\u0939])*)")


def logical_matra(text):
    return VISUAL_SHORT_I.sub(r"\1\u093f".replace(r"\u093f", "\u093f"), text)


def paragraph_blocks(text):
    parts = [match.strip() for match in re.split(r"\n\s*\n", text) if match.strip()]
    return [{"kind": "paragraph", "text": part} for part in parts]


def source_text(record):
    return clean_text("\n".join(b["text"] for b in record["blocks"] if b["kind"] != "margin"))


def candidate_ok(text, target, method, ocr=False):
    cleaned = clean_text(text)
    if AADHAAR.search(cleaned):
        return False
    if language(cleaned, target) != target:
        return False
    return measure_page(cleaned, target, ocr=ocr, method=method)[0] == 0


def pdf_poppler(path, page):
    binary = shutil.which("pdftotext")
    if binary:
        for flag in ("-layout", "-raw"):
            result = subprocess.run(
                [binary, "-f", str(page), "-l", str(page), "-enc", "UTF-8", flag, str(path), "-"],
                capture_output=True, check=False, timeout=25, creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
            )
            if result.returncode == 0:
                yield "pdftotext_" + flag[1:], result.stdout.decode("utf8", errors="replace")


def pdf_miner(body, page):
    try:
        from pdfminer.high_level import extract_text
        from pdfminer.layout import LAParams
    except ImportError:
        return ""
    return extract_text(io.BytesIO(body), page_numbers=[page - 1],
                        laparams=LAParams(char_margin=1.3, line_margin=0.3, word_margin=0.09))


def binarize(pix):
    image = Image.frombytes("L", (pix.width, pix.height), pix.samples)
    try:
        import cv2
        import numpy as np
    except ImportError:
        return ImageOps.autocontrast(image).point(lambda x: 255 if x > 175 else 0)
    cv2.setNumThreads(1)
    gray = np.asarray(image)
    _, ink = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV | cv2.THRESH_OTSU)
    # Estimate a small scan rotation from long text baselines. Avoid rotating
    # on borders, illustrations and sparse forms.
    segments = cv2.HoughLinesP(ink[::3, ::3], 1, np.pi / 1800, 50, minLineLength=60, maxLineGap=14)
    if segments is not None:
        angles = [
            np.degrees(np.arctan2(y2 - y1, x2 - x1)) for x1, y1, x2, y2 in segments.reshape(-1, 4)
            if x2 > x1 and abs(y2 - y1) <= (x2 - x1) / 10
        ]
        if len(angles) >= 7:
            angle = float(np.median(angles))
            if 0.20 <= abs(angle) <= 5:
                matrix = cv2.getRotationMatrix2D((pix.width / 2, pix.height / 2), angle, 1)
                ink = cv2.warpAffine(ink, matrix, (pix.width, pix.height), flags=cv2.INTER_NEAREST)
    return Image.fromarray(cv2.bitwise_not(ink))


def make_ocr(stack, tessdata, scripts):
    try:
        from tesserocr import PSM, PyTessBaseAPI
    except ImportError:
        return {}
    result = {}
    for lang, models in scripts.items():
        try:
            result[lang] = stack.enter_context(PyTessBaseAPI(path=tessdata, lang=models, psm=PSM.SINGLE_BLOCK))
            result[lang].SetVariable("user_defined_dpi", "300")
        except RuntimeError:
            continue
    return result


def corrected_text(page, target, record, body, ocr, tessdata, scripts, temp):
    # The original source PDF remains the citation for every successful attempt.
    for method, flags in (
        ("mupdf_ligatures", pymupdf.TEXTFLAGS_TEXT | pymupdf.TEXT_PRESERVE_LIGATURES),
        ("mupdf_without_ligatures", pymupdf.TEXTFLAGS_TEXT & ~pymupdf.TEXT_PRESERVE_LIGATURES),
    ):
        raw = page.get_text(sort=method == "mupdf_ligatures", flags=flags)
        candidate = logical_matra(raw) if target == "hi" else raw
        if candidate_ok(candidate, target, method):
            return method, candidate, False
    if temp is not None and shutil.which("pdftotext"):
        if not temp.exists():
            temp.write_bytes(body)
        for method, text in pdf_poppler(temp, record["page"]):
            if candidate_ok(text, target, method):
                return method, text, False
    # Kruti Dev, DevLys and Chanakya can use conflicting character maps. When
    # the embedded font lacks a trusted mapping, the rendered page is the evidence.
    rich_font = any(re.search(r"kruti|devlys|chanakya|walkman", str(f), re.I) for f in page.get_fonts())
    if not rich_font:
        try:
            text = pdf_miner(body, record["page"])
        except (ValueError, TypeError, OSError, RuntimeError):
            text = ""
        if candidate_ok(text, target, "pdfminer"):
            return "pdfminer", text, False
    worker = ocr.get(target)
    if worker is not None:
        if page.rect.get_area() * (300 / 72) ** 2 > 30_000_000:
            return None
        pix = page.get_pixmap(dpi=300, colorspace=pymupdf.csGRAY, alpha=False)
        worker.SetImage(binarize(pix))
        text = worker.GetUTF8Text()
        if worker.MeanTextConf() >= 65 and candidate_ok(text, target, "ocr_300_psm6", True):
            return "ocr_300_psm6", text, True
        return None
    try:
        repaired = page.get_textpage_ocr(language=scripts[target], dpi=300, full=True, tessdata=tessdata)
        text = page.get_text(textpage=repaired)
    except (ValueError, RuntimeError):
        return None
    if candidate_ok(text, target, "ocr_300_mupdf", True):
        return "ocr_300_mupdf", text, True
    return None


def repair_pages(seed, meta, body, pages, fmt, *, cache=True, allow_repair=True):
    tessdata = os.environ.get("TESSDATA_PREFIX", str(RAW / "tooling" / "tessdata"))
    scripts = {"hi": "hin+eng", "or": "ori+eng"}
    if (Path(tessdata) / "script" / "Oriya.traineddata").is_file():
        scripts["or"] = "ori+script/Oriya+eng"
    candidates = []
    for record in pages:
        base = source_text(record)
        lang = language(base, seed["language"])
        if seed.get("hindi_through_page") and len(base.split()) < 12:
            lang = "hi" if record["page"] <= seed["hindi_through_page"] else "en"
        if seed["language"] in {"hi", "or"} and (record["ocr"] or len(base.split()) < 12):
            lang = seed["language"]
        original_method = "pdf_text" if fmt.startswith("pdf") else "official_html"
        record.setdefault("extraction_method", original_method)
        score, failed = measure_page(base, lang, record["ocr"], record["extraction_method"])
        record.update(garble_before=score, garble_score=score, extraction_lang=lang)
        if allow_repair and fmt.startswith("pdf") and lang in {"hi", "or"} and failed != ("too_short",) and score:
            candidates.append((record, lang))
        elif score:
            record["unusable_reason"] = ", ".join(failed)
    if not candidates or not fmt.startswith("pdf"):
        return pages

    cache_folder = RAW / "tooling" / "indic_repair" / meta["sha256"]
    pending = []
    for record, lang in candidates:
        model_tag = "-oriya" if "script/Oriya" in scripts[lang] else ""
        key = cache_folder / f"{record['page']}-{lang}{model_tag}-r1.json"
        cached = (read_json(key) or read_json(BUILD / "indic_repair" / meta["sha256"] / key.name)) if cache else None
        if cached:
            record.update(cached)
        else:
            pending.append((record, lang, key))
    if not pending:
        return pages

    with ExitStack() as stack:
        doc = stack.enter_context(pymupdf.open(stream=body, filetype="pdf"))
        temp = Path(stack.enter_context(tempfile.TemporaryDirectory(dir=BUILD))) / "original.pdf" if cache else None
        workers = make_ocr(stack, tessdata, scripts)
        for record, lang, key in pending:
            try:
                winner = corrected_text(doc[record["page"] - 1], lang, record, body, workers, tessdata, scripts, temp)
            except (OSError, ValueError, RuntimeError, subprocess.TimeoutExpired):
                winner = None
            if winner:
                method, text, ocr = winner
                metadata = {
                    "blocks": paragraph_blocks(text), "ocr": ocr, "extraction_method": method,
                    "garble_score": 0, "unusable_reason": None,
                }
            else:
                metadata = {"unusable_reason": "No source extraction passed the Indic quality gate"}
            if cache:
                json_file(key, metadata)
            record.update(metadata)
    return pages
