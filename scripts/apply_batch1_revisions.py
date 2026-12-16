#!/usr/bin/env python3
"""
Apply Batch 1 Editorial, Narrative, Currency, Compliance & Typographical Revisions
across Front Matter, Chapter 0, Chapter 1, Chapter 2 (plus global fused-word hygiene),
relocate Instructor Curriculum Pacing Map, Composite Case Studies Note & Academic Research
Standards cleanly into Back Matter Instructor Appendix (flagged for Batch 4),
and export:
  - src/data/fullPdfBook.json
  - generated_books/Batch_1_Front_Matter_Ch0_to_Ch2.md (100% unabridged Batch 1 verbatim)
  - generated_books/AIT_Complete_Handbook_2027_Edition_PrePress.md
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
PREPRESS_MD = ROOT / "generated_books" / "AIT_Complete_Handbook_2027_Edition_PrePress.md"
BATCH1_MD = ROOT / "generated_books" / "Batch_1_Front_Matter_Ch0_to_Ch2.md"

MAIN_TITLE = "The Zero-Cost Digital Office"
SUBTITLE = (
    "Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI "
    "Using Free Cloud Tools"
)
SERIES_SUBTITLE = "Administrative Information Technology (AIT)"
CUSTOM_DOMAIN = "https://[YOUR-CUSTOM-DOMAIN.ORG]"
PREPRESS_QR_ACTION = "[PRE-PRESS ACTION: Regenerate 11 QR bitmaps for final URLs]"

FAST_TRACK_CALLOUT = {
    "type": "callout",
    "lines": [
        "EXECUTIVE FAST-TRACK — Non-Technical Leaders & Operations Leads",
        "Skip to Section 8 for AI Governance, Risk Controls & Prompts, "
        "or hand Section 7 directly to your Operations/ICT Lead to build in 30 minutes.",
    ],
}


def global_typo_sweep(obj, in_code=False):
    if isinstance(obj, dict):
        is_c = in_code or (obj.get("type") == "code")
        return {k: global_typo_sweep(v, in_code=is_c) for k, v in obj.items()}
    if isinstance(obj, list):
        return [global_typo_sweep(x, in_code=in_code) for x in obj]
    if isinstance(obj, str):
        s = obj
        replacements = {
            "Monitoringand Evaluation": "Monitoring and Evaluation",
            "Bank Bank Account Identifier": "Bank Account Identifier",
            "Docum ent Title": "Document Title",
            "no-codeadd-ons": "no-code add-ons",
            "briefingsand scripts": "briefings and scripts",
            "HITLgates": "HITL gates",
            "sign-offpower": "sign-off power",
            "hourslost": "hours lost",
            "XLOOKUPagainst": "XLOOKUP against",
            "chaoticemail": "chaotic email",
            "onsmartphones": "on smartphones",
            "Docstemplates": "Docs templates",
            "onlyafter": "only after",
            "localdesktop": "local desktop",
            "stall60": "stall 60",
        }
        for bad, good in replacements.items():
            if bad in s:
                s = s.replace(bad, good)
        if not in_code:
            s = re.sub(r"</?(?:td|tr|table|th|tbody|thead)\b[^>]*>", "", s, flags=re.IGNORECASE)
            s = re.sub(r'\bcolspan\s*=\s*["\']?\d+["\']?', "", s, flags=re.IGNORECASE)
        return s
    return obj


def emit_markdown_blocks(blocks, lines):
    for blk in blocks:
        bt = blk.get("type")
        if bt == "heading":
            lvl = min(6, max(1, int(blk.get("level", 3))))
            lines.append(f"{'#' * lvl} {blk.get('text', '')}")
            lines.append("")
        elif bt == "paragraph":
            txt = blk.get("text", "")
            if blk.get("bold"):
                lines.append(f"**{txt}**")
            elif blk.get("italic"):
                lines.append(f"*{txt}*")
            else:
                lines.append(txt)
            lines.append("")
        elif bt == "bullet":
            lines.append(f"- {blk.get('text', '')}")
        elif bt == "numbered":
            lines.append(blk.get("text", ""))
            lines.append("")
        elif bt == "callout":
            for cl in blk.get("lines", []):
                lines.append(f"> {cl}")
            lines.append("")
        elif bt == "table":
            rows = blk.get("rows", [])
            if rows:
                hdr = [str(c).replace("\n", " ").replace("|", "\\|") for c in rows[0]]
                lines.append("| " + " | ".join(hdr) + " |")
                lines.append("| " + " | ".join([":---"] * len(hdr)) + " |")
                for r in rows[1:]:
                    cells = [str(c).replace("\n", " ").replace("|", "\\|") for c in r]
                    lines.append("| " + " | ".join(cells) + " |")
                lines.append("")
        elif bt == "code":
            title = blk.get("title", "")
            lang = (
                "javascript"
                if "GOOGLE APPS SCRIPT" in title.upper()
                else ("html" if "HTML FILE" in title.upper() else "text")
            )
            if title:
                lines.append(f"**{title}**")
            lines.append(f"```{lang}")
            lines.extend(blk.get("lines", []))
            lines.append("```")
            lines.append("")


def main():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    data = global_typo_sweep(data)

    # ------------------------------------------------------------------
    # 1. EXTRACT / RETAIN RELOCATED BLOCKS FROM FRONT MATTER (OR EXISTING APPENDIX)
    # ------------------------------------------------------------------
    fm_orig = data["frontMatter"]
    bm_orig = data["backMatter"]

    def find_block_by_heading(blocks, substr):
        for i, b in enumerate(blocks):
            if b.get("type") == "heading" and substr in b.get("text", ""):
                return i
        return None

    # Locate key existing blocks cleanly whether running first time or re-running
    pub_record_tbl = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Bibliographic & Technical Attribute"),
        None,
    )
    if pub_record_tbl:
        new_rows = [["Bibliographic & Technical Attribute", "Edition Specification"]]
        for r in pub_record_tbl["rows"][1:]:
            if r[0] == "Series Title":
                new_rows.append(["Book Title", f"{MAIN_TITLE}: {SUBTITLE}"])
                new_rows.append(["Series / Curriculum Subtitle", f"{SERIES_SUBTITLE} — Volume 1"])
            elif r[0] in ("Book Title", "Series / Curriculum Subtitle"):
                continue
            else:
                new_rows.append(r)
        pub_record_tbl["rows"] = new_rows

    roi_tbl = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Chapter & Phase"),
        None,
    )
    roi_totals_callout = next(
        (b for b in fm_orig if b.get("type") == "callout" and "PORTFOLIO TOTALS" in "\n".join(b.get("lines", []))),
        None,
    )
    roadmap_tbl = next(
        (b for b in fm_orig if b.get("type") == "table" and "PHASE 1: DAYS 1–30" in json.dumps(b["rows"])),
        None,
    )
    reg_calib_callout = next(
        (b for b in fm_orig if b.get("type") == "callout" and "REGIONAL COMPLIANCE & CURRENCY CALIBRATION" in "\n".join(b.get("lines", []))),
        None,
    )
    if reg_calib_callout:
        reg_calib_callout["lines"] = [
            "GLOBAL COMPLIANCE & CURRENCY CALIBRATION — USD Default with 2-Minute Localisation (Table BM.4)",
            "• Primary Global Baseline (USD / $): All budgets and risk thresholds default to clean round USD ($) paired with ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 15489-1:2016, GDPR, FERPA, HIPAA, POPIA, and NDPA 2023 as equal global compliance anchors.",
            "• United Kingdom & EU (GBP £ / EUR €): UK GDPR / EU GDPR & EU AI Act; Google Workspace UK/EU data region pinning; Procurement Act 2023.",
            "• Nigeria / West Africa (NGN / ₦): Nigeria Data Protection Act 2023 (NDPA, 7-year Drive retention, consent header); Public Procurement Act 2007.",
            "• South Africa, Kenya, Canada & Singapore (ZAR / KES / CAD / SGD): POPIA Act 4 of 2013, Kenya DPA, PIPEDA, and Singapore PDPA in Table BM.4.",
        ]

    table_fm0 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Your Immediate Administrative Bottleneck"),
        None,
    )
    table_fm1 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Sector / Community"),
        None,
    )
    table_fm2 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Pillar Group"),
        None,
    )
    table_fm3 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Maturity Level"),
        None,
    )
    table_fm4 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0].startswith("Subsections A–I")),
        None,
    )
    table_fm5 = next(
        (b for b in fm_orig if b.get("type") == "table" and b["rows"][0][0] == "Chapter"),
        None,
    )
    # Grab Table FM.6 (Curriculum Pacing Map) from either FM or BM (for idempotency)
    table_fm6 = next(
        (b for b in (fm_orig + bm_orig) if b.get("type") == "table" and b["rows"][0][0] == "Chapter & Core Build"),
        None,
    )
    quota_callout = next(
        (b for b in fm_orig if b.get("type") == "callout" and "Technical Quota Advisory" in "\n".join(b.get("lines", []))),
        None,
    )
    portal_callout = next(
        (b for b in fm_orig if b.get("type") == "callout" and "COMPANION STARTER KIT PORTAL" in "\n".join(b.get("lines", []))),
        None,
    )
    multi_acct_callout = next(
        (b for b in fm_orig if b.get("type") == "callout" and "Sorry, unable to open the file at this time" in "\n".join(b.get("lines", []))),
        None,
    )

    # ------------------------------------------------------------------
    # 2. BUILD STREAMLINED, HIGH-HOOK FRONT MATTER (BATCH 1 ORDER)
    #    1) Punchy 1-Page Executive Manifesto
    #    2) Executive ROI Cheat Sheet
    #    3) Quick-Start Problem Selector (Table FM.0)
    #    4) Concise Operational Architecture & Access Card FM.1 -> Ch. 0
    # ------------------------------------------------------------------
    new_fm = [
        {
            "type": "paragraph",
            "text": f"{MAIN_TITLE}: {SUBTITLE} ({SERIES_SUBTITLE}) — 2027 Edition (Complete Chapters 0–10) © 2027 Christopher O. Edeyoe. All rights reserved.",
            "bold": False,
            "italic": False,
        },
        {
            "type": "paragraph",
            "text": "Publication & Cataloguing Record",
            "bold": True,
            "italic": False,
        },
    ]
    if pub_record_tbl:
        new_fm.append(pub_record_tbl)

    # 1) Punchy 1-Page Executive Manifesto
    new_fm.extend([
        {"type": "heading", "level": 3, "text": "Executive Manifesto: Stop Administrating Paper. Start Designing Systems."},
        {
            "type": "paragraph",
            "text": (
                "Across universities, government ministries, hospitals, financial institutions, and global "
                "enterprises, administrative teams lose millions of dollars and thousands of staff hours each year "
                "re-typing data from paper forms into disconnected spreadsheets, chasing physical signature trays, "
                "and recovering misplaced dossiers. When leaders try to fix the backlog, vendors pitch multi-year, "
                "six-figure ERP contracts—yet front-line officers still end up copying records manually between screens. "
                "This book eliminates that trap. Written by Christopher O. Edeyoe, Administrative Information Technology "
                "Researcher, The Zero-Cost Digital Office proves that any operations lead, registrar, coordinator, or "
                "student can build enterprise-grade, audit-ready cloud workflows at $0.00 additional software licence "
                "cost using Google Workspace, Google Apps Script, AutoCrat, Looker Studio, AppSheet, and responsible AI."
            ),
            "bold": False,
            "italic": False,
        },
        {
            "type": "callout",
            "lines": [
                "THE ZERO-COST DIGITAL OFFICE MANIFESTO",
                "1. Administration is not merely about processing documents—administration is about designing systems.",
                "2. Technology does not replace administrators; technology empowers administrators.",
                "3. Artificial Intelligence does not replace professional judgement; AI enhances professional judgement under strict Human-in-the-Loop (HITL) control.",
                "4. Every routine workflow must be: Standardised -> Digitised -> Automated -> Measured -> Continuously Improved.",
                "Formal Definition — Administrative Information Technology (AIT): The disciplined integration of administrative science, cloud workflow automation, relational data ledgers, ISO/IEC governance, and responsible AI to deliver transparent, high-speed institutional execution at zero software spend.",
            ],
        },
        # 2) Executive ROI Cheat Sheet
        {"type": "paragraph", "text": "EXECUTIVE ROI CHEAT SHEET • ENTERPRISE BUSINESS CASE & PORTFOLIO IMPACT", "bold": True, "italic": False},
        {"type": "heading", "level": 3, "text": "Executive ROI & Architecture Cheat Sheet (Chapters 0–10)"},
        {
            "type": "paragraph",
            "text": (
                "Briefing for Vice-Chancellors, Permanent Secretaries, CFOs, Registrars, and Operations Directors: "
                "Every system in this handbook runs on standard Google Workspace or zero-cost Google Accounts ($0.00 software "
                "licence fee). All financial valuations default to clean round US Dollars (USD $), with parameterised "
                "calibration across GBP (£), EUR (€), NGN (₦), ZAR (R), KES, CAD, and SGD inside Back Matter Table BM.4."
            ),
            "bold": False,
            "italic": False,
        },
    ])
    if roi_tbl:
        new_fm.append(roi_tbl)
    if roi_totals_callout:
        new_fm.append(roi_totals_callout)
    new_fm.append({"type": "paragraph", "text": "90-DAY PHASED IMPLEMENTATION ROADMAP (ZERO-LICENSE DEPLOYMENT SEQUENCE)", "bold": True, "italic": False})
    if roadmap_tbl:
        new_fm.append(roadmap_tbl)
    if reg_calib_callout:
        new_fm.append(reg_calib_callout)

    # 3) Quick-Start Problem Selector (Table FM.0)
    new_fm.extend([
        {"type": "heading", "level": 3, "text": "Quick-Start Problem Selector: Which Chapter Solves Your Bottleneck Today?"},
        {
            "type": "paragraph",
            "text": (
                "Busy executives, registrars, ICT leads, and students do not have to wait until Chapter 10 for value. "
                "Find your most urgent operational bottleneck in Table FM.0 and jump directly to its chapter, Section 7 "
                "build lab, and chapter-locked QR Starter Kit."
            ),
            "bold": False,
            "italic": False,
        },
        {"type": "heading", "level": 3, "text": "Table FM.0: Executive Quick-Start Selector — Jump Straight to Your Urgent Administrative Bottleneck"},
    ])
    if table_fm0:
        new_fm.append(table_fm0)

    # 4) Streamlined Front Matter Reference Anchor -> Straight into Chapter 0
    new_fm.extend([
        {"type": "heading", "level": 1, "text": "FRONT MATTER"},
        {"type": "heading", "level": 3, "text": f"{MAIN_TITLE} ({SERIES_SUBTITLE})"},
        {"type": "paragraph", "text": f"{SUBTITLE} — By Christopher O. Edeyoe", "bold": False, "italic": True},
        {"type": "heading", "level": 2, "text": "1. Target Readership, Core Pillars & The Five-Level AIT Maturity Model"},
        {"type": "heading", "level": 3, "text": "Table FM.1: Cross-Sectoral Readership & Professional Scope"},
    ])
    if table_fm1:
        new_fm.append(table_fm1)
    new_fm.append({"type": "heading", "level": 3, "text": "Table FM.2: The Twelve Interconnected Pillars of Administrative Information Technology"})
    if table_fm2:
        new_fm.append(table_fm2)
    new_fm.append({"type": "heading", "level": 3, "text": "Table FM.3: The Official Five-Level AIT Maturity Model (Levels 1–5)"})
    if table_fm3:
        new_fm.append(table_fm3)

    new_fm.extend([
        {"type": "heading", "level": 2, "text": "2. Zero-Cost Digital Toolkit, Global Compliance & Build Lab Blueprint"},
        {
            "type": "paragraph",
            "text": (
                "Practitioners deploy every workflow at $0.00 USD licensing spend using Google Forms, Google Sheets, "
                "Google Docs, Google Drive, Gmail, Google Sites, Looker Studio, Google Apps Script, AutoCrat, and AppSheet, "
                "paired with responsible Generative AI (Google Gemini, ChatGPT, and Microsoft Copilot) under equal global "
                "governance anchors: ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 15489-1:2016, EU/UK GDPR, US FERPA and "
                "HIPAA, South Africa POPIA, and Nigeria NDPA 2023."
            ),
            "bold": False,
            "italic": False,
        },
    ])
    if quota_callout:
        new_fm.append(quota_callout)
    new_fm.extend([
        {
            "type": "paragraph",
            "text": (
                "Every chapter (Chapters 0–10) pairs a 16-section academic-to-implementation arc (Sections 1–16) with an "
                "uniform 18-subsection Section 7 Implementation Lab (Subsections A–R, Table FM.4), feeding one consolidated "
                "Unified Master Glossary in the End Matter. Note for University Instructors & Academic Reviewers: The 12-Week "
                "vs. 5-Day Curriculum Pacing Map, Author's Note on Composite Institutional Case Studies, and Academic "
                "Research & APA 7th Citation Standards are housed in the Back Matter Instructor Appendix (Section 7)."
            ),
            "bold": False,
            "italic": False,
        },
        {"type": "heading", "level": 3, "text": "Table FM.4: Standardised Build Lab Section Blueprint (Section 7: Subsections A–R)"},
    ])
    if table_fm4:
        new_fm.append(table_fm4)

    new_fm.extend([
        {"type": "heading", "level": 2, "text": "3. Turnkey Companion Starter Kit & Master Repository Index (Chapters 0–10)"},
    ])
    if portal_callout:
        new_fm.append(portal_callout)
    if multi_acct_callout:
        new_fm.append(multi_acct_callout)
    new_fm.extend([
        {"type": "paragraph", "text": "Companion Access Card FM.1: AIT Companion Starter Kit Portal (QR & Direct Repository Link)", "bold": True, "italic": False},
        {"type": "paragraph", "text": "One-click Google Drive /copy template, Row 1 CSV Header Copy-Paste & Apps Script cloning directory for Chapters 0–10", "bold": False, "italic": True},
        {"type": "heading", "level": 3, "text": "Table FM.5: Master Companion Repository Index Across All Eleven Chapters ($0.00 Software Builds)"},
    ])
    if table_fm5:
        new_fm.append(table_fm5)

    data["frontMatter"] = new_fm

    # ------------------------------------------------------------------
    # 3. RELOCATE CURRICULUM PACING MAP, COMPOSITE CASE STUDIES NOTE & ACADEMIC RESEARCH STANDARDS
    #    INTO BACK MATTER INSTRUCTOR APPENDIX (FLAGGED FOR BATCH 4)
    # ------------------------------------------------------------------
    # Strip any prior Section 7 Appendix if re-running
    sec7_idx = find_block_by_heading(bm_orig, "7. Instructor & Academic Appendix")
    if sec7_idx is not None:
        bm_orig = bm_orig[:sec7_idx]

    bm_orig.extend([
        {
            "type": "heading",
            "level": 2,
            "text": "7. Instructor & Academic Appendix (Curriculum Pacing, Case Study Methodology & Research Standards — Batch 4 Anchor)",
        },
        {
            "type": "callout",
            "lines": [
                "EDITORIAL NOTE FOR BATCH 4 FINALISATION",
                "Per Front Matter streamlining, the Curriculum Pacing Map, Author's Note on Composite Institutional Case Studies, "
                "and Academic Research Standards have been relocated here from Front Matter to keep the book opening fast while "
                "preserving 100% of academic and instructional governance detail.",
            ],
        },
        {"type": "heading", "level": 3, "text": "7.1 Instructor & Enterprise L&D Curriculum Pacing Map"},
        {
            "type": "paragraph",
            "text": (
                "To support immediate adoption across undergraduate/postgraduate courses and executive boot camps, "
                "Table BM.8 maps Chapters 0–10 across a 12-week university semester and a 5-day corporate training intensive."
            ),
            "bold": False,
            "italic": False,
        },
        {"type": "heading", "level": 3, "text": "Table BM.8: Curriculum & Training Pacing Map (12-Week University Semester vs. 5-Day Executive Boot Camp)"},
    ])
    if table_fm6:
        bm_orig.append(table_fm6)
    bm_orig.extend([
        {
            "type": "callout",
            "lines": [
                f"INSTRUCTOR & ENTERPRISE L&D ADOPTION KIT — {MAIN_TITLE.upper()}",
                "Built for University Faculties, Civil Service Academies & Corporate L&D Teams:",
                "1) Ready-Made Assessment Pack (Back Matter Sec. 6): Complete diagnostic answer keys (Table BM.6), live Google Sheets QUERY() audit scripts (Table BM.6A), and a standardised 100-Point Capstone Production Code Grading Rubric (Table BM.7).",
                "2) 8-Jurisdiction Multi-Currency & Statutory Matrix (Table BM.4): 2-minute CONFIG localisation across USD ($ Default), GBP (£ / UK GDPR), EUR (€ / EU AI Act), NGN (₦ / NDPA 2023), ZAR (R / POPIA), KES (Kenya DPA), CAD (PIPEDA), and SGD (Singapore PDPA).",
                f"3) Zero-Password Chapter-Locked QR Architecture ({CUSTOM_DOMAIN}/kit/ch00–ch10): Scanning any chapter's Section 7 QR unlocks ONLY that chapter's files with zero passwords and zero cross-chapter leaks.",
            ],
        },
        {"type": "heading", "level": 3, "text": "7.2 Author’s Note on Composite Institutional Case Studies"},
        {
            "type": "callout",
            "lines": [
                "GOVERNANCE & COMPLIANCE — Author’s Note on Composite Institutional Case Studies",
                "Institutional profiles featured across Chapters 0 through 10—including National Institute of Public Administration, "
                "Westland University, Capital Regulatory Authority, Apex Infrastructure Board, Crescentia University, Savannah State "
                "University, Federal Technical College, St. Jude University College, Meridian Health Authority, Horizon State "
                "Polytechnic, and St. Elizabeth Academic Health & Research Centre—are composite institutional benchmarks synthesised "
                "from public-sector, higher-education, healthcare, and corporate administrative audits. Realistic staffing ratios, "
                "cycle times, error rates, and standardised USD ($) operational budgets (calibrated regionally in Table BM.4) are "
                "preserved faithfully while institutional identities are anonymised to protect confidentiality.",
            ],
        },
        {"type": "heading", "level": 3, "text": "7.3 Writing Philosophy, Academic Research Standards & Editorial Conventions"},
        {
            "type": "bullet",
            "text": "Simple British English Standard: The manuscript adopts clear, formal British English throughout all prose, executive templates, AI system prompts, and workbook rubrics (retaining exact American spelling solely within cited US/ISO bibliographic titles and JavaScript API identifiers such as setBackgroundColor).",
        },
        {
            "type": "bullet",
            "text": "Research & Citation Policy (APA 7th Edition): Prioritises peer-reviewed journals, recognised international standards (ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 15489-1:2016, ISO 9001:2015, ISO 30405:2023, ISO 37000:2021, ISO 27799:2016, ISO/IEC 40500:2025 / WCAG 2.2), global statutory frameworks (GDPR, FERPA, HIPAA, POPIA, and the Nigeria Data Protection Act, 2023 [Act No. 37]), and authoritative industry reports published from 2024 onwards while retaining seminal foundational scholarship with 1:1 in-text and reference parity.",
        },
        {
            "type": "bullet",
            "text": "Audit Log Precision: Cloud logs inside Google Sheets are described accurately as tamper-evident operational audit logs enforced via Protected Ranges, timestamps, and Version History.",
        },
    ])
    data["backMatter"] = bm_orig

    # ------------------------------------------------------------------
    # 4. CHAPTER 0 REVISIONS (BATCH 1)
    # ------------------------------------------------------------------
    ch0 = data["chapters"]["0"]
    for b in ch0:
        if b.get("type") in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            if "tens of millions of Naira on enterprise servers" in t:
                t = t.replace("tens of millions of Naira on enterprise servers", "hundreds of thousands of dollars on enterprise servers")
            if "Nigerian Naira (₦) serves as the primary operational currency" in t:
                t = t.replace(
                    "Nigerian Naira (₦) serves as the primary operational currency across all costed budgets and industrial exercises in this handbook, though every architecture transfers directly to global institutions.",
                    "US Dollars (USD $) serves as the primary global operational currency across all costed budgets and industrial exercises in this handbook, while regional currencies (such as Nigerian Naira ₦, British Pounds £, Euros €, South African Rand R, Kenyan Shillings, Canadian Dollars, and Singapore Dollars) are parameterised cleanly inside parentheses and Back Matter Table BM.4 so every architecture transfers directly across global institutions."
                )
            if "Sections 12 to 17 conclude with" in t:
                t = (
                    "Every chapter from Chapter 0 to Chapter 10 follows a consistent dual-track architecture designed for "
                    "both classroom instruction and live workplace deployment: Sections 1 to 6 establish Academic Foundations, "
                    "Industry Benchmarks, Workplace Reality, a narrative-driven Institutional Case Study, and a Dual-Track "
                    "Workflow Model; Section 7 (prefaced by an Executive Fast-Track banner) delivers the complete 18-step "
                    "AIT Implementation Lab (Subsections A–R); Sections 8 to 16 deliver Gemini AI Prompt Engineering templates, "
                    "Privacy Shield controls, Digital Toolkit, Copy-Paste Assets, Standardised Callouts, an Implementation "
                    "Checklist, a capstone Build Your Own System challenge, applied Workbook Exercises, a Maturity Scale "
                    "Summary Table, and APA 7th Edition References—all feeding one Unified Master Glossary in the End Matter."
                )
            if "costs medium-to-large enterprises millions of Naira annually" in t:
                t = t.replace(
                    "costs medium-to-large enterprises millions of Naira annually",
                    "costs medium-to-large enterprises tens of thousands of dollars (USD) annually",
                )
            if "$2,258 USD and $11,613 USD" in t:
                t = t.replace("$2,258 USD and $11,613 USD", "$2,500 USD and $12,000 USD")
            if "Context: The National Institute of Public Administration" in t:
                t = (
                    "Opening Scene: At 9:15 PM on a Friday night before cohort induction, Dr. Clara Mensah—Deputy Registrar "
                    "for Executive Programmes at the National Institute of Public Administration (a composite institutional "
                    "profile)—stared at two jammed laser printers and three waist-high stacks of paper application folders. "
                    "Her team was only halfway through typing 1,600 participant names into word-processor certificates; an "
                    "exhausted clerk had already mis-typed twelve names, and candidates were messaging the helpdesk asking "
                    "whether their forms had been received.\n\n"
                    "Context & Challenge: Serving more than 5,000 public-sector and industrial officers annually across three "
                    "major cohorts, the Institute's admissions registry relied on paper forms and manual spreadsheet re-entry. "
                    "Two full-time registry officers spent four weeks per cohort (160 working hours) copying candidate details, "
                    "exporting individual PDFs, and attaching emails one by one—consuming roughly $5,000 USD per cohort "
                    "(over $15,000 USD annually) in overtime allowances, stationery, printing paper, and toner, while suffering "
                    "a 4.0% spelling error rate on official certificates.\n\n"
                    "Intervention: Dr. Mensah's registry team deployed a zero-cost ($0.00 USD software licensing) AIT workflow "
                    "combining Google Forms for validated intake, Google Sheets as the master register, Google Docs for official "
                    "letter templates, AutoCrat for automated PDF generation and email dispatch, and a Gemini-generated Google Apps "
                    "Script routine (generateReferenceID.gs) to assign sequential Reference IDs—cutting batch turnaround from "
                    "160 hours to 3 minutes, eliminating spelling errors (0.0%), uplifting applicant survey satisfaction by +42%, "
                    "and saving over $15,000 USD per year."
                )
            if "Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "Nigeria Data Protection Act, 2023",
                    "ISO/IEC 27001:2022, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            b["text"] = t
        elif b.get("type") == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace("multi-million-Naira", "multi-million-dollar")
                if "ISO/IEC 42001:2023 (Artificial Intelligence Management System)" in ln and "GDPR" not in ln:
                    ln = ln.replace(
                        "Under ISO/IEC 42001:2023 (Artificial Intelligence Management System), ISO",
                        "Under ISO/IEC 27001:2022, ISO/IEC 42001:2023 (AI Management System), GDPR, HIPAA, FERPA, POPIA, ISO",
                    )
                new_lns.append(ln)
            b["lines"] = new_lns
        elif b.get("type") == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace(
                        "(Names, NIN, Staff IDs, Bank Account Identifiers, Salaries in USD / Naira (₦), Emails, MRNs)",
                        "(Names, Government/National IDs, Staff IDs, Bank Account Identifiers, Salaries in USD ($), Emails, MRNs)",
                    )
                    val = val.replace("[$XXX USD / ₦XXX,XXX]", "[$XXX USD]")
                    r[ci] = val

    # Insert EXECUTIVE FAST-TRACK banner at very start of Ch 0 Section 7
    ch0[:] = [b for b in ch0 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK:"))]
    s7_ch0 = find_block_by_heading(ch0, "7. AIT Implementation Lab:")
    if s7_ch0 is not None:
        ch0.insert(s7_ch0 + 1, FAST_TRACK_CALLOUT)

    # ------------------------------------------------------------------
    # 5. CHAPTER 1 REVISIONS (BATCH 1)
    # ------------------------------------------------------------------
    ch1 = data["chapters"]["1"]
    for b in ch1:
        if b.get("type") in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            if "Context: Westland University" in t:
                t = (
                    "Opening Scene: On the first Monday of the semester, Samuel Adebayo—Senior HR Onboarding Coordinator "
                    "at Westland University (a composite institutional profile)—arrived at 7:45 AM to find a two-foot stack "
                    "of wet-ink five-page onboarding packets on his desk and three newly appointed lecturers waiting outside "
                    "his office without institutional emails, staff IDs, or payroll clearance.\n\n"
                    "Context & Challenge: Employing over 1,200 academic and administrative staff across eight faculties and "
                    "onboarding roughly 250 new appointees annually, Westland University's HR routine forced every hire to "
                    "complete paper packets that clerks manually re-typed into Excel and Word, printed, queued for physical "
                    "signatures, scanned, and hand-delivered. This fragmented routine consumed 45 minutes of manual re-typing "
                    "per profile and cost $12,000 USD annually in overtime, duplicate printing, courier corrections, and "
                    "induction rework—with an 18-working-day average turnaround, a 15.0% transcription error rate, and frequent "
                    "ISO 15489-1:2016 filing gaps.\n\n"
                    "Intervention: Samuel led a zero-cost ($0.00 USD software licensing) AIT transformation pairing Google Forms "
                    "validated intake with Google Sheets (DB_Employee_Onboarding + XLOOKUP Department_Directory), a concurrency-safe "
                    "Google Apps Script engine (ID_Generator_Service.gs) stamping EMP-2027-001 IDs, AutoCrat PDF generation inside "
                    "a restricted Drive archive, and automatic department-head dispatch—compressing turnaround from 18 days to "
                    "4 minutes, reducing errors to 0.0%, eliminating manual re-typing, and saving over $12,000 USD per year."
                )
            t = t.replace("Estimated Asset Value in Naira (₦)", "Estimated Asset Value (USD $)")
            t = t.replace("Asset Value (₦)", "Asset Value ($)")
            t = t.replace("<<Asset Value (₦)>>", "<<Asset Value ($)>>")
            t = t.replace("salary deductions in Naira", "salary deductions ($)")
            if "under ISO/IEC 42001:2023 and the Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "under ISO/IEC 42001:2023 and the Nigeria Data Protection Act, 2023",
                    "under ISO/IEC 27001:2022, ISO/IEC 42001:2023, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            b["text"] = t
        elif b.get("type") == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace("multi-million-Naira", "multi-million-dollar")
                ln = ln.replace(
                    "National Identification Numbers (NIN), BVN & Bank Account Identifier",
                    "Government/Tax/National IDs & Bank Account Identifiers",
                )
                ln = ln.replace(
                    "National Identification Numbers (NIN), BVN & Bank Bank Account Identifier",
                    "Government/Tax/National IDs & Bank Account Identifiers",
                )
                ln = ln.replace("Account Numbers → [ID_REDACTED]", "→ [ID_REDACTED]")
                ln = ln.replace("Exact Naira Salary & Allowance Sums", "Exact Salary & Allowance Sums (USD $)")
                new_lns.append(ln)
            b["lines"] = new_lns
        elif b.get("type") == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace(
                        "Millions of Naira wasted annually on overtime, printing paper, and toner",
                        "Tens of thousands of dollars (USD) wasted annually on overtime, printing paper, and toner",
                    )
                    r[ci] = val

    ch1[:] = [b for b in ch1 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK:"))]
    s7_ch1 = find_block_by_heading(ch1, "7. AIT Implementation Lab:")
    if s7_ch1 is not None:
        ch1.insert(s7_ch1 + 1, FAST_TRACK_CALLOUT)

    # ------------------------------------------------------------------
    # 6. CHAPTER 2 REVISIONS (BATCH 1)
    # ------------------------------------------------------------------
    ch2 = data["chapters"]["2"]
    for b in ch2:
        if b.get("type") in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            t = t.replace("often running into millions of Naira", "often reaching $100,000 USD or more")
            t = t.replace("Naira salary deductions", "salary deductions ($)")
            if "under ISO/IEC 42001:2023 and the Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "under ISO/IEC 42001:2023 and the Nigeria Data Protection Act, 2023",
                    "under ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 15489-1:2016, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "Context: The Capital Regulatory Authority" in t:
                t = (
                    "Opening Scene: At 11:00 PM on a Tuesday night, Amina Okonkwo—Records & Compliance Officer at the Capital "
                    "Regulatory Authority (CRA, a composite institutional profile)—crouched inside a damp basement store-room "
                    "with a torchlight, pulling apart water-stained lever-arch cartons in a desperate search for a five-year-old "
                    "environmental clearance file summoned by a statutory tribunal for 9:00 AM the next morning.\n\n"
                    "Context & Challenge: Overseeing environmental compliance certificates across 12 regional zones and "
                    "processing roughly 8,000 official audit reports every year, CRA relied on physical paper registers and "
                    "local PC folders. When two veteran registrars retired in the same month, institutional memory vanished "
                    "overnight: legal proceedings stalled for four months, exposing CRA to $100,000 USD in statutory "
                    "non-compliance penalty risk alongside $18,000 USD+ in annual manual retrieval labour, off-site vault "
                    "storage, and emergency courier costs.\n\n"
                    "Intervention: Amina partnered with internal operations staff—at $0.00 USD software licensing spend—to deploy "
                    "an Automated Digital Record Ingestion, Archiving & Indexing Hub combining Google Forms, Google Sheets "
                    "(Master_Records_Index_Ledger), Google Docs, AutoCrat, and Archive_ID_Generator.gs with a daily 30-day "
                    "retention monitor. File retrieval compressed from 14 working days to 5 seconds, key-person dependency "
                    "and ingestion errors dropped to 0%, statutory audit compliance climbed from 52% to 100%, the $100,000 USD "
                    "penalty exposure was neutralised, and CRA verified over $18,000 USD in annual operational savings."
                )
            b["text"] = t
        elif b.get("type") == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace(
                    "Signatory Full Names &",
                    "Signatory Full Names &",
                )
                ln = ln.replace(
                    "National Identification Numbers (NIN) → [OFFICER_A], (2) Exact Naira Contract Values & Compensation",
                    "Government/National IDs → [OFFICER_A], (2) Exact Contract Values & Compensation",
                )
                ln = ln.replace("Figures → [CONTRACT_VAL]", "Figures (USD $) → [CONTRACT_VAL]")
                ln = ln.replace(
                    "costing Nigerian businesses millions of Naira",
                    "costing global organisations tens of thousands of dollars (USD)",
                )
                if "ISO 15489 Across Jurisdictions" in ln:
                    ln = "GLOBAL COMPLIANCE & RETENTION CALIBRATION — ISO 15489, GDPR, HIPAA, POPIA & NDPA 2023 (Table BM.4)"
                new_lns.append(ln)
            # Ensure equal global baseline line in Ch2[55] callout
            if new_lns and "GLOBAL COMPLIANCE & RETENTION CALIBRATION" in new_lns[0] and not any("US / Global" in x for x in new_lns):
                new_lns.insert(1, "• US & Global Baseline (ISO 15489 / ISO 27001 / HIPAA / FERPA): Immutable /04_Generated_Documents/ custody and verifiable retention horizons.")
            b["lines"] = new_lns
        elif b.get("type") == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("Enterprise Consequence in Nigerian Workplaces", "Enterprise & Regulatory Consequence")
                    val = val.replace("$1,613 USD to over $16,129 USD", "$5,000 USD to over $100,000 USD")
                    r[ci] = val
            # Add Annual Savings & Penalty Risk row to Table 2.4 if missing
            if b["rows"][0][0] == "Operational Metric" and not any("Annual Savings" in r[0] for r in b["rows"]):
                b["rows"].append([
                    "Annual Savings & Penalty Risk Cut",
                    "$18,000 USD/yr waste + $100,000 USD penalty exposure",
                    "$0.00 USD software; > $18,000 USD/yr saved & exposure cut",
                ])

    ch2[:] = [b for b in ch2 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK:"))]
    s7_ch2 = find_block_by_heading(ch2, "7. AIT Implementation Lab:")
    if s7_ch2 is not None:
        ch2.insert(s7_ch2 + 1, FAST_TRACK_CALLOUT)

    # ------------------------------------------------------------------
    # 7. UPDATE END MATTER BACK COVER COPY WITH NEW MAIN TITLE & SUBTITLE
    # ------------------------------------------------------------------
    for b in data.get("endMatter", []):
        if b.get("type") == "heading" and "Back Cover Copy" in b.get("text", ""):
            b["text"] = f"Back Cover Copy — {MAIN_TITLE} ({SERIES_SUBTITLE})"
        elif b.get("type") == "callout" and b.get("lines") and "BACK COVER COPY" in b["lines"][0]:
            b["lines"][0] = f"BACK COVER COPY — {MAIN_TITLE.upper()} · {SERIES_SUBTITLE.upper()}"
            b["lines"][2] = (
                f"{MAIN_TITLE}: {SUBTITLE} ({SERIES_SUBTITLE}, 2027 Edition, Complete Chapters 0–10) delivers a complete, "
                "$0.00-software-licence blueprint uniting academic rigour (30% scholarly governance & ISO/IEC compliance) "
                "with production-hardened implementation (70% copy-paste Google Workspace engines)."
            )

    # Verify every .gs code block across Ch 0-10 still compiles under Node vm.Script
    gs_verified = 0
    for ch_key in [str(i) for i in range(11)]:
        for blk in data["chapters"][ch_key]:
            if blk.get("type") != "code":
                continue
            title = blk.get("title", "")
            is_gs = title.upper().startswith("GOOGLE APPS SCRIPT") or (
                ".gs" in title and "AI SYSTEM PROMPT" not in title.upper()
            )
            if is_gs:
                code_str = "\n".join(blk.get("lines", []))
                proc = subprocess.run(
                    ["node", "-e", "const fs=require('fs'), vm=require('vm'); new vm.Script(fs.readFileSync(0,'utf8'));"],
                    input=code_str,
                    text=True,
                    capture_output=True,
                )
                if proc.returncode != 0:
                    raise RuntimeError(f"Node vm.Script failed on Ch{ch_key} '{title}':\n{proc.stderr}")
                gs_verified += 1

    with open(BOOK_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    # Export 100% unabridged Batch 1 Markdown (Front Matter + Ch 0 + Ch 1 + Ch 2)
    b1_lines = [
        f"# {MAIN_TITLE}",
        f"## {SUBTITLE}",
        f"**Series / Curriculum Subtitle**: {SERIES_SUBTITLE} (Volume 1) · **Edition**: 2027 Edition · **Author**: Christopher O. Edeyoe",
        "",
        "---",
        "",
    ]
    emit_markdown_blocks(data["frontMatter"], b1_lines)
    for ch_key in ("0", "1", "2"):
        ch_num = int(ch_key)
        b1_lines.append("---")
        b1_lines.append(
            f"> **CHAPTER {ch_num} STARTER KIT QR ACCESS**: `{CUSTOM_DOMAIN}/kit/ch{ch_num:02d}` "
            f"(Zero Password · Unlocks ONLY Chapter {ch_num} · {PREPRESS_QR_ACTION})"
        )
        b1_lines.append("")
        emit_markdown_blocks(data["chapters"][ch_key], b1_lines)

    BATCH1_MD.parent.mkdir(parents=True, exist_ok=True)
    with open(BATCH1_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(b1_lines))

    # Export updated full Pre-Press Markdown
    full_lines = [
        f"# {MAIN_TITLE}",
        f"## {SUBTITLE}",
        f"**Series / Curriculum Subtitle**: {SERIES_SUBTITLE} (Volume 1) · **Edition**: 2027 Edition (Complete Chapters 0–10) · **Author**: Christopher O. Edeyoe",
        "",
        "---",
        "",
    ]
    emit_markdown_blocks(data["frontMatter"], full_lines)
    for ch_key in [str(i) for i in range(11)]:
        ch_num = int(ch_key)
        full_lines.append("---")
        full_lines.append(
            f"> **CHAPTER {ch_num} STARTER KIT QR ACCESS**: `{CUSTOM_DOMAIN}/kit/ch{ch_num:02d}` "
            f"(Zero Password · Unlocks ONLY Chapter {ch_num} · {PREPRESS_QR_ACTION})"
        )
        full_lines.append("")
        emit_markdown_blocks(data["chapters"][ch_key], full_lines)
    full_lines.append("---")
    emit_markdown_blocks(data["backMatter"], full_lines)
    full_lines.append("---")
    emit_markdown_blocks(data.get("endMatter", []), full_lines)

    with open(PREPRESS_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(full_lines))

    print(
        f"Batch 1 revisions applied cleanly ({gs_verified} .gs scripts vm.Script verified).\n"
        f"  Front Matter blocks: {len(data['frontMatter'])}\n"
        f"  Back Matter blocks:  {len(data['backMatter'])}\n"
        f"  Batch 1 MD:          {BATCH1_MD} ({BATCH1_MD.stat().st_size} bytes)\n"
        f"  Full Pre-Press MD:   {PREPRESS_MD} ({PREPRESS_MD.stat().st_size} bytes)"
    )


if __name__ == "__main__":
    main()
