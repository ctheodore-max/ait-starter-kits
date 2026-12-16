#!/usr/bin/env python3
"""
Apply BATCH 2 Editorial, Currency, Compliance, Narrative & Apps Script Hardening
across Chapter 3, Chapter 4, and Chapter 5 (plus harmonised FM[9] row for Ch. 3):
  - Updates src/data/fullPdfBook.json
  - Exports generated_books/Batch_2_Ch3_to_Ch5.md (100% unabridged Ch. 3–5 verbatim)
  - Regenerates generated_books/AIT_Complete_Handbook_2027_Edition_PrePress.md
  - Validates ALL .gs scripts AND embedded HTML <script> JS blocks via Node vm.Script
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
PREPRESS_MD = ROOT / "generated_books" / "AIT_Complete_Handbook_2027_Edition_PrePress.md"
BATCH2_MD = ROOT / "generated_books" / "Batch_2_Ch3_to_Ch5.md"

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

FUSED_WORD_REPLACEMENTS = {
    # Chapter 3
    "onsmartphones": "on smartphones",
    "sendemail": "send email",
    "intoworking": "into working",
    "weeklyhours": "weekly hours",
    "Sheetacts": "Sheet acts",
    "initialvalues": "initial values",
    "mobilefield": "mobile field",
    "forExecutive": "for Executive",
    "ExecutiveOperational": "Executive Operational",
    "andcategory": "and category",
    "of(SOP)": "of (SOP)",
    "toOperations": "to Operations",
    "of \"Master_Tasks\"": "of \"Master_Tasks\"",
    "\"cleanseDatabaseHeadersAndText\"wrapped": "\"cleanseDatabaseHeadersAndText\" wrapped",
    "30- Second": "30-Second",
    "01_Forms– 05_Dashboards": "01_Forms–05_Dashboards",
    "Scorecard /Alert": "Scorecard / Alert",
    # Chapter 4
    "fromspeakers": "from speakers",
    "tableand": "table and",
    "role-basedaccess": "role-based access",
    "trackingof": "tracking of",
    "Promptsconverting": "Prompts converting",
    "under15": "under 15",
    "andemailing": "and emailing",
    "courierspend": "courier spend",
    "tracksstatus": "tracks status",
    "executivelink": "executive link",
    "ACT- 1001": "ACT-1001",
    "deploymentof": "deployment of",
    "andattendance": "and attendance",
    "Resolution /Motion": "Resolution / Motion",
    "percycle": "per cycle",
    "mailinglists": "mailing lists",
    "andlogs": "and logs",
    "Rev- 04": "Rev-04",
    "Rev- 02": "Rev-02",
    # Chapter 5
    "managedper": "managed per",
    "AIT_Master_Correspondenc e_Template": "AIT_Master_Correspondence_Template",
    "Owner/Edi tor": "Owner/Editor",
    "vendorletters": "vendor letters",
    "linktracking": "link tracking",
    "bytier": "by tier",
    "withdynamic": "with dynamic",
    "deployedas": "deployed as",
    "templateswith": "templates with",
    "leakexposure": "leak exposure",
    "rejectedafter": "rejected after",
    "ActionRequired": "Action Required",
    "BritishEnglish": "British English",
    "Risks &Mitigations": "Risks & Mitigations",
    "DigitalLibrary": "Digital Library",
    "Cost $|": "Cost $ |",
    "30November": "30 November",
    "Director-General,\"": "Director-General,\" ",
    "\"Yours sincerely,\"": "\"Yours sincerely,\"",
    "partem(natural": "partem (natural",
    "5.Findings": "5. Findings",
    "5.Sanctions": "5. Sanctions",
    "cloudworkflow": "cloud workflow",
    "Low(Recommended)": "Low (Recommended)",
    "andconfidential": "and confidential",
}


def sweep_text_hygiene(obj, is_code=False):
    if isinstance(obj, dict):
        c = is_code or (obj.get("type") == "code" and (
            "GOOGLE APPS SCRIPT" in obj.get("title", "").upper()
            or "HTML FILE" in obj.get("title", "").upper()
        ))
        return {k: sweep_text_hygiene(v, is_code=c) for k, v in obj.items()}
    if isinstance(obj, list):
        return [sweep_text_hygiene(x, is_code=is_code) for x in obj]
    if isinstance(obj, str):
        s = obj
        if not is_code:
            for bad, good in FUSED_WORD_REPLACEMENTS.items():
                if bad in s:
                    s = s.replace(bad, good)
            # Clean any accidental double spaces except indentation
            s = re.sub(r" {2,}", " ", s) if "\n" not in s else s
            # Strip stray HTML table layout tags from prose/tables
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


def verify_js_vm(code_str, label):
    proc = subprocess.run(
        ["node", "-e", "const fs=require('fs'), vm=require('vm'); new vm.Script(fs.readFileSync(0,'utf8'));"],
        input=code_str,
        text=True,
        capture_output=True,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Node vm.Script failed for {label}:\n{proc.stderr}")


def verify_embedded_html_scripts(html_str, label):
    scripts = re.findall(r"<script[^>]*>([\s\S]*?)</script>", html_str, flags=re.IGNORECASE)
    if not scripts:
        raise RuntimeError(f"Expected <script> block inside {label}, found none")
    for idx, js in enumerate(scripts):
        verify_js_vm(js, f"{label} <script>[{idx}]")


def find_block_by_heading(blocks, substr):
    for i, b in enumerate(blocks):
        if b.get("type") == "heading" and substr in b.get("text", ""):
            return i
    return None


def main():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    # Harmonise Ch. 3 rejected quote figure inside Front Matter ROI Cheat Sheet (FM[9]) too
    for b in data.get("frontMatter", []):
        if b.get("type") == "table":
            for r in b.get("rows", []):
                for ci, val in enumerate(r):
                    r[ci] = val.replace("$4,129 USD quote", "$4,000 USD quote")

    # ==================================================================
    # 1. CHAPTER 3 REVISIONS
    # ==================================================================
    ch3 = sweep_text_hygiene(data["chapters"]["3"])

    for b in ch3:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            t = t.replace("urgent Naira-impact alerts", "urgent cost-impact alerts")
            t = t.replace("costing millions of Naira", "costing tens of thousands of dollars (USD)")
            t = t.replace("saving enterprises millions of Naira", "saving global organisations tens of thousands of dollars (USD)")
            t = t.replace("$323 USD", "$500 USD")
            t = t.replace("$9,677 USD", "$10,000 USD")
            t = t.replace("$11,613 USD", "$12,000 USD")
            t = t.replace("Naira salary figures", "employee salary figures (USD $)")
            t = t.replace("spending a single Naira on software licences", "spending a single dollar ($0.00 USD) on software licences")
            if "and the Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "and the Nigeria Data Protection Act, 2023",
                    "ISO/IEC 27001:2022, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if t.startswith("Context: The Apex Infrastructure Board"):
                t = (
                    "Opening Scene: At 6:40 AM on a rainy Thursday, Engr. Tunde Bakare—Chief Facilities Engineer at the "
                    "Apex Infrastructure Board (AIB, a composite institutional profile)—stood in ankle-deep water beside "
                    "Substation 4 after a roof drain collapsed overnight. Three days earlier, a junior inspector had noted "
                    "the cracked flashing on a paper clipboard sitting inside a locked patrol van—but because Friday's "
                    "batch stack had not yet reached headquarters, nobody received an alert before the storm struck.\n\n"
                    "Context & Challenge: Overseeing 150 regional facility maintenance and civil works sites, AIB relied on "
                    "printed inspection booklets. Engineers completed forms on site, held them in patrol vehicles until "
                    "Friday afternoons, and handed stacks to clerks who typed them into a master workbook the next week. "
                    "Management saw compiled fault summaries 14 working days after inspection—by which time minor roof "
                    "leaks and electrical faults escalated into $60,000 USD in annual reactive emergency repairs and "
                    "contractor delay claims, while commercial CMMS vendors quoted $4,000 USD per year in software fees.\n\n"
                    "Intervention: Engr. Bakare's internal operations team built a complete Four-Engine platform in one "
                    "weekend at $0.00 USD licensing cost: an AppSheet mobile inspection app for field engineers, a Google "
                    "Apps Script trigger (processNewTaskSubmission.gs) assigning atomic TSK-2027-XXX IDs and dispatching "
                    "instant emails on Urgent defects, a constrained Google Gemini workflow condensing field notes into "
                    "two-line action directives, and a live Looker Studio dashboard mapping open hazards across all 150 "
                    "sites. Critical fault resolution within 30 days surged from 32% to 97%, reporting lag fell from "
                    "14 days to 30 seconds, $50,000 USD per year in emergency repairs were avoided, the $4,000 USD software "
                    "quote was rejected, and 468 hours of manual data entry were saved every month (Table 3.4)."
                )
            b["text"] = t
        elif bt == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace(
                    "saving Nigerian enterprises millions of Naira in",
                    "saving global organisations tens of thousands of dollars (USD) in",
                )
                ln = ln.replace("Numbers & NIN →", "Numbers & Government IDs →")
                new_lns.append(ln)
            b["lines"] = new_lns
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("$4,129 USD/ year quote rejected", "$4,000 USD/year quote rejected")
                    val = val.replace("$4,129 USD/year quote rejected", "$4,000 USD/year quote rejected")
                    r[ci] = val
            if b["rows"] and b["rows"][0][0] == "Performance Metric" and not any("Emergency Repair" in r[0] for r in b["rows"]):
                b["rows"].append([
                    "Preventable Emergency Repairs",
                    "$60,000 USD / year reactive crisis spend",
                    "$50,000 USD / year repairs avoided via 30s dispatch",
                ])
        elif bt == "code":
            title = b.get("title", "")
            if "TEMPLATE 2: SOP CONVERTER" in title:
                b["lines"] = [
                    ln.replace("$323 USD equiv. (₦500,000)", "$5,000 USD (localised in Table BM.4)")
                    for ln in b["lines"]
                ]
            elif "processNewTaskSubmission.gs" in title:
                b["lines"] = [
                    "/**",
                    " * =========================================================================",
                    " * CHAPTER 3: MOBILE FIELD OPERATIONS & LIVE ETL TASK ROUTING",
                    " * File: processNewTaskSubmission.gs",
                    " * Author: Christopher O. Edeyoe (2027 Edition)",
                    " * Description: Normalises AppSheet/Form intake, assigns atomic TSK-2027-XXX",
                    " * IDs via LockService + PropertiesService, and sends quota-safe Urgent",
                    " * alerts. PDF Note: Pair with generateNativePdfFallback_() from Chapter 0",
                    " * if third-party Document Studio / AutoCrat add-ons are restricted.",
                    " * =========================================================================",
                    " */",
                    "const OPS_CONFIG = {",
                    '  SHEET_NAME: "Master_Tasks",',
                    '  DEFAULT_DISPATCH_EMAIL: "facilities-dispatch@institution.org",',
                    '  URGENT_PRIORITY: "Urgent",',
                    '  CRITICAL_PRIORITY: "Critical"',
                    "};",
                    "",
                    "/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */",
                    "function escapeReplacement_(val) {",
                    '  return String(val == null ? "" : val).replace(/\\$/g, "$$$$");',
                    "}",
                    "",
                    "function getDispatchEmail_() {",
                    "  const props = PropertiesService.getScriptProperties();",
                    '  return props.getProperty("ENGINEER_DISPATCH_EMAIL") || OPS_CONFIG.DEFAULT_DISPATCH_EMAIL;',
                    "}",
                    "",
                    "function getNextTaskId_() {",
                    "  const props = PropertiesService.getScriptProperties();",
                    '  const current = parseInt(props.getProperty("TSK_SEQ_2027") || "0", 10);',
                    "  const next = current + 1;",
                    '  props.setProperty("TSK_SEQ_2027", String(next));',
                    '  return "TSK-2027-" + Utilities.formatString("%03d", next);',
                    "}",
                    "",
                    "function toTitleCase_(val) {",
                    '  return String(val || "")',
                    "    .trim()",
                    "    .toLowerCase()",
                    "    .replace(/\\b\\w/g, function(ch) { return ch.toUpperCase(); });",
                    "}",
                    "",
                    "function processNewTaskSubmission(e) {",
                    "  const lock = LockService.getScriptLock();",
                    "  try {",
                    "    lock.waitLock(25000);",
                    "  } catch (lockErr) {",
                    '    Logger.log("Lock acquisition failed in processNewTaskSubmission: " + lockErr.toString());',
                    "    return;",
                    "  }",
                    "  try {",
                    "    const ss = SpreadsheetApp.getActiveSpreadsheet();",
                    "    const sheet = (e && e.range) ? e.range.getSheet() : (ss.getSheetByName(OPS_CONFIG.SHEET_NAME) || ss.getSheets()[0]);",
                    "    const targetRow = (e && e.range) ? e.range.getRow() : sheet.getLastRow();",
                    "    if (targetRow < 2) return;",
                    "",
                    '    const existingId = String(sheet.getRange(targetRow, 2).getValue() || "").trim();',
                    "    const taskId = existingId || getNextTaskId_();",
                    "    const reporter = toTitleCase_(sheet.getRange(targetRow, 3).getValue());",
                    "    const location = toTitleCase_(sheet.getRange(targetRow, 4).getValue());",
                    "    const category = toTitleCase_(sheet.getRange(targetRow, 5).getValue());",
                    '    const priority = String(sheet.getRange(targetRow, 6).getValue() || "Normal").trim();',
                    '    const description = String(sheet.getRange(targetRow, 7).getValue() || "").trim();',
                    "",
                    "    sheet.getRange(targetRow, 2).setValue(taskId);",
                    "    sheet.getRange(targetRow, 3).setValue(reporter);",
                    "    sheet.getRange(targetRow, 4).setValue(location);",
                    "    sheet.getRange(targetRow, 5).setValue(category);",
                    "    sheet.getRange(targetRow, 7).setValue(description);",
                    "    if (!sheet.getRange(targetRow, 8).getValue()) {",
                    '      sheet.getRange(targetRow, 8).setValue("OPEN");',
                    "    }",
                    '    const isUrgent = priority.toLowerCase().includes("urgent") || priority.toLowerCase().includes("critical");',
                    "    if (isUrgent) {",
                    '      sheet.getRange(targetRow, 1, 1, 9).setBackground("#FEE2E2");',
                    "    }",
                    "    SpreadsheetApp.flush();",
                    "",
                    "    if (isUrgent) {",
                    "      // Gmail daily quota safeguard: 100/day free @gmail.com; 1,500/day Google Workspace",
                    "      if (MailApp.getRemainingDailyQuota() < 1) {",
                    '        Logger.log("Daily MailApp quota exhausted; Urgent alert deferred for " + taskId);',
                    "        return;",
                    "      }",
                    '      const recipient = getDispatchEmail_();',
                    '      const subject = "[URGENT FIELD HAZARD] " + taskId + " — " + location;',
                    '      const body = "Priority Alert (" + priority + ")\\n" +',
                    '        "Task ID: " + taskId + "\\n" +',
                    '        "Location: " + location + "\\n" +',
                    '        "Category: " + category + "\\n" +',
                    '        "Reported By: " + reporter + "\\n" +',
                    '        "Fault Summary: " + description + "\\n\\n" +',
                    '        "Dispatch an engineering officer immediately via Task_Database.";',
                    "      MailApp.sendEmail(recipient, subject, body);",
                    "    }",
                    "  } catch (err) {",
                    '    Logger.log("Execution error in processNewTaskSubmission: " + err.toString());',
                    "  } finally {",
                    "    lock.releaseLock();",
                    "  }",
                    "}",
                ]
            elif "sendSimpleEmailAlert.gs" in title:
                b["lines"] = [
                    "/**",
                    " * Snippet 10.4: Quota-Guarded Installable Hazard Alert (sendSimpleEmailAlert)",
                    " * Note: Bind via Triggers -> On form submit (never simple onEdit).",
                    " * Set Script Property ENGINEER_DISPATCH_EMAIL or update ALERT_CONFIG.",
                    " */",
                    "const ALERT_CONFIG = {",
                    '  DEFAULT_DISPATCH_EMAIL: "facilities-dispatch@institution.org"',
                    "};",
                    "",
                    "function escapeReplacement_(val) {",
                    '  return String(val == null ? "" : val).replace(/\\$/g, "$$$$");',
                    "}",
                    "",
                    "function sendSimpleEmailAlert(e) {",
                    "  const lock = LockService.getScriptLock();",
                    "  try {",
                    "    lock.waitLock(25000);",
                    "  } catch (err) {",
                    '    Logger.log("Lock failed in sendSimpleEmailAlert: " + err.toString());',
                    "    return;",
                    "  }",
                    "  try {",
                    "    const sheet = (e && e.range) ? e.range.getSheet() : SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();",
                    "    const row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();",
                    "    if (row < 2) return;",
                    "",
                    '    const priority = String(sheet.getRange(row, 6).getValue() || "").trim();',
                    "    if (!/urgent|critical/i.test(priority)) return;",
                    "    if (MailApp.getRemainingDailyQuota() < 1) {",
                    '      Logger.log("MailApp daily quota exhausted (100/day free Gmail; 1,500/day Workspace).");',
                    "      return;",
                    "    }",
                    "",
                    "    const props = PropertiesService.getScriptProperties();",
                    '    const recipient = props.getProperty("ENGINEER_DISPATCH_EMAIL") || ALERT_CONFIG.DEFAULT_DISPATCH_EMAIL;',
                    '    const seq = parseInt(props.getProperty("TSK_SEQ_2027") || "0", 10) + 1;',
                    '    props.setProperty("TSK_SEQ_2027", String(seq));',
                    '    const taskId = "TSK-2027-" + Utilities.formatString("%03d", seq);',
                    "    sheet.getRange(row, 2).setValue(taskId);",
                    "    SpreadsheetApp.flush();",
                    "",
                    '    MailApp.sendEmail(recipient, "URGENT: " + taskId, "Inspect row " + row + " immediately.");',
                    "  } catch (error) {",
                    '    Logger.log("Execution error in sendSimpleEmailAlert: " + error.toString());',
                    "  } finally {",
                    "    lock.releaseLock();",
                    "  }",
                    "}",
                ]

    ch3[:] = [b for b in ch3 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))]
    s7_ch3 = find_block_by_heading(ch3, "7. AIT Implementation Lab:")
    if s7_ch3 is not None:
        ch3.insert(s7_ch3 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["3"] = ch3

    # ==================================================================
    # 2. CHAPTER 4 REVISIONS
    # ==================================================================
    ch4 = sweep_text_hygiene(data["chapters"]["4"])

    for b in ch4:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            t = t.replace(
                "exposing the institution to a $16,129 USD data-privacy lawsuit under the Nigeria Data Protection Act, 2023",
                "exposing the institution to a $25,000 USD statutory data-privacy penalty and litigation risk under ISO/IEC 27001:2022, GDPR, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
            )
            t = t.replace(
                "costing hundreds of thousands of Naira per sitting",
                "costing thousands of dollars (USD) per sitting",
            )
            t = t.replace("$16,129 USD", "$25,000 USD")
            if "under the Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "under the Nigeria Data Protection Act, 2023",
                    "under ISO/IEC 27001:2022, GDPR, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "and the Nigeria Data Protection Act, 2023" in t and "GDPR" not in t:
                t = t.replace(
                    "and the Nigeria Data Protection Act, 2023",
                    "GDPR, FERPA, HIPAA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if t.startswith("Background: Crescentia University"):
                t = (
                    "Opening Scene: At 4:50 PM after a three-hour Academic Senate sitting, Dr. Ngozi Eze—Academic Senate "
                    "Secretary at Crescentia University (a composite profile of a public university serving 28,000 students "
                    "and 1,400 academic staff)—watched four messengers wheel noisy trolleys piled with 120 three-inch "
                    "printed Senate binders down the Registry corridor. Earlier that afternoon, a confidential disciplinary "
                    "appendix emailed as an unprotected PDF had surfaced in student group chats—and twenty-four Senate "
                    "resolutions from two months ago still sat unexecuted inside a static Word folder.\n\n"
                    "Context & Challenge: Convening its 120-member Senate monthly to ratify exam results, curricula, and "
                    "regulations, Crescentia University suffered three acute governance bottlenecks: (1) Senate minutes "
                    "averaged 19 working days to draft, clear, and circulate; (2) unencrypted email PDFs leaked repeatedly "
                    "outside panels; and (3) 38% of passed Senate resolutions went unexecuted over two years for lack of an "
                    "action ledger—costing the university $25,000 USD per year in wasted printing, courier dispatch, and "
                    "repeat committee sittings.\n\n"
                    "Intervention: Dr. Eze's Secretariat deployed the complete AGATS pipeline at $0.00 USD software cost: "
                    "central USB boundary microphones captured crisp session audio; local Whisper transcribed sessions offline; "
                    "constrained Gemini prompts drafted neutral third-person minutes within two hours under officer HITL review; "
                    "board packs moved into zero-trust Google Drive vaults with download/print disabled; and AGATS_Console.gs "
                    "+ Sidebar.html issued atomic ACT-1001 PDF Action Mandates. Draft turnaround dropped from 19 days to "
                    "24 hours, leaks hit zero, unfulfilled resolutions fell from 38% to 2%, and Crescentia verified $25,000 USD "
                    "in annual savings (Table 4.5)."
                )
            b["text"] = t
        elif bt == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace("Confidential Naira Settlement or Fraud Sums", "Confidential Settlement or Fraud Sums (USD $)")
                ln = ln.replace("Names/NIN →", "Names / Government IDs →")
                new_lns.append(ln)
            b["lines"] = new_lns
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("$226 USD+", "$250 USD+")
                    val = val.replace("$29,032 USD", "$30,000 USD")
                    r[ci] = val
        elif bt == "code":
            title = b.get("title", "")
            if "AGATS_Console.gs" in title:
                b["lines"] = [
                    "/**",
                    " * =========================================================================",
                    " * CHAPTER 4: AGATS GOVERNANCE ACTION CONSOLE (BACKEND ENGINE)",
                    " * File: AGATS_Console.gs (Paired with standalone Sidebar.html)",
                    " * Author: Christopher O. Edeyoe (2027 Edition)",
                    " * PDF Note: Implements native DocumentApp + DriveApp PDF creation;",
                    " * compatible with generateNativePdfFallback_() from Chapter 0.",
                    " * =========================================================================",
                    " */",
                    "const AGATS_CONFIG = {",
                    '  TEMPLATE_DOC_ID: "YOUR_ACTION_TEMPLATE_DOC_ID_HERE",',
                    '  GENERATED_FOLDER_ID: "YOUR_04_GENERATED_DOCUMENTS_ID_HERE"',
                    "};",
                    "",
                    "/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */",
                    "function escapeReplacement_(val) {",
                    '  return String(val == null ? "" : val).replace(/\\$/g, "$$$$");',
                    "}",
                    "",
                    "function onOpen() {",
                    "  SpreadsheetApp.getUi()",
                    '    .createMenu("AGATS Governance")',
                    '    .addItem("Open Action Console", "showSidebar")',
                    "    .addSeparator()",
                    '    .addItem("Process Selected Row Direct", "processCurrentRow")',
                    "    .addToUi();",
                    "}",
                    "",
                    "/** Loads standalone Sidebar.html via HtmlService (Full-Stack Apps Script Bridge). */",
                    "function showSidebar() {",
                    '  const htmlOutput = HtmlService.createHtmlOutputFromFile("Sidebar")',
                    '    .setTitle("AGATS Control Console")',
                    "    .setWidth(350);",
                    "  SpreadsheetApp.getUi().showSidebar(htmlOutput);",
                    "}",
                    "",
                    "function getNextSequence_(key, startAt) {",
                    "  const props = PropertiesService.getScriptProperties();",
                    "  const current = parseInt(props.getProperty(key) || String(startAt - 1), 10);",
                    "  const next = current + 1;",
                    "  props.setProperty(key, String(next));",
                    "  return next;",
                    "}",
                    "",
                    "function processCurrentRow() {",
                    "  const lock = LockService.getScriptLock();",
                    "  try {",
                    "    lock.waitLock(25000);",
                    "  } catch (e) {",
                    '    Logger.log("Lock failed in processCurrentRow: " + e.toString());',
                    '    return { success: false, message: "Another dispatch is currently running. Please retry shortly." };',
                    "  }",
                    "  try {",
                    '    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Action_Tracker");',
                    '    if (!sheet) return { success: false, message: "Sheet \'Action_Tracker\' not found." };',
                    "    const activeRow = sheet.getActiveCell().getRow();",
                    '    if (activeRow < 2) return { success: false, message: "Select a valid data row (Row 2 or higher)." };',
                    "",
                    '    const existingId = String(sheet.getRange(activeRow, 1).getValue() || "").trim();',
                    '    const taskId = existingId || ("ACT-" + getNextSequence_("AGATS_TASK_SEQ_2027", 1001));',
                    '    const committee = String(sheet.getRange(activeRow, 2).getValue() || "").trim();',
                    '    const decision = String(sheet.getRange(activeRow, 3).getValue() || "").trim();',
                    '    const officer = String(sheet.getRange(activeRow, 4).getValue() || "").trim();',
                    '    const email = String(sheet.getRange(activeRow, 5).getValue() || "").trim();',
                    "    const rawDeadline = sheet.getRange(activeRow, 6).getValue();",
                    "    const deadline = rawDeadline instanceof Date",
                    '      ? Utilities.formatDate(rawDeadline, Session.getScriptTimeZone(), "yyyy-MM-dd")',
                    '      : String(rawDeadline || "").trim();',
                    '    const status = String(sheet.getRange(activeRow, 7).getValue() || "Pending").trim();',
                    "",
                    "    if (!email || !committee || !decision) {",
                    '      return { success: false, message: "Missing Committee Name, Decision, or Officer Email in selected row." };',
                    "    }",
                    "    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {",
                    '      return { success: false, message: "Invalid Officer Email address format: " + email };',
                    "    }",
                    "    if (MailApp.getRemainingDailyQuota() < 1) {",
                    '      return { success: false, message: "Daily email quota exhausted (100/day free Gmail; 1,500/day Workspace)." };',
                    "    }",
                    "",
                    "    sheet.getRange(activeRow, 1).setValue(taskId);",
                    "    SpreadsheetApp.flush();",
                    "",
                    "    const props = PropertiesService.getScriptProperties();",
                    '    const templateId = props.getProperty("AGATS_TEMPLATE_DOC_ID") || AGATS_CONFIG.TEMPLATE_DOC_ID;',
                    '    const folderId = props.getProperty("AGATS_GENERATED_FOLDER_ID") || AGATS_CONFIG.GENERATED_FOLDER_ID;',
                    "    const templateFile = DriveApp.getFileById(templateId);",
                    "    const outputFolder = folderId ? DriveApp.getFolderById(folderId) : DriveApp.getRootFolder();",
                    '    const copiedFile = templateFile.makeCopy("Action Mandate - " + taskId + " - " + officer, outputFolder);',
                    "    const doc = DocumentApp.openById(copiedFile.getId());",
                    "    const body = doc.getBody();",
                    '    const dispatchDate = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");',
                    "",
                    '    body.replaceText("<<Dispatch_Date>>", escapeReplacement_(dispatchDate));',
                    '    body.replaceText("<<Task_ID>>", escapeReplacement_(taskId));',
                    '    body.replaceText("<<Assigned_Officer>>", escapeReplacement_(officer));',
                    '    body.replaceText("<<Officer_Email>>", escapeReplacement_(email));',
                    '    body.replaceText("<<Committee_Name>>", escapeReplacement_(committee));',
                    '    body.replaceText("<<Decision_Motion>>", escapeReplacement_(decision));',
                    '    body.replaceText("<<Target_Deadline>>", escapeReplacement_(deadline));',
                    '    body.replaceText("<<Action_Status>>", escapeReplacement_(status));',
                    "    doc.saveAndClose();",
                    "",
                    '    const pdfBlob = copiedFile.getAs("application/pdf");',
                    '    const pdfFile = outputFolder.createFile(pdfBlob).setName("Action Mandate - " + taskId + ".pdf");',
                    "    copiedFile.setTrashed(true);",
                    "",
                    "    const pdfUrl = pdfFile.getUrl();",
                    '    const timeStamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");',
                    "    sheet.getRange(activeRow, 8).setValue(pdfUrl);",
                    "    sheet.getRange(activeRow, 9).setValue(timeStamp);",
                    "    SpreadsheetApp.flush();",
                    "",
                    '    const emailSubject = "OFFICIAL DIRECTIVE: Action Mandate [" + taskId + "] - " + committee;',
                    '    const emailBody = "Dear " + officer + ",\\n\\n" +',
                    '      "Please find attached your official Action Mandate Directive (PDF) adopted by " + committee + ".\\n\\n" +',
                    '      "Summary Details:\\n- Task Reference: " + taskId + "\\n- Target Deadline: " + deadline + "\\n\\n" +',
                    '      "Yours sincerely,\\nGovernance Secretariat";',
                    "    GmailApp.sendEmail(email, emailSubject, emailBody, {",
                    "      attachments: [pdfFile.getAs(MimeType.PDF)],",
                    '      name: "Governance Secretariat Automation"',
                    "    });",
                    '    return { success: true, message: "Successfully dispatched " + taskId + " to " + email };',
                    "  } catch (error) {",
                    '    Logger.log("Execution error in processCurrentRow: " + error.toString());',
                    '    return { success: false, message: "Execution Error: " + error.toString() };',
                    "  } finally {",
                    "    lock.releaseLock();",
                    "  }",
                    "}",
                ]
            elif "Sidebar.html" in title:
                b["lines"] = [
                    "<!DOCTYPE html>",
                    "<html>",
                    "  <head>",
                    '    <base target="_top">',
                    "    <style>",
                    "      :root { --primary: #0F2942; --hover: #1a3d5c; --bg: #f8f9fa; --text: #1c1917; --border: #dadce0; }",
                    "      body { font-family: Arial, sans-serif; background-color: var(--bg); color: var(--text); margin: 0; padding: 16px; }",
                    "      .brand-header { display: flex; align-items: center; padding-bottom: 12px; border-bottom: 2px solid var(--primary); margin-bottom: 16px; }",
                    "      .brand-title { font-size: 14px; font-weight: 700; color: var(--primary); letter-spacing: 0.04em; }",
                    "      .card { background: #ffffff; border: 1px solid var(--border); border-radius: 6px; padding: 14px; margin-bottom: 14px; }",
                    "      label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 8px; color: #334155; }",
                    "      button { width: 100%; padding: 11px; background-color: var(--primary); color: #ffffff; font-weight: 600; border: none; border-radius: 4px; cursor: pointer; }",
                    "      button:hover { background-color: var(--hover); }",
                    "      #status { font-size: 12px; padding: 10px; border-radius: 4px; display: none; margin-top: 10px; }",
                    "      .success { background-color: #e6f4ea; color: #137333; border: 1px solid #ceedd5; }",
                    "      .error { background-color: #fce8e6; color: #c5221f; border: 1px solid #f5c2c7; }",
                    "    </style>",
                    "  </head>",
                    "  <body>",
                    '    <div class="brand-header"><div class="brand-title">AGATS GOVERNANCE CONSOLE (2027)</div></div>',
                    '    <div class="card">',
                    '      <p style="font-size: 12.5px; margin-top: 0;">Select an action row in <strong>Action_Tracker</strong>, verify the officer email, and confirm before dispatching.</p>',
                    '      <label><input type="checkbox" id="frictionGate"> Friction Gate: I have verified owner email and deadline accuracy.</label>',
                    '      <button onclick="dispatchSelected()">Dispatch Selected Mandate (PDF)</button>',
                    "    </div>",
                    '    <div id="status"></div>',
                    "    <script>",
                    "      function dispatchSelected() {",
                    '        const gate = document.getElementById("frictionGate");',
                    '        const statusDiv = document.getElementById("status");',
                    '        statusDiv.style.display = "block";',
                    "        if (!gate.checked) {",
                    '          statusDiv.className = "error";',
                    '          statusDiv.textContent = "Friction Gate Check: Tick the verification box before dispatching.";',
                    "          return;",
                    "        }",
                    '        statusDiv.className = "";',
                    '        statusDiv.textContent = "Processing document merge and dispatch...";',
                    "        google.script.run",
                    "          .withSuccessHandler(function(res) {",
                    '            statusDiv.className = res.success ? "success" : "error";',
                    "            statusDiv.textContent = res.message;",
                    "          })",
                    "          .withFailureHandler(function(err) {",
                    '            statusDiv.className = "error";',
                    '            statusDiv.textContent = "Error: " + (err.message || err);',
                    "          })",
                    "          .processCurrentRow();",
                    "      }",
                    "    </script>",
                    "  </body>",
                    "</html>",
                ]

    ch4[:] = [b for b in ch4 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))]
    s7_ch4 = find_block_by_heading(ch4, "7. AIT Implementation Lab:")
    if s7_ch4 is not None:
        ch4.insert(s7_ch4 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["4"] = ch4

    # ==================================================================
    # 3. CHAPTER 5 REVISIONS
    # ==================================================================
    ch5 = sweep_text_hygiene(data["chapters"]["5"])

    for b in ch5:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            t = t.replace("$3,097 USD", "$3,000 USD")
            t = t.replace("$20,645 USD", "$20,000 USD")
            t = t.replace("$2,323 USD", "$2,500 USD")
            t = t.replace(
                "including PII redaction rules under NDPA 2023",
                "including PII redaction rules under ISO/IEC 27001:2022, ISO/IEC 42001:2023, GDPR, FERPA, POPIA, and NDPA 2023",
            )
            if t.startswith("Setting: The Central Secretariat of Savannah State University"):
                t = (
                    "Opening Scene: At 8:10 AM on a Monday morning, Beatrice Adeyemi—Chief Registry Officer at Savannah "
                    "State University (a composite profile of a public university supporting 12 faculties, 45 academic "
                    "departments, and 1,200 administrative and technical staff)—found a physical dispatch jacket lying "
                    "unattended on a corridor bench beside the Registry mailroom. Inside was an unsealed confidential "
                    "disciplinary brief bearing staff signatures and salary details, while urgent policy circulars waited "
                    "two weeks to reach outlying faculties.\n\n"
                    "Context & Challenge: Across Savannah State University, all circulars, Senate minutes, procurement memos, "
                    "and investigative briefs moved through manual Word files and physical dispatch jackets. An internal audit "
                    "revealed that official circulars took an average of 11 business days to issue, Senate minutes took 21 days "
                    "to clear and index, 14 unauthorised access/leak incidents occurred per quarter on shared folders, and "
                    "annual printing, stationery, and courier expenditure exceeded $30,000 USD.\n\n"
                    "Intervention: Partnering with the Registrar, Beatrice deployed the four-pillar Chapter 5 modernisation "
                    "programme at $0.00 USD software licensing cost: (1) standardised Google Docs templates for all nine "
                    "administrative document genres; (2) replaced manual typing with Digital_Correspondence_Engine.gs and "
                    "BLUF Web Portal intake; (3) trained 80 secretaries and committee clerks in Gemini C-P-R-O prompt "
                    "engineering under the 4-Gate Privacy Shield; and (4) partitioned Google Drive repositories into four "
                    "tiered security subfolders with named-user permissions and expiring links. Circular turnaround dropped "
                    "from 11 days to 4 hours (-95.4%), Senate minutes compressed from 21 days to 48 hours, leaks hit zero, "
                    "and annual savings exceeded $30,000 USD (Table 5.4)."
                )
            b["text"] = t
        elif bt == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace("[$XXX USD / ₦XXX,XXX]", "[$XXX USD]")
                ln = ln.replace("Exact Naira Compensation or Settlement Sums", "Exact Compensation or Settlement Sums (USD $)")
                ln = ln.replace("Names/NIN →", "Names / Government IDs →")
                ln = ln.replace(
                    "Enforce the Principle of Least Privilege (ISO/IEC 27001:2022 & NDPA 2023)",
                    "Enforce the Principle of Least Privilege (ISO/IEC 27001:2022, GDPR, HIPAA, FERPA, POPIA & NDPA 2023)",
                )
                new_lns.append(ln)
            b["lines"] = new_lns
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("$11,935 USD stationery/courier", "$30,000 USD/yr stationery & courier")
                    val = val.replace("$11,935 USD/yr stationery/courier cost.", "$30,000 USD/yr stationery & courier cost.")
                    val = val.replace("100% ISO/IEC 27001 & NDPA alignment", "100% ISO 27001, GDPR, FERPA & NDPA parity")
                    r[ci] = val
        elif bt == "code":
            title = b.get("title", "")
            if "C-P-R-O PROMPT ARCHITECTURES" in title or "EXECUTIVE BRIEFING NOTE" in title:
                new_lines = []
                for ln in b["lines"]:
                    ln = ln.replace("$5,484 USD equiv. (₦8,500,000; 16 weeks)", "$5,500 USD (16 weeks; localised in Table BM.4)")
                    ln = ln.replace("$3,097 USD equiv. (₦4,800,000; 4 weeks)", "$3,000 USD (4 weeks; localised in Table BM.4)")
                    ln = ln.replace("$5,484 USD equiv. (₦8,500,000)", "$5,500 USD")
                    ln = ln.replace("$3,097 USD equiv. (₦4,800,000)", "$3,000 USD")
                    ln = ln.replace("ISO/IEC 27001:2022 and NDPA 2023", "ISO/IEC 27001:2022, GDPR, POPIA, and NDPA 2023")
                    for bad, good in FUSED_WORD_REPLACEMENTS.items():
                        ln = ln.replace(bad, good)
                    new_lines.append(ln)
                b["lines"] = new_lines
            elif "Digital_Correspondence_Engine.gs" in title:
                b["lines"] = [
                    "/**",
                    " * AIT DIGITAL CORRESPONDENCE ENGINE (2027 EDITION)",
                    " * Production-ready Google Apps Script solution with LockService concurrency",
                    " * control, classification-based folder routing, SpreadsheetApp.flush(),",
                    " * Script Properties ID persistence, and XSS-safe feedback.",
                    " */",
                    "const CONFIG = {",
                    "  SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID_HERE',",
                    "  TEMPLATE_DOC_ID: 'YOUR_TEMPLATE_DOC_ID_HERE',",
                    "  FOLDERS: {",
                    "    PUBLIC: 'YOUR_PUBLIC_FOLDER_ID_HERE',",
                    "    INTERNAL: 'YOUR_INTERNAL_FOLDER_ID_HERE',",
                    "    OFFICIAL: 'YOUR_OFFICIAL_FOLDER_ID_HERE',",
                    "    CONFIDENTIAL: 'YOUR_CONFIDENTIAL_FOLDER_ID_HERE',",
                    "    DEFAULT: 'YOUR_INTERNAL_FOLDER_ID_HERE'",
                    "  }",
                    "};",
                    "",
                    "/**",
                    " * Escapes $ characters so DocumentApp.Body.replaceText() never misinterprets",
                    " * currency figures ($5,000, $100) as regex capture-group backreferences.",
                    " */",
                    "function escapeReplacement_(val) {",
                    "  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');",
                    "}",
                    "",
                    "function resolveDestinationFolder(classification, docType) {",
                    "  const props = PropertiesService.getScriptProperties();",
                    "  const cls = String(classification || '').toUpperCase().trim();",
                    "  const type = String(docType || '').toUpperCase().trim();",
                    "  if (cls === 'CONFIDENTIAL' || cls === 'RESTRICTED') {",
                    "    return props.getProperty('FOLDER_CONFIDENTIAL') || CONFIG.FOLDERS.CONFIDENTIAL;",
                    "  }",
                    "  if (cls === 'PUBLIC') {",
                    "    return props.getProperty('FOLDER_PUBLIC') || CONFIG.FOLDERS.PUBLIC;",
                    "  }",
                    "  if (type === 'OFFICIAL LETTER') {",
                    "    return props.getProperty('FOLDER_OFFICIAL') || CONFIG.FOLDERS.OFFICIAL;",
                    "  }",
                    "  return props.getProperty('FOLDER_INTERNAL') || CONFIG.FOLDERS.INTERNAL || CONFIG.FOLDERS.DEFAULT;",
                    "}",
                    "",
                    "function doGet() {",
                    "  return HtmlService.createHtmlOutput(getWebAppHtml())",
                    "    .setTitle('AIT Digital Correspondence Portal')",
                    "    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);",
                    "}",
                    "",
                    "function getNextCorrespondenceSeq_(year) {",
                    "  const props = PropertiesService.getScriptProperties();",
                    "  const propKey = 'CORR_REF_SEQ_' + year;",
                    "  const current = parseInt(props.getProperty(propKey) || '100', 10);",
                    "  const next = current + 1;",
                    "  props.setProperty(propKey, String(next));",
                    "  return ('0000' + next).slice(-4);",
                    "}",
                    "",
                    "function processCorrespondence(formData) {",
                    "  const lock = LockService.getScriptLock();",
                    "  try {",
                    "    lock.waitLock(30000);",
                    "  } catch (e) {",
                    "    Logger.log('Lock acquisition failed in processCorrespondence: ' + e.toString());",
                    "    return { success: false, error: 'System busy. Please retry in a few seconds.' };",
                    "  }",
                    "  try {",
                    "    const props = PropertiesService.getScriptProperties();",
                    "    const ssId = props.getProperty('CORR_SPREADSHEET_ID') || CONFIG.SPREADSHEET_ID;",
                    "    const templateId = props.getProperty('CORR_TEMPLATE_DOC_ID') || CONFIG.TEMPLATE_DOC_ID;",
                    "    const ss = SpreadsheetApp.openById(ssId);",
                    "    const sheet = ss.getSheetByName('Correspondence_Log') || ss.getSheets()[0];",
                    "    const timestamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');",
                    "    const year = new Date().getFullYear();",
                    "    const seqCode = getNextCorrespondenceSeq_(year);",
                    "    const refNumber = (formData.refNumber && formData.refNumber.trim())",
                    "      ? formData.refNumber.trim()",
                    "      : 'AIT/MEMO/' + year + '/' + seqCode;",
                    "",
                    "    sheet.appendRow([",
                    "      timestamp,",
                    "      refNumber,",
                    "      formData.docType,",
                    "      formData.sender,",
                    "      formData.recipient,",
                    "      formData.subject,",
                    "      formData.content,",
                    "      formData.classification,",
                    "      formData.actionRequired,",
                    "      '',",
                    "      '',",
                    "      'Processing'",
                    "    ]);",
                    "    SpreadsheetApp.flush();",
                    "",
                    "    const lastRow = sheet.getLastRow();",
                    "    const targetFolderId = resolveDestinationFolder(formData.classification, formData.docType);",
                    "    const templateFile = DriveApp.getFileById(templateId);",
                    "    const targetFolder = DriveApp.getFolderById(targetFolderId);",
                    "    const safeTitle = formData.docType + '_' + refNumber.replace(/\\//g, '-') + '_' + formData.subject;",
                    "    const newDocFile = templateFile.makeCopy(safeTitle, targetFolder);",
                    "    const newDoc = DocumentApp.openById(newDocFile.getId());",
                    "    const body = newDoc.getBody();",
                    "",
                    "    body.replaceText('<<Reference_Number>>', escapeReplacement_(refNumber));",
                    "    body.replaceText('<<Timestamp>>', escapeReplacement_(timestamp));",
                    "    body.replaceText('<<Classification>>', escapeReplacement_(String(formData.classification).toUpperCase()));",
                    "    body.replaceText('<<Recipient_Name>>', escapeReplacement_(formData.recipient));",
                    "    body.replaceText('<<Sender_Name>>', escapeReplacement_(formData.sender));",
                    "    body.replaceText('<<Subject_Heading>>', escapeReplacement_(formData.subject));",
                    "    body.replaceText('<<Core_Content>>', escapeReplacement_(formData.content));",
                    "    body.replaceText('<<Action_Required>>', escapeReplacement_(formData.actionRequired));",
                    "    newDoc.saveAndClose();",
                    "",
                    "    const pdfBlob = newDocFile.getAs('application/pdf');",
                    "    const pdfFile = targetFolder.createFile(pdfBlob).setName(safeTitle + '.pdf');",
                    "    sheet.getRange(lastRow, 10).setValue(newDocFile.getUrl());",
                    "    sheet.getRange(lastRow, 11).setValue(pdfFile.getUrl());",
                    "    sheet.getRange(lastRow, 12).setValue('Completed');",
                    "    SpreadsheetApp.flush();",
                    "",
                    "    return { success: true, refNumber: refNumber, pdfUrl: pdfFile.getUrl(), docUrl: newDocFile.getUrl() };",
                    "  } catch (error) {",
                    "    Logger.log('Execution error in processCorrespondence: ' + error.toString());",
                    "    return { success: false, error: error.toString() };",
                    "  } finally {",
                    "    lock.releaseLock();",
                    "  }",
                    "}",
                    "",
                    "function onGoogleFormSubmit(e) {",
                    "  try {",
                    "    if (!e || !e.namedValues) return;",
                    "    const nv = e.namedValues;",
                    "    const formData = {",
                    "      docType: (nv['Document Type'] || ['Internal Memo'])[0],",
                    "      refNumber: '',",
                    "      sender: (nv['Sender Name & Title'] || [''])[0],",
                    "      recipient: (nv['Recipient Name & Title'] || [''])[0],",
                    "      classification: (nv['Security Classification'] || ['Internal'])[0],",
                    "      subject: (nv['Subject Heading'] || [''])[0],",
                    "      actionRequired: (nv['Action Required'] || [''])[0],",
                    "      content: (nv['Core Content'] || [''])[0]",
                    "    };",
                    "    processCorrespondence(formData);",
                    "  } catch (err) {",
                    "    Logger.log('Form trigger error in onGoogleFormSubmit: ' + err.toString());",
                    "  }",
                    "}",
                    "",
                    "function getWebAppHtml() {",
                    "  return `<!DOCTYPE html>",
                    "  <html>",
                    "    <head>",
                    '      <base target="_top">',
                    "      <style>",
                    "        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f9; color: #1e293b; margin: 0; padding: 20px; }",
                    "        .container { max-width: 700px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px; border-top: 6px solid #0F2942; }",
                    "        h2 { color: #0F2942; margin-top: 0; font-size: 22px; border-bottom: 2px solid #eef2f5; padding-bottom: 10px; }",
                    "        .form-group { margin-bottom: 16px; }",
                    "        label { display: block; font-weight: 600; margin-bottom: 6px; color: #0F2942; font-size: 13.5px; }",
                    '        input[type="text"], select, textarea { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 4px; box-sizing: border-box; font-size: 14px; }',
                    "        textarea { height: 110px; resize: vertical; }",
                    "        button { background-color: #0F2942; color: #ffffff; padding: 12px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 15px; font-weight: bold; width: 100%; }",
                    "        #status { margin-top: 20px; padding: 15px; border-radius: 4px; display: none; font-size: 14px; }",
                    "        .success { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }",
                    "        .error { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }",
                    "        .btn-link { display: inline-block; margin-top: 10px; padding: 8px 14px; background-color: #15803d; color: #ffffff; text-decoration: none; border-radius: 4px; font-size: 13.5px; font-weight: 600; }",
                    "      </style>",
                    "    </head>",
                    "    <body>",
                    '      <div class="container">',
                    "        <h2>AIT Digital Correspondence Portal</h2>",
                    '        <form id="correspondenceForm">',
                    '          <div class="form-group">',
                    "            <label>Document Type:</label>",
                    '            <select id="docType">',
                    '              <option value="Internal Memo">Internal Memo</option>',
                    '              <option value="Official Letter">Official Letter</option>',
                    '              <option value="Executive Brief">Executive Brief</option>',
                    '              <option value="Administrative Circular">Administrative Circular</option>',
                    "            </select>",
                    "          </div>",
                    '          <div class="form-group">',
                    "            <label>Reference Number (Optional):</label>",
                    '            <input type="text" id="refNumber" placeholder="e.g. AIT/MEMO/2027/088">',
                    "          </div>",
                    '          <div class="form-group"><label>Sender (Name &amp; Title):</label><input type="text" id="sender" required></div>',
                    '          <div class="form-group"><label>Recipient (Name &amp; Title):</label><input type="text" id="recipient" required></div>',
                    '          <div class="form-group">',
                    "            <label>Security Classification:</label>",
                    '            <select id="classification">',
                    '              <option value="Internal">Internal</option>',
                    '              <option value="Public">Public</option>',
                    '              <option value="Confidential">Confidential</option>',
                    '              <option value="Restricted">Restricted</option>',
                    "            </select>",
                    "          </div>",
                    '          <div class="form-group"><label>Subject Heading:</label><input type="text" id="subject" required></div>',
                    '          <div class="form-group"><label>Action Required (BLUF):</label><input type="text" id="actionRequired" required></div>',
                    '          <div class="form-group"><label>Core Content:</label><textarea id="content" required></textarea></div>',
                    '          <button type="button" onclick="submitForm()">Generate &amp; Dispatch Document</button>',
                    "        </form>",
                    '        <div id="status"></div>',
                    "      </div>",
                    "      <script>",
                    "        function escapeClientHtml(text) {",
                    "          var div = document.createElement('div');",
                    "          div.appendChild(document.createTextNode(text));",
                    "          return div.innerHTML;",
                    "        }",
                    "        function submitForm() {",
                    "          var statusDiv = document.getElementById('status');",
                    "          statusDiv.style.display = 'block';",
                    "          statusDiv.className = '';",
                    "          statusDiv.textContent = 'Generating document and applying security tags...';",
                    "          var formData = {",
                    "            docType: document.getElementById('docType').value,",
                    "            refNumber: document.getElementById('refNumber').value,",
                    "            sender: document.getElementById('sender').value,",
                    "            recipient: document.getElementById('recipient').value,",
                    "            classification: document.getElementById('classification').value,",
                    "            subject: document.getElementById('subject').value,",
                    "            actionRequired: document.getElementById('actionRequired').value,",
                    "            content: document.getElementById('content').value",
                    "          };",
                    "          google.script.run",
                    "            .withSuccessHandler(function(response) {",
                    "              if (response.success) {",
                    "                statusDiv.className = 'success';",
                    "                statusDiv.innerHTML = '<strong>Success!</strong> Reference: ' + escapeClientHtml(response.refNumber) + '<br><a href=\"' + encodeURI(response.pdfUrl) + '\" target=\"_blank\" class=\"btn-link\">Open Secured PDF</a>';",
                    "                document.getElementById('correspondenceForm').reset();",
                    "              } else {",
                    "                statusDiv.className = 'error';",
                    "                statusDiv.innerHTML = '<strong>Error:</strong> ' + escapeClientHtml(response.error);",
                    "              }",
                    "            })",
                    "            .withFailureHandler(function(err) {",
                    "              statusDiv.className = 'error';",
                    "              statusDiv.innerHTML = '<strong>System Error:</strong> ' + escapeClientHtml(err.message || err);",
                    "            })",
                    "            .processCorrespondence(formData);",
                    "        }",
                    "      </script>",
                    "    </body>",
                    "  </html>`;",
                    "}",
                ]

    ch5[:] = [b for b in ch5 if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))]
    s7_ch5 = find_block_by_heading(ch5, "7. AIT Implementation Lab:")
    if s7_ch5 is not None:
        ch5.insert(s7_ch5 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["5"] = ch5

    # ==================================================================
    # 4. VERIFY ALL .gs SCRIPTS + EMBEDDED HTML <script> JS BLOCKS
    # ==================================================================
    gs_verified = 0
    html_js_verified = 0
    for ch_key in [str(i) for i in range(11)]:
        for blk in data["chapters"][ch_key]:
            if blk.get("type") != "code":
                continue
            title = blk.get("title", "")
            code_str = "\n".join(blk.get("lines", []))
            is_html = title.upper().startswith("HTML FILE") or "Sidebar.html" in title
            is_gs = title.upper().startswith("GOOGLE APPS SCRIPT") or (
                ".gs" in title and "AI SYSTEM PROMPT" not in title.upper()
            )
            if is_gs:
                verify_js_vm(code_str, f"Ch{ch_key} '{title}'")
                gs_verified += 1
                if "<script>" in code_str:
                    verify_embedded_html_scripts(code_str, f"Ch{ch_key} '{title}'")
                    html_js_verified += 1
            elif is_html:
                verify_embedded_html_scripts(code_str, f"Ch{ch_key} '{title}'")
                html_js_verified += 1

    with open(BOOK_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    # Export 100% unabridged Batch 2 Markdown (Chapters 3, 4, and 5 verbatim)
    b2_lines = [
        f"# {MAIN_TITLE} — BATCH 2 VERBATIM MANUSCRIPT (CHAPTERS 3–5)",
        f"## {SUBTITLE}",
        f"**Series / Curriculum Subtitle**: {SERIES_SUBTITLE} (Volume 1) · **Edition**: 2027 Edition · **Author**: Christopher O. Edeyoe",
        "",
        "---",
        "",
    ]
    for ch_key in ("3", "4", "5"):
        ch_num = int(ch_key)
        b2_lines.append("---")
        b2_lines.append(
            f"> **CHAPTER {ch_num} STARTER KIT QR ACCESS**: `{CUSTOM_DOMAIN}/kit/ch{ch_num:02d}` "
            f"(Zero Password · Unlocks ONLY Chapter {ch_num} · {PREPRESS_QR_ACTION})"
        )
        b2_lines.append("")
        emit_markdown_blocks(data["chapters"][ch_key], b2_lines)

    BATCH2_MD.parent.mkdir(parents=True, exist_ok=True)
    with open(BATCH2_MD, "w", encoding="utf-8") as f:
        f.write("\n".join(b2_lines))

    # Regenerate full Pre-Press Markdown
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
        f"Batch 2 revisions complete: Ch3={len(ch3)} blocks, Ch4={len(ch4)} blocks, Ch5={len(ch5)} blocks. "
        f"Verified {gs_verified} .gs scripts + {html_js_verified} HTML <script> engines via vm.Script. "
        f"Exported Batch 2 MD ({BATCH2_MD.stat().st_size:,} bytes) & Pre-Press MD ({PREPRESS_MD.stat().st_size:,} bytes)."
    )


if __name__ == "__main__":
    main()
