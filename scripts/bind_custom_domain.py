#!/usr/bin/env python3
"""
Bind the permanent production custom domain (https://ait.com.ng) across
src/data/fullPdfBook.json and generated_books/*.md, and strip all remaining
[PRE-PRESS ACTION: Regenerate 11 QR bitmaps for final URLs] notices.
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
GEN_BOOKS = ROOT / "generated_books"

OLD_URL = "https://[YOUR-CUSTOM-DOMAIN.ORG]"
NEW_URL = "https://ait.com.ng"
PREPRESS_TAG = "[PRE-PRESS ACTION: Regenerate 11 QR bitmaps for final URLs]"


def clean_text(value: str) -> str:
    if not isinstance(value, str):
        return value

    # Clean Front Matter Section 3 notice
    value = value.replace(
        f"Pre-Press Notice: {PREPRESS_TAG} once your permanent domain is bound in production.",
        f"Live Portal Hosting: Hosted 100% statically on GitHub Pages at {NEW_URL} with zero login or backend sessions required.",
    )

    # Clean Back Matter Table BM.5 row 5 wording
    value = value.replace(
        f"Before locking physical print plates, configure an institution-owned permanent custom domain in Author Studio's QR Base URL field routing permanent chapter-locked URLs ({OLD_URL}/kit/ch00 through {OLD_URL}/kit/ch10) to the live portal host, ensuring printed QR codes never expire. {PREPRESS_TAG}.",
        f"Physical print plates and digital QR cards permanently route chapter-locked URLs ({NEW_URL}/kit/ch00 through {NEW_URL}/kit/ch10) to the static GitHub Pages companion portal, ensuring printed QR codes never expire.",
    )

    # Clean ASCII diagram line alignment in Back Matter
    value = value.replace(
        f"  | {OLD_URL}/kit/chXX |  - [Script].gs (+ Ch.4 Sidebar.html)  |",
        f"  | {NEW_URL}/kit/chXX        |  - [Script].gs (+ Ch.4 Sidebar.html)  |",
    )

    # Clean batch markdown callout suffix: "(Zero Password · Unlocks ONLY Chapter N · [PRE-PRESS ACTION: ...])"
    value = value.replace(f" · {PREPRESS_TAG})", ")")

    # Replace remaining URL / domain placeholders and strip any stray bracketed notice
    value = value.replace(OLD_URL, NEW_URL)
    value = value.replace("[YOUR-CUSTOM-DOMAIN.ORG]", "ait.com.ng")
    value = value.replace("your-custom-domain.org", "ait.com.ng")
    value = value.replace(f" {PREPRESS_TAG}.", "")
    value = value.replace(f" {PREPRESS_TAG}", "")
    value = value.replace(PREPRESS_TAG, "")
    return value


def walk_and_clean(node):
    if isinstance(node, dict):
        return {k: walk_and_clean(v) for k, v in node.items()}
    if isinstance(node, list):
        cleaned_list = []
        for item in node:
            if isinstance(item, str) and item.strip() == PREPRESS_TAG:
                continue
            cleaned_list.append(walk_and_clean(item))
        return cleaned_list
    if isinstance(node, str):
        return clean_text(node)
    return node


def main():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    cleaned = walk_and_clean(data)
    raw_out = json.dumps(cleaned, ensure_ascii=False, indent=2) + "\n"
    assert "[YOUR-CUSTOM-DOMAIN.ORG]" not in raw_out
    assert "your-custom-domain.org" not in raw_out
    assert "[PRE-PRESS ACTION" not in raw_out
    BOOK_JSON.write_text(raw_out, encoding="utf-8")
    print(f"Updated {BOOK_JSON} -> bound {NEW_URL} & stripped all pre-press brackets.")

    for md_path in sorted(GEN_BOOKS.glob("*.md")):
        md_text = md_path.read_text(encoding="utf-8")
        lines = md_text.splitlines()
        out_lines = []
        for ln in lines:
            if ln.strip() == PREPRESS_TAG:
                continue
            out_lines.append(clean_text(ln))
        new_md = "\n".join(out_lines) + "\n"
        assert "[YOUR-CUSTOM-DOMAIN.ORG]" not in new_md
        assert "your-custom-domain.org" not in new_md
        assert "[PRE-PRESS ACTION" not in new_md
        md_path.write_text(new_md, encoding="utf-8")
        print(f"Synced {md_path.name} -> {NEW_URL}")


if __name__ == "__main__":
    main()
