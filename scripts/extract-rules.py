"""Extract the client-supplied Arabic regulation without rewriting its wording."""

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "assets" / "rules-ar-2025.json"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python scripts/extract-rules.py <client-supplied.docx>")
    source = Path(sys.argv[1]).resolve()
    with ZipFile(source) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    body = root.find(f"{W}body")
    chapters = []
    preamble = []
    chapter = None
    article = None
    for paragraph in body.iter(f"{W}p"):
        text = "".join(node.text or "" for node in paragraph.iter(f"{W}t")).strip()
        if not text:
            continue
        if re.match(r"^الفصل\s+", text):
            chapter = {"id": f"chapter-{len(chapters) + 1}", "title": text, "articles": [], "paragraphs": []}
            chapters.append(chapter)
            article = None
        elif re.match(r"^المادة\s*:?[\s\u00a0]*\d+", text):
            if chapter is None:
                raise ValueError("Article found before first chapter")
            article = {"id": f"article-{sum(len(c['articles']) for c in chapters) + 1}", "number": re.match(r"^المادة\s*:?[\s\u00a0]*(\d+)", text).group(1), "paragraphs": [text]}
            chapter["articles"].append(article)
        elif article is not None:
            article["paragraphs"].append(text)
        elif chapter is not None:
            chapter["paragraphs"].append(text)
        else:
            preamble.append(text)
    if len(chapters) != 16:
        raise ValueError(f"Expected 16 chapter headings as printed, got {len(chapters)}")
    payload = {"source": "Client-supplied Arabic Club regulation, 2025", "preamble": preamble, "chapters": chapters}
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Extracted {len(chapters)} chapters and {sum(len(c['articles']) for c in chapters)} article entries to {OUTPUT}")


if __name__ == "__main__":
    sys.exit(main())
