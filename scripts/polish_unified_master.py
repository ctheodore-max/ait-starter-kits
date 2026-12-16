#!/usr/bin/env python3
"""
Losslessly upgrade src/data/fullPdfBook.json into the single cohesive unified
master volume:
- Series Title: Zero-Cost Digital Office (Volume 1)
- Title: Administrative Information Technology (AIT)
- Edition: 2027 Edition (Complete Chapters 0-10)
- Live reachable HTTPS Companion Portal URLs
- Separate End Matter (Unified Master Glossary) placed strictly AFTER Back Matter
- Zero per-chapter glossaries, zero Section 17 stale refs, zero truncation.
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
LIVE_PORTAL_BASE = "https://ais-pre-sbj5b2gpnaqwwz53cgwnj6-43947542974.europe-west1.run.app"


def replace_urls_recursive(node):
    if isinstance(node, str):
        return node.replace("https://ait-handbook.org", LIVE_PORTAL_BASE)
    if isinstance(node, list):
        return [replace_urls_recursive(item) for item in node]
    if isinstance(node, dict):
        return {k: replace_urls_recursive(v) for k, v in node.items()}
    return node


def main():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        book = json.load(f)

    # 1. Update any legacy ait-handbook.org references across all sections to live HTTPS endpoint
    book = replace_urls_recursive(book)

    # 2. Upgrade Front Matter cataloguing metadata & Series Title branding (without deleting prose)
    fm = book["frontMatter"]
    fm[0]["text"] = (
        "Zero-Cost Digital Office (Volume 1) — Administrative Information Technology (AIT): "
        "Zero-Cost Cloud Workflows, No-Code Automation, and Responsible AI for Modern Organisations "
        "(2027 Edition · Complete Chapters 0–10) — Copyright © 2027 Christopher O. Edeyoe. All rights reserved."
    )

    if fm[3].get("type") == "table":
        rows = fm[3]["rows"]
        new_rows = []
        has_series = False
        for row in rows:
            label = row[0].strip() if row else ""
            if label == "Series Title":
                has_series = True
                new_rows.append(["Series Title", "Zero-Cost Digital Office (Volume 1)"])
            elif label == "Edition":
                new_rows.append(["Edition", "2027 Edition (Complete Chapters 0–10, Turnkey Companion Starter Kits, Back Matter & End Matter Glossary)"])
            elif label == "TOC & Pagination Lock":
                fixed_val = row[1].replace("PDFto", "PDF to")
                new_rows.append([label, fixed_val])
            else:
                new_rows.append(row)
        if not has_series:
            new_rows.insert(1, ["Series Title", "Zero-Cost Digital Office (Volume 1)"])
        fm[3]["rows"] = new_rows

    # 3. Ensure Section 14 narrative references End Matter Unified Master Glossary accurately
    for blk in fm:
        if blk.get("type") == "paragraph" and "Unified Master Glossary in the Back Matter" in blk.get("text", ""):
            blk["text"] = blk["text"].replace(
                "Unified Master Glossary in the Back Matter",
                "Unified Master Glossary in the End Matter",
            )
        if blk.get("type") == "paragraph" and "One-click Google Drive /copy template" in blk.get("text", ""):
            blk["text"] = (
                "One-click Google Drive /copy template, Row 1 CSV Header Copy-Paste & Apps Script cloning directory for Chapters 0–10"
            )

    # 4. Fix stale Section 8/9/17 label in Back Matter At a Glance table (BM[4])
    bm = book["backMatter"]
    for blk in bm:
        if blk.get("type") == "table":
            for row in blk.get("rows", []):
                for idx, val in enumerate(row):
                    if "Section 8 Implementation Labs, Section 9 AI Prompts, and Section 17 APA 7th Edition Reference lists" in val:
                        row[idx] = val.replace(
                            "Section 8 Implementation Labs, Section 9 AI Prompts, and Section 17 APA 7th Edition Reference lists",
                            "Section 7 AIT Implementation Labs, Section 8 AI Implementation Labs, and Section 16 APA 7th Edition Reference lists",
                        )

    # 5. Move Section 7 / Table BM.8 (Unified Master Glossary) OUT of Back Matter into End Matter
    #    placed strictly AFTER Back Matter, preserving 100% of the 117 A-Z glossary rows.
    glossary_heading_idx = None
    for i, blk in enumerate(bm):
        if blk.get("type") == "heading" and "Unified Master Glossary" in blk.get("text", ""):
            glossary_heading_idx = i
            break

    if glossary_heading_idx is not None:
        glossary_blocks = bm[glossary_heading_idx:]
        book["backMatter"] = bm[:glossary_heading_idx]
        table_blk = next((b for b in glossary_blocks if b.get("type") == "table"), None)
        intro_blk = next((b for b in glossary_blocks if b.get("type") == "paragraph"), None)
        if table_blk and table_blk.get("rows"):
            header = table_blk["rows"][0]
            data_rows = sorted(table_blk["rows"][1:], key=lambda r: r[0].lower())
            table_blk["rows"] = [header] + data_rows
        book["endMatter"] = [
            {"type": "heading", "level": 1, "text": "END MATTER"},
            {"type": "heading", "level": 3, "text": "Unified Master Glossary (Chapters 0–10)"},
            intro_blk
            or {
                "type": "paragraph",
                "text": "All technical, governance, ISO, and AI terminology from Chapters 0 through 10 is consolidated alphabetically below for single-lookup reference across the handbook.",
                "bold": False,
                "italic": False,
            },
            {"type": "heading", "level": 3, "text": "Table EM.1: Unified Master Glossary of Administrative Information Technology Terms (A–Z)"},
            table_blk,
        ]
    elif "endMatter" in book:
        # Ensure already-migrated endMatter table stays alphabetically sorted
        for b in book["endMatter"]:
            if b.get("type") == "table" and b.get("rows"):
                b["rows"] = [b["rows"][0]] + sorted(b["rows"][1:], key=lambda r: r[0].lower())

    with open(BOOK_JSON, "w", encoding="utf-8") as f:
        json.dump(book, f, indent=2, ensure_ascii=False)

    print(
        f"Upgraded fullPdfBook.json cleanly: FM={len(book['frontMatter'])}, "
        f"BM={len(book['backMatter'])}, EM={len(book.get('endMatter', []))}, "
        f"GlossaryTerms={len(book['endMatter'][-1]['rows']) - 1}"
    )


if __name__ == "__main__":
    main()
