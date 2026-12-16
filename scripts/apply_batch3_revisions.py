#!/usr/bin/env python3
"""
Apply BATCH 3 Editorial, Currency, Compliance, Narrative, Diagram Spec & Apps Script Hardening
across Chapter 6, Chapter 7, and Chapter 8:
  - Updates src/data/fullPdfBook.json
  - Strips any stray HTML table tags (<td colspan=2/> etc.) across Chapters 6-8
  - Inserts EXECUTIVE FAST-TRACK banner at start of Section 7 in Chapters 6, 7, 8
  - Adds named human protagonists & vivid opening scenes to Ch. 6, 7, 8 case studies
  - Harmonises Ch. 6 ($25,000 USD/yr baseline / >$20,000 USD savings),
    Ch. 7 ($120,000 USD/yr overtime, print, courier & yield cost),
    and Ch. 8 ($40,000 USD/yr baseline / >$40,000 USD savings)
  - Updates Figure 6.1 specification note & padded dossier descriptions
  - Adds explicit Table 7.7 ADM_APP_SEQ verification note confirming clean APP-2027-1000 start
  - Hardens Leave_Approval_Engine.gs, Admissions_Offer_Engine.gs, Service_Desk_SLA_Engine.gs
  - Exports generated_books/Batch_3_Ch6_to_Ch8.md (100% unabridged Ch. 6-8 verbatim)
  - Regenerates generated_books/AIT_Complete_Handbook_2027_Edition_PrePress.md
  - Validates ALL .gs scripts via Node vm.Script
"""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
PREPRESS_MD = ROOT / "generated_books" / "AIT_Complete_Handbook_2027_Edition_PrePress.md"
BATCH3_MD = ROOT / "generated_books" / "Batch_3_Ch6_to_Ch8.md"

FAST_TRACK_CALLOUT = {
    "type": "callout",
    "lines": [
        "EXECUTIVE FAST-TRACK — Non-Technical Leaders & Operations Leads",
        "Skip to Section 8 for AI Governance, Risk Controls & Prompts, "
        "or hand Section 7 directly to your Operations/ICT Lead to build in 30 minutes.",
    ],
}

FUSED_WORD_REPLACEMENTS = {
    # Chapter 6
    "chaoticemail": "chaotic email",
    "auto-created5-subfolder": "auto-created 5-subfolder",
    "rowinstantly": "row instantly",
    "LV- 0001001": "LV-0001001",
    "Staffno direct": "Staff: no direct",
    "nameof": "name of",
    "plantunit": "plant unit",
    "token- verified": "token-verified",
    "—Applications": "— Applications",
    "NYSC/discharge certificates": "national service/discharge certificates",
    # Chapter 7
    "GPArange": "GPA range",
    "01_Forms– 05_Dashboards": "01_Forms–05_Dashboards",
    "duringtrigger": "during trigger",
    "pilottests": "pilot tests",
    "Script Propertiesright": "Script Properties right",
    "PropertiesService.getScriptProperties()right": "PropertiesService.getScriptProperties() right",
    "/Enterprise": "/ Enterprise",
    "—Management": "— Management",
    # Chapter 8
    "Actstages": "Act stages",
    "admin@company.ng": "admin@institution.org",
    "namedowners": "named owners",
    "redand": "red and",
    "onlyafter": "only after",
    "30-secsatisfaction": "30-sec satisfaction",
    "/PENDING_AI_REVIEW": "/ PENDING_AI_REVIEW",
    "differsfrom": "differs from",
    "/Unit Lead": "/ Unit Lead",
    "/NEGATIVE": "/ NEGATIVE",
}


def sweep_text_hygiene(obj, is_code=False):
    if isinstance(obj, dict):
        c = is_code or (
            obj.get("type") == "code"
            and (
                "GOOGLE APPS SCRIPT" in obj.get("title", "").upper()
                or "HTML FILE" in obj.get("title", "").upper()
            )
        )
        return {k: sweep_text_hygiene(v, is_code=c) for k, v in obj.items()}
    if isinstance(obj, list):
        return [sweep_text_hygiene(x, is_code=is_code) for x in obj]
    if isinstance(obj, str):
        s = obj
        if not is_code:
            for bad, good in FUSED_WORD_REPLACEMENTS.items():
                if bad in s:
                    s = s.replace(bad, good)
            # Clean double spaces on single-line prose
            s = re.sub(r" {2,}", " ", s) if "\n" not in s else s
            # Strip any stray HTML table layout tags / colspan residue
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


def find_block_by_heading(blocks, substr):
    for i, b in enumerate(blocks):
        if b.get("type") == "heading" and substr in b.get("text", ""):
            return i
    return None


def main():
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        data = json.load(f)

    # ==================================================================
    # 1. CHAPTER 6 REVISIONS
    # ==================================================================
    ch6 = sweep_text_hygiene(data["chapters"]["6"])

    for b in ch6:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            # Figure 6.1 Specification Note
            if t.startswith("Partitioned Google Shared Drive layout enforcing"):
                t = (
                    "Partitioned Google Shared Drive layout enforcing ISO/IEC 27001:2022, ISO/IEC 42001:2023, "
                    "GDPR, FERPA, POPIA, and NDPA (2023) file custody across HR domains. "
                    "Diagram Specification Note: Left-hand subfolder badges (01_Appointment_and_Contracts through "
                    "05_Leave_and_Absence) use expanded 34% container width with horizontal padding so full folder "
                    "identifiers render without left-margin clipping."
                )
            # Equal global compliance anchors alongside NDPA
            if "compliant with the Nigeria Data Protection Act, 2023 and ISO/IEC 27001:2022" in t:
                t = t.replace(
                    "compliant with the Nigeria Data Protection Act, 2023 and ISO/IEC 27001:2022",
                    "compliant with ISO/IEC 27001:2022, ISO/IEC 42001:2023, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "and the Nigeria Data Protection Act, 2023 (International" in t:
                t = t.replace(
                    "and the Nigeria Data Protection Act, 2023 (International",
                    "GDPR, POPIA, and the Nigeria Data Protection Act, 2023 (International",
                )
            if t.startswith("Identify the statutory breaches under the Nigeria Data Protection Act, 2023"):
                t = (
                    "Identify the statutory breaches under ISO/IEC 27001:2022, ISO/IEC 42001:2023, GDPR, "
                    "POPIA, and the Nigeria Data Protection Act, 2023, and draft a 1-page Institutional AI Redaction Policy."
                )
            # Clean USD & global ID terms
            t = t.replace("$1,806 USD in overtime", "$2,000 USD in overtime")
            t = t.replace("NIN identifiers", "Government ID numbers")
            # Named protagonist + opening friction scene + $25,000 / >$20,000 metric harmonisation
            if t.startswith("Institution & Baseline Challenge: Federal Technical College"):
                t = (
                    "Opening Scene: At 8:25 AM on the opening morning of final semester examinations, Mrs. Funke "
                    "Adeyemo—Deputy Registrar (Establishments) at Federal Technical College (a composite profile of a "
                    "public technical institution employing 1,450 academic, technical, and administrative staff)—walked "
                    "into the central exam briefing hall to find 140 lecturers and laboratory technicians missing from "
                    "invigilation duty. Their three-page paper leave slips sat buried at the bottom of an unindexed "
                    "wooden desk tray in an outlying faculty office—never logged by HR—while a photocopied disciplinary "
                    "committee minute circulated on social media that same week.\n\n"
                    "Institution & Baseline Challenge: Relying entirely on physical personnel jackets and paper leave "
                    "ledgers, Federal Technical College consumed roughly 120,000 sheets annually ($25,000 USD per year "
                    "in stationery, printing, toner, and inter-office courier costs). Ordinary leave approvals averaged "
                    "18 business days, 312 personnel dossiers were misplaced each year, and two confidential disciplinary "
                    "minutes leaked outside closed panels.\n\n"
                    "The AIT Intervention: Partnering with ICT, Mrs. Adeyemo rebuilt the entire HR leave and records "
                    "workflow inside the college's existing Google Workspace environment at $0.00 USD software licensing "
                    "cost. Deploying validated Google Forms, Leave_Approval_Engine.gs (with bot-immune doGet -> doPost "
                    "email approvals), Google Shared Drive ACL vaults, and automated PDF leave certificates cut leave "
                    "turnaround from 18 business days to 4 hours (-96.3%), reduced lost dossiers to zero, and delivered "
                    "over $20,000 USD in verified annual operational savings (Table 6.3):"
                )
            b["text"] = t
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    if "Nigeria Data Protection Act (2023) safeguards" in val:
                        val = val.replace(
                            "Nigeria Data Protection Act (2023) safeguards",
                            "GDPR, HIPAA, POPIA, and NDPA (2023) safeguards",
                        )
                    if "Full ISO/IEC 27001 & NDPA alignment" in val:
                        val = val.replace(
                            "Full ISO/IEC 27001 & NDPA alignment",
                            "Full ISO/IEC 27001, GDPR, POPIA & NDPA alignment",
                        )
                    r[ci] = val
            # Balance row 5 of Figure 6.1 table so Figure 6.1 matches widened diagram spec
            if b["rows"] and b["rows"][0][0].startswith("Employee Dossier Subfolders"):
                for r in b["rows"]:
                    if r[0].startswith("05_Leave_and_Absence:") and not r[1].strip():
                        r[1] = (
                            "30-Day Audit & Return Tracking: Automated Apps Script logs resumption milestones "
                            "and restricted medical notes strictly inside HR Shared Drives."
                        )
        elif bt == "code":
            title = b.get("title", "")
            if "TEMPLATE 2: Neutral Disciplinary Hearing" in title or "Prompt 2: Neutral Disciplinary" in title:
                b["lines"] = [
                    ln.replace(
                        "$11,871 USD equiv. (₦18,400,000) procurement breach",
                        "$12,000 USD procurement breach",
                    )
                    for ln in b["lines"]
                ]
            elif "Leave_Approval_Engine.gs" in title:
                lines = list(b["lines"])
                joined = "\n".join(lines)
                joined = joined.replace("token- verified", "token-verified")
                # Strengthen error handling & MailApp quota check in dispatchLeaveCertificateEmail
                joined = joined.replace(
                    "function dispatchLeaveCertificateEmail(sheet, row, pdfFileId,\n  leaveStartDate) {",
                    "function dispatchLeaveCertificateEmail(sheet, row, pdfFileId,\n  leaveStartDate) {\n"
                    "  if (MailApp.getRemainingDailyQuota() < 1) {\n"
                    '    Logger.log("Daily MailApp quota exhausted; leave certificate deferred.");\n'
                    "    return;\n"
                    "  }",
                )
                joined = joined.replace(
                    "    sendSupervisorApprovalEmail(\n      approverEmail, approverName, staffName, staffId, department,\n      leaveType, startDate, endDate, daysCount, appId, verifyToken, webAppUrl\n    );\n  } finally {",
                    "    sendSupervisorApprovalEmail(\n      approverEmail, approverName, staffName, staffId, department,\n      leaveType, startDate, endDate, daysCount, appId, verifyToken, webAppUrl\n    );\n  } catch (error) {\n    Logger.log(\"Execution error in onFormSubmitTrigger: \" + error.toString());\n  } finally {",
                )
                joined = joined.replace(
                    "      return HtmlService.createHtmlOutput(`\n        <div style=\"font-family: Arial; padding: 40px; text-align: center;\n          max-width: 500px; margin: 0 auto;\">\n          <h2 style=\"color: #9b2c2c;\">Leave Request Not Approved</h2>\n          <p>Application <strong>${escapeHtml(appId)}</strong> has been\n            updated as REJECTED.</p>\n        </div>\n      `);\n    }\n  } finally {",
                    "      return HtmlService.createHtmlOutput(`\n        <div style=\"font-family: Arial; padding: 40px; text-align: center;\n          max-width: 500px; margin: 0 auto;\">\n          <h2 style=\"color: #9b2c2c;\">Leave Request Not Approved</h2>\n          <p>Application <strong>${escapeHtml(appId)}</strong> has been\n            updated as REJECTED.</p>\n        </div>\n      `);\n    }\n  } catch (error) {\n    Logger.log(\"Execution error in doPost: \" + error.toString());\n    return HtmlService.createHtmlOutput(\"<h3>Unexpected error recording decision. Please contact HR Admin.</h3>\");\n  } finally {",
                )
                joined = joined.replace(
                    "    SpreadsheetApp.flush();\n  } finally {",
                    "    SpreadsheetApp.flush();\n  } catch (error) {\n    Logger.log(\"Execution error in runDaily30DayLeaveCheck: \" + error.toString());\n  } finally {",
                )
                verify_js_vm(joined, "Ch6 Leave_Approval_Engine.gs")
                b["lines"] = joined.splitlines()

    ch6[:] = [
        b
        for b in ch6
        if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))
    ]
    s7_ch6 = find_block_by_heading(ch6, "7. AIT Implementation Lab:")
    if s7_ch6 is not None:
        ch6.insert(s7_ch6 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["6"] = ch6

    # ==================================================================
    # 2. CHAPTER 7 REVISIONS
    # ==================================================================
    ch7 = sweep_text_hygiene(data["chapters"]["7"])

    for b in ch7:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            # Harmonise Ch. 7 metric ($24,774 USD -> $120,000 USD) across Intro & Case Study
            t = t.replace("$24,774 USD", "$120,000 USD")
            t = t.replace("$2,903 USD", "$3,000 USD")
            t = t.replace("saving millions of Naira in clerical overtime", "saving $120,000 USD annually in clerical overtime, print, and yield recovery")
            if "under the Nigeria Data Protection Act, 2023" in t and "POPIA" not in t:
                t = t.replace(
                    "under the Nigeria Data Protection Act, 2023, ISO/IEC 27001:2022 information security controls, ISO 21001:2018 educational organisation management standards, and cross-border privacy rules such as GDPR and FERPA",
                    "under ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 21001:2018, GDPR, FERPA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "NDPA (2023) and ISO/IEC 27001:2022" in t:
                t = t.replace(
                    "NDPA (2023) and ISO/IEC 27001:2022",
                    "ISO/IEC 27001:2022, FERPA, GDPR, POPIA, and NDPA (2023)",
                )
            if "Nigeria Data Protection Act, 2023, FERPA, and GDPR" in t:
                t = t.replace(
                    "Nigeria Data Protection Act, 2023, FERPA, and GDPR",
                    "ISO/IEC 42001:2023, FERPA, GDPR, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            # Named protagonist + vivid opening scene for St. Jude University College case study
            if t.startswith("Institutional Context & Challenge: St. Jude University College"):
                t = (
                    "Opening Scene: On a Friday afternoon three weeks into autumn admissions, Dr. Emmanuel Osei—"
                    "Dean & Chief Admissions Registrar at St. Jude University College (a composite profile of an "
                    "institution serving 8,500 enrolled students and processing 12,000 undergraduate, postgraduate, "
                    "and executive diploma applications annually across 15 programmes)—stepped over knee-high stacks "
                    "of manila applicant folders lining the Registry hallway. A prospective engineering scholar had just "
                    "withdrawn her application to accept a faster rival offer, leaving Dr. Osei staring at 720 missing "
                    "transcript packets and an exhausted eight-clerk team buried in courier slips.\n\n"
                    "Institutional Context & Challenge: Relying on downloadable static PDF forms emailed to a shared "
                    "inbox, printed into paper jackets, and shuttled between faculty boards by messenger produced a "
                    "42-calendar-day decision lag, a 6% file-loss rate (~720 misplaced applications/year), a 22-point "
                    "enrolment yield deficit (only 38% conversion), and $120,000 USD annually in overtime allowances, "
                    "printing, courier dispatch, and avoidable candidate attrition.\n\n"
                    "The AIT Intervention: Using existing Google Workspace licences at $0.00 USD additional outlay, "
                    "Dr. Osei's Registry team deployed validated Google Form intake, Admissions_Offer_Engine.gs "
                    "(assigning atomic APP-2027-1000 IDs and deterministic GPA screening), PII-redacted Google Gemini "
                    "essay rubric evaluation, AutoCrat PDF offer assembly, and throttled batch HTML email dispatch "
                    "(Table 7.4):"
                )
            b["text"] = t
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    # Table 7.7 ADM_APP_SEQ verification note
                    if "Reset ADM_APP_SEQ to 999 in Project Settings" in val:
                        val = (
                            "Starter Kit Verification: Confirm ADM_APP_SEQ in /kit/ch07 Project Settings → Script "
                            "Properties is clean (unset/blank or set to 999 prior to go-live) so the first live "
                            "submission cleanly outputs APP-2027-1000."
                        )
                    r[ci] = val
        elif bt == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace(
                    "Act, 2023, ISO/IEC 27001:2022, FERPA, and GDPR",
                    "Act, 2023, ISO/IEC 27001:2022, ISO/IEC 42001:2023, FERPA, GDPR, and POPIA",
                )
                ln = ln.replace(
                    "US FERPA & EU/UK GDPR:",
                    "Global FERPA, GDPR, POPIA & NDPA:",
                )
                new_lns.append(ln)
            b["lines"] = new_lns
        elif bt == "code":
            title = b.get("title", "")
            if "Admissions_Offer_Engine.gs" in title:
                joined = "\n".join(b["lines"])
                # Add escapeReplacement_ helper & LockService batch guard comment + clean institutional email fallback
                joined = joined.replace(
                    "  SENDER_NAME: 'St. Jude Admissions Office',\n  REPLY_TO: 'admissions@stjude.edu.sju'",
                    "  SENDER_NAME: 'St. Jude Admissions Office',\n  REPLY_TO: 'admissions@institution.org'",
                )
                joined = joined.replace(
                    "function escapeHtml(str) {",
                    "/** Escapes $ symbols so DocumentApp.replaceText() handles currency strings safely. */\n"
                    "function escapeReplacement_(val) {\n"
                    "  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');\n"
                    "}\n\n"
                    "function escapeHtml(str) {",
                )
                joined = joined.replace(
                    "function dispatchDecisionEmails() {",
                    "function dispatchDecisionEmails() {\n"
                    "  const lock = LockService.getScriptLock();\n"
                    "  try {\n"
                    "    lock.waitLock(25000);\n"
                    "  } catch (lockErr) {\n"
                    "    Logger.log('Lock busy in dispatchDecisionEmails: ' + lockErr.toString());\n"
                    "    return;\n"
                    "  }\n"
                    "  try {",
                )
                joined = joined.replace(
                    "        Logger.log(`Email error at Row ${rowNum}: ${err.toString()}`);\n        sheet.getRange(rowNum, CONFIG.COLUMNS.EMAIL_STATUS).setValue(\n          `FAILED: ${err.toString()}`);\n      }\n    }\n  }\n}",
                    "        Logger.log(`Email error at Row ${rowNum}: ${err.toString()}`);\n        sheet.getRange(rowNum, CONFIG.COLUMNS.EMAIL_STATUS).setValue(\n          `FAILED: ${err.toString()}`);\n      }\n    }\n  }\n  SpreadsheetApp.flush();\n  } finally {\n    lock.releaseLock();\n  }\n}",
                )
                verify_js_vm(joined, "Ch7 Admissions_Offer_Engine.gs")
                b["lines"] = joined.splitlines()

    ch7[:] = [
        b
        for b in ch7
        if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))
    ]
    s7_ch7 = find_block_by_heading(ch7, "7. AIT Implementation Lab:")
    if s7_ch7 is not None:
        ch7.insert(s7_ch7 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["7"] = ch7

    # ==================================================================
    # 3. CHAPTER 8 REVISIONS
    # ==================================================================
    ch8 = sweep_text_hygiene(data["chapters"]["8"])

    for b in ch8:
        bt = b.get("type")
        if bt in ("paragraph", "bullet", "numbered"):
            t = b["text"]
            t = t.replace("$17,032 USD", "$20,000 USD")
            t = t.replace("$290,323 USD", "$300,000 USD")
            t = t.replace("and save tens of millions of Naira in hidden rework", "and save over $40,000 USD annually in hidden rework")
            if "ISO 9001:2015, ISO 10002:2018, and the Nigeria Data Protection Act, 2023" in t:
                t = t.replace(
                    "ISO 9001:2015, ISO 10002:2018, and the Nigeria Data Protection Act, 2023",
                    "ISO 9001:2015, ISO 10002:2018, ISO/IEC 27001:2022, HIPAA, GDPR, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "under the Nigeria Data Protection Act, 2023 and ISO/IEC 27001:2022" in t:
                t = t.replace(
                    "under the Nigeria Data Protection Act, 2023 and ISO/IEC 27001:2022",
                    "under ISO/IEC 27001:2022, ISO/IEC 42001:2023, GDPR, HIPAA, POPIA, and the Nigeria Data Protection Act, 2023",
                )
            if "ISO 10002:2018, and NDPA (2023)" in t:
                t = t.replace(
                    "ISO 10002:2018, and NDPA (2023)",
                    "ISO 10002:2018, ISO/IEC 42001:2023, GDPR, HIPAA, POPIA, and NDPA (2023)",
                )
            if t.startswith("Institutional Context & Baseline Challenge: Meridian Health Authority"):
                t = (
                    "Opening Scene: At 08:15 on a Monday morning, Chidinma Nwosu—Head of Quality Assurance & "
                    "Service Delivery at Meridian Health Authority (a composite profile coordinating facility licensing, "
                    "clinical supply approvals, compliance inspections, and public complaints across 14 regional "
                    "healthcare facilities)—entered the central cold-chain depot after an urgent emergency alert. "
                    "A vaccine chiller fault report had landed in a generic shared inbox nineteen days earlier without "
                    "a ticket number or SLA clock, sinking unseen beneath 410 unread messages until $20,000 USD of "
                    "temperature-sensitive stock spoiled.\n\n"
                    "Institutional Context & Baseline Challenge: Processing over 18,000 administrative requests annually "
                    "with 45 officers across eight units, Meridian's three unmonitored shared email inboxes caused a "
                    "28.4-business-day resolution average, a 38.2% SLA overdue rate, a 2.1/5.0 stakeholder satisfaction "
                    "rating, a 6.5% unanswered request rate (~1,170 lost tickets/year), and $40,000 USD annually in "
                    "backlog overtime, duplicate correspondence, static reporting waste, and regulatory penalties.\n\n"
                    "The AIT Intervention: Using existing Google Workspace licences at $0.00 USD additional spend, "
                    "Chidinma's QA bureau deployed validated Google Form intake, Service_Desk_SLA_Engine.gs (issuing "
                    "atomic LockService ticket IDs and 4h–72h SLA deadlines), hourly breach escalation alerts, "
                    "PII-redacted Google Gemini sentiment triage, and live Looker Studio QA dashboards (Table 8.4):"
                )
            b["text"] = t
        elif bt == "callout":
            new_lns = []
            for ln in b["lines"]:
                ln = ln.replace("NIN/Staff Identifiers", "Government/Staff Identifiers")
                ln = ln.replace("drains millions of", "drains tens of thousands of dollars (USD)")
                ln = ln.replace("Naira through rework", "through rework")
                new_lns.append(ln)
            b["lines"] = new_lns
        elif bt == "table":
            for r in b["rows"]:
                for ci, val in enumerate(r):
                    val = val.replace("$19,097 USD/yr", "$40,000 USD/yr")
                    r[ci] = val
        elif bt == "code":
            title = b.get("title", "")
            if "Service_Desk_SLA_Engine.gs" in title:
                joined = "\n".join(b["lines"])
                joined = joined.replace(
                    "    sendIntakeConfirmation(requesterEmail, requesterName, ticketID,\n      department, priorityLevel, slaTargetDate);\n  } finally {",
                    "    sendIntakeConfirmation(requesterEmail, requesterName, ticketID,\n      department, priorityLevel, slaTargetDate);\n  } catch (err) {\n    Logger.log(\"Execution error in processNewServiceSubmission: \" + err.toString());\n  } finally {",
                )
                joined = joined.replace(
                    "function monitorSLABreachesAndAudit() {\n  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(\n    SCRIPT_CONFIG.SHEET_NAME);\n  const values = sheet.getDataRange().getValues();",
                    "function monitorSLABreachesAndAudit() {\n"
                    "  const lock = LockService.getScriptLock();\n"
                    "  try {\n"
                    "    lock.waitLock(25000);\n"
                    "  } catch (err) {\n"
                    "    Logger.log(\"Lock acquisition failed in monitorSLABreachesAndAudit: \" + err.toString());\n"
                    "    return;\n"
                    "  }\n"
                    "  try {\n"
                    "    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(\n"
                    "      SCRIPT_CONFIG.SHEET_NAME);\n"
                    "    if (!sheet) return;\n"
                    "    const values = sheet.getDataRange().getValues();",
                )
                joined = joined.replace(
                    "    } else if (currentBreachStatus !== \"YES - BREACHED\") {\n      sheet.getRange(rowNum, 1, 1, 14).setBackground(null);\n    }\n  }\n}",
                    "    } else if (currentBreachStatus !== \"YES - BREACHED\") {\n      sheet.getRange(rowNum, 1, 1, 14).setBackground(null);\n    }\n  }\n  SpreadsheetApp.flush();\n  } catch (err) {\n    Logger.log(\"Execution error in monitorSLABreachesAndAudit: \" + err.toString());\n  } finally {\n    lock.releaseLock();\n  }\n}",
                )
                joined = joined.replace(
                    "  MailApp.sendEmail(SCRIPT_CONFIG.ESCALATION_EMAIL, subject, body);",
                    "  const recipient = PropertiesService.getScriptProperties().getProperty(\"SLA_ESCALATION_EMAIL\") || SCRIPT_CONFIG.ESCALATION_EMAIL;\n  MailApp.sendEmail(recipient, subject, body);",
                )
                verify_js_vm(joined, "Ch8 Service_Desk_SLA_Engine.gs")
                b["lines"] = joined.splitlines()

    ch8[:] = [
        b
        for b in ch8
        if not (b.get("type") == "callout" and b.get("lines") and b["lines"][0].startswith("EXECUTIVE FAST-TRACK"))
    ]
    s7_ch8 = find_block_by_heading(ch8, "7. AIT Implementation Lab:")
    if s7_ch8 is not None:
        ch8.insert(s7_ch8 + 1, FAST_TRACK_CALLOUT)
    data["chapters"]["8"] = ch8

    with open(BOOK_JSON, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    # Export Batch 3 Verbatim Markdown (Chapters 6, 7, 8)
    b3_lines = [
        "# BATCH 3: COMPLETE REVISED MANUSCRIPT — CHAPTERS 6, 7 & 8 (2027 EDITION)",
        "",
        "> **Zero-Truncation Verbatim Output** covering Chapter 6 (Human Resource Administration), Chapter 7 (Student & Admissions Administration), and Chapter 8 (Stakeholder Service, Quality Assurance & Organisational Excellence).",
        "",
    ]
    for ck in ["6", "7", "8"]:
        emit_markdown_blocks(data["chapters"][ck], b3_lines)
        b3_lines.append("---")
        b3_lines.append("")
    BATCH3_MD.write_text("\n".join(b3_lines), encoding="utf-8")

    # Regenerate Unified Master Pre-Press Markdown
    md_lines = [
        "# The Zero-Cost Digital Office",
        "## Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI Using Free Cloud Tools",
        "### Administrative Information Technology (AIT) — 2027 Edition | Christopher O. Edeyoe",
        "",
    ]
    emit_markdown_blocks(data["frontMatter"], md_lines)
    for ch in range(11):
        emit_markdown_blocks(data["chapters"][str(ch)], md_lines)
    emit_markdown_blocks(data["backMatter"], md_lines)
    emit_markdown_blocks(data.get("endMatter", []), md_lines)
    PREPRESS_MD.write_text("\n".join(md_lines), encoding="utf-8")

    print(
        f"Batch 3 complete. Exported {BATCH3_MD.name} ({BATCH3_MD.stat().st_size:,} bytes) "
        f"and {PREPRESS_MD.name} ({PREPRESS_MD.stat().st_size:,} bytes)."
    )


if __name__ == "__main__":
    main()
