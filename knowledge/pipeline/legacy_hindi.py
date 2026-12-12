"""Decode recognized Kruti Dev 010 fonts found in approved Hindi PDFs."""

import re

KRUTI_FONT = re.compile(r"^(?:KrutiDev|DevLys)", re.I)
KRUTI_010_FONTS = {"KrutiDev010", "KrutiDev010Thin", "KrutiDev010Condensed", "KrutiDev010BoldItalic", "DevLys010"}  # DevLys 010 shares the Kruti Dev 010 layout
# PDF character maps can emit typographer's quotes for the same legacy glyphs.
LEGACY_QUOTES = str.maketrans({"‘": "'", "’": "'", "“": '"', "”": '"'})


def decoded_blocks(page):
    """Preserve visible text, omitting blocks with unsupported legacy fonts."""
    import pymupdf
    from krutidev_unicode import to_unicode

    blocks = []
    decoded = False
    for block in page.get_text("dict", sort=True, flags=pymupdf.TEXTFLAGS_TEXT)["blocks"]:
        lines = block.get("lines", [])
        fonts = {span["font"]: span["font"].replace(" ", "") for line in lines for span in line["spans"]}
        if any(KRUTI_FONT.match(font) and font not in KRUTI_010_FONTS for font in fonts.values()):
            continue
        decoded |= bool(KRUTI_010_FONTS.intersection(fonts.values()))
        text = "\n".join("".join(
            to_unicode(span["text"].translate(LEGACY_QUOTES)) if fonts[span["font"]] in KRUTI_010_FONTS else span["text"]
            for span in line["spans"]
        ) for line in lines)
        if text.strip():
            blocks.append((*block["bbox"], text))
    return blocks, decoded
