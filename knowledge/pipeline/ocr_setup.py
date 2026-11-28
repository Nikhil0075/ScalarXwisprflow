from pathlib import Path
import os

import requests
from .common import RAW, sha

TESSDATA_REPO = "https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/main/"
HASHES = {
    "eng.traineddata": "7d4322bd2a7749724879683fc3912cb542f19906c83bcc1a52132556427170b2",
    "hin.traineddata": "4c73ffc59d497c186b19d1e90f5d721d678ea6b2e277b719bee4e2af12271825",
    "ori.traineddata": "36f3135e61d501a3acfad41f5fe60b8e791274fff4c5375c969fdcca980cdbac",
    "script/Oriya.traineddata": "39fc17f9e30eee261ac08b2d9d3c82bf28e69cff7c38d0a3aea19f1023410ade",
}


def setup():
    if os.environ.get("TESSDATA_PREFIX"):
        return
    root = RAW / "tooling" / "tessdata"
    root.mkdir(parents=True, exist_ok=True)
    for name, expected in {**HASHES, "LICENSE": None}.items():
        file = root / name
        if file.is_file() and (not expected or sha(file.read_bytes()) == expected):
            continue
        with requests.get(TESSDATA_REPO + name, timeout=(10, 25)) as response:
            response.raise_for_status()
            if expected and sha(response.content) != expected:
                raise ValueError(f"Upstream model changed. Check the model before updating its pin ({name}).")
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(response.content)
