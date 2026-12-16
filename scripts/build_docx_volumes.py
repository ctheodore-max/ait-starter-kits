#!/usr/bin/env python3
"""
Build the single cohesive press-ready Microsoft Word (.docx) master volume:
  Series Title : Zero-Cost Digital Office (Volume 1)
  Book Title   : Administrative Information Technology (AIT)
  Subtitle     : Zero-Cost Cloud Workflows, No-Code Automation, and Responsible AI for Modern Organisations
  Author       : Christopher O. Edeyoe
  Edition      : 2027 Edition (Complete Chapters 0-10)
Output:
  generated_books/AIT_Complete_Handbook_2027_Edition.docx (<= 290 pages)
"""

import json
import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Mm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
BOOK_JSON = ROOT / "src" / "data" / "fullPdfBook.json"
ASSETS_DIR = ROOT / "generated_assets"
QR_DIR = ASSETS_DIR / "qr"
FIG_DIR = ASSETS_DIR / "figures"
OUT_DIR = ROOT / "generated_books"
PORTAL_BASE_URL = "https://ait.com.ng"
LIVE_QR_VERIFIED_NOTE = "Live Static Companion Portal: https://ait.com.ng (Zero Password)"


def safe_hyperlink_uri(url):
    return url.replace("[YOUR-CUSTOM-DOMAIN.ORG]", "ait.com.ng")


def sanitize_prose(text):
    if not text:
        return ""
    text = re.sub(r"</?(?:td|tr|table|th|tbody|thead)\b[^>]*>", "", str(text), flags=re.IGNORECASE)
    text = re.sub(r'\bcolspan\s*=\s*["\']?\d+["\']?', "", text, flags=re.IGNORECASE)
    return text

# Colour Palette (Hex + RGBColor)
HEX_NAVY = "0F2942"
HEX_STEEL = "1E3A5F"
HEX_TERRACOTTA = "9A3412"
HEX_CRIMSON = "991B1B"
HEX_FOREST = "14532D"
HEX_AMBER = "B45309"
HEX_GOLD = "D97706"
HEX_INK = "1C1917"
HEX_MUTED = "57534E"
HEX_BORDER = "CBD5E1"
HEX_LIMESTONE = "F3EFE8"
HEX_ZEBRA = "F8FAFC"
HEX_BLUE_BG = "EFF6FF"
HEX_SLATE_BG = "EEF3F8"
HEX_RED_BG = "FEF2F2"
HEX_GREEN_BG = "F0FDF4"
HEX_PROMPT_BG = "F1F5F9"
HEX_TEMPLATE_BG = "FFFBEB"
HEX_CODE_BG = "F8FAFC"

RGB_NAVY = RGBColor(0x0F, 0x29, 0x42)
RGB_TERRACOTTA = RGBColor(0x9A, 0x34, 0x12)
RGB_FOREST = RGBColor(0x14, 0x53, 0x2D)
RGB_INK = RGBColor(0x1C, 0x19, 0x17)
RGB_MUTED = RGBColor(0x57, 0x53, 0x4E)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
RGB_CRIMSON = RGBColor(0x99, 0x1B, 0x1B)
RGB_STEEL = RGBColor(0x1E, 0x3A, 0x5F)
RGB_AMBER = RGBColor(0x92, 0x40, 0x0E)

# Print width in inches on A4 (8.27 in) with 0.68 in left/right margins => 6.91 in
PRINT_WIDTH_IN = 6.91

CHAPTER_META = [
    {
        "num": 0,
        "part": 1,
        "title": "The Administrative Revolution — Service Request Intake & Registry Automation",
        "folder": "Ch00_Registry_Requests",
        "script": "generateReferenceID.gs",
        "workbook": "AIT_Master_Request_Database",
        "template_doc": "Confirmation_Letter_Template.gdoc",
        "id_format": "REF-2027-001",
        "golden_rule": "Never start automation by writing code. Start by fixing the intake door with one clean Form and one clean Sheet.",
        "quick_win": "In 15 minutes, build the intake Google Form, link it to Row 1 headers, and watch REF-2027-001 stamp automatically.",
        "flow": [
            ("1. Intake", "Validated Google Form captures requester, unit, and urgency in 45 seconds."),
            ("2. Storage", "Rows enter AIT_Master_Request_Database with frozen headers and locked ID columns."),
            ("3. Automation", "LockService + PropertiesService stamps REF-2027-001; AutoCrat merges PDF confirmation."),
            ("4. Intelligence", "Looker Studio tracks weekly volume and mean cycle-time compression (160h -> 3m)."),
        ],
    },
    {
        "num": 1,
        "part": 1,
        "title": "Modern Administrative Office Systems & Automated Staff Onboarding",
        "folder": "Ch01_Staff_Onboarding",
        "script": "ID_Generator_Service.gs",
        "workbook": "DB_Employee_Onboarding",
        "template_doc": "Onboarding_Brief_Template.gdoc",
        "id_format": "EMP-2027-001",
        "golden_rule": "Separate raw onboarding form rows from relational directory lookup tabs so department heads never break IDs.",
        "quick_win": "Create Department_Directory and watch XLOOKUP auto-route onboarding alerts without manual forwarding.",
        "flow": [
            ("1. Intake", "New-hire form collects verified institutional email, role grade, and start date."),
            ("2. Storage", "DB_Employee_Onboarding joins Department_Directory via XLOOKUP and protects audit columns."),
            ("3. Automation", "ID_Generator_Service.gs assigns EMP-2027-001, formats Active rows, and notifies Dept Heads."),
            ("4. Intelligence", "4-minute onboarding profile dispatch saves $12,000+ USD/yr at $0.00 software licence cost."),
        ],
    },
    {
        "num": 2,
        "part": 1,
        "title": "Digital Records Custody, ISO 15489 Vaults & Retention Audits",
        "folder": "Ch02_Digital_Archive",
        "script": "Archive_ID_Generator.gs",
        "workbook": "Master_Records_Index_Ledger",
        "template_doc": "Archival_Receipt_Template.gdoc",
        "id_format": "ARC-2027-001",
        "golden_rule": "Never rely on fragile row-offset IDs in statutory archives—persist monotonic counters in PropertiesService.",
        "quick_win": "Import Master_Records_Index_Ledger and trigger your first immutable ARC-2027-001 archival receipt in 15 minutes.",
        "flow": [
            ("1. Intake", "Records officer logs document class, confidentiality tier, and retention horizon (+3/+7/+10 yrs)."),
            ("2. Storage", "ISO 15489 vault isolates files inside locked classification subfolders in Shared Drive."),
            ("3. Automation", "Archive_ID_Generator.gs writes ARC-2027-001 and runs daily 08:00 30-day disposition alerts."),
            ("4. Intelligence", "5-second instant retrieval achieves 100% audit compliance and avoids $100,000+ USD penalties."),
        ],
    },
    {
        "num": 3,
        "part": 1,
        "title": "Mobile Field Operations, AppSheet Capture & Live ETL Routing",
        "folder": "Ch03_Operations_Routing",
        "script": "processNewTaskSubmission.gs",
        "workbook": "Task_Database (Master_Tasks)",
        "template_doc": "Field_Inspection_Work_Order.gdoc",
        "id_format": "TSK-2027-001",
        "golden_rule": "Put mobile photo and GPS capture directly into field technicians' hands, then fire Urgent hazard alerts in under 30 seconds.",
        "quick_win": "Connect Task_Database to AppSheet in 15 minutes and log a mobile inspection photo straight into Sheets.",
        "flow": [
            ("1. Intake", "AppSheet smartphone app captures field fault photos, GPS coordinates, and severity offline or online."),
            ("2. Storage", "Task_Database normalises text fields via ETL hygiene functions and guards TSK_SEQ_2027."),
            ("3. Automation", "processNewTaskSubmission.gs stamps TSK-2027-001 and dispatches sub-30s Urgent hazard alerts."),
            ("4. Intelligence", "97% fault resolution avoids $50,000+ USD emergency repair losses."),
        ],
    },
    {
        "num": 4,
        "part": 1,
        "title": "Institutional Governance Secretariats & AGATS Action Tracking",
        "folder": "Ch04_Governance_AGATS",
        "script": "AGATS_Console.gs + Sidebar.html",
        "workbook": "AGATS_Master_Database",
        "template_doc": "Action_Mandate_Directive.gdoc",
        "id_format": "ACT-1001",
        "golden_rule": "Board minutes mean nothing until every resolution becomes a tracked owner, deadline, and signed PDF mandate.",
        "quick_win": "Launch the 350px Sidebar.html AGATS console inside Google Sheets and issue your first ACT-1001 PDF action mandate.",
        "flow": [
            ("1. Intake", "Redacted committee notes map resolutions onto owner emails, priority tiers, and statutory deadlines."),
            ("2. Storage", "AGATS_Master_Database tracks committee, status, and PDF audit trail URLs with range locks."),
            ("3. Automation", "AGATS_Console.gs + Sidebar.html issues escapeReplacement_()-safe PDF mandates via Friction Gate."),
            ("4. Intelligence", "Unfulfilled resolutions drop from 38% to 2%, saving $25,000+ USD/yr."),
        ],
    },
    {
        "num": 5,
        "part": 1,
        "title": "Executive Correspondence, BLUF Writing & 4-Tier Classification",
        "folder": "Ch05_Correspondence_Hub",
        "script": "Digital_Correspondence_Engine.gs",
        "workbook": "AIT_Correspondence_Register",
        "template_doc": "BLUF_Official_Memo_Template.gdoc",
        "id_format": "AIT/MEMO/2027/0101",
        "golden_rule": "Route every memo automatically by sensitivity tier—Public, Internal, Official, or Confidential—so confidential PDFs never leak.",
        "quick_win": "Deploy the 4-tier Drive folders and generate your first BLUF correspondence PDF via C-P-R-O prompt + Web App.",
        "flow": [
            ("1. Intake", "BLUF Web App or Google Form captures sender, recipient, action deadline, and security tier."),
            ("2. Storage", "AIT_Correspondence_Register isolates PDFs across 4 ACL-restricted Drive classification folders."),
            ("3. Automation", "Digital_Correspondence_Engine.gs stamps AIT/MEMO/2027/0101 with HTML XSS & $ escaping."),
            ("4. Intelligence", "95.4% dispatch latency drop (11 days -> 4 hrs) with 0 document leaks and $30,000+ USD saved."),
        ],
    },
    {
        "num": 6,
        "part": 2,
        "title": "Human Resource Leave Lifecycles & Bot-Immune Approval Portals",
        "folder": "Ch06_HR_Leave_Lifecycle",
        "script": "Leave_Approval_Engine.gs",
        "workbook": "HR_Leave_Master_Registry",
        "template_doc": "Leave_Authorisation_Notice.gdoc",
        "id_format": "LV-0001001",
        "golden_rule": "Never mutate approval state on HTTP GET—email security scanners prefetch GET links and silently approve leave.",
        "quick_win": "Deploy Leave_Approval_Engine.gs as a Web App and inspect the bot-immune doGet -> doPost confirmation page.",
        "flow": [
            ("1. Intake", "Staff leave form captures dates, relief officer, and unit coverage inside HR_Leave_Master_Registry."),
            ("2. Storage", "PropertiesService generates single-use cryptographic TOKEN_ values and monotonic LV-0001001 IDs."),
            ("3. Automation", "doGet renders confirmation summary; doPost commits decision + daily midnight 30-day quota-safe check."),
            ("4. Intelligence", "Turnaround falls from 18 days to 4 hours (-96.3%) with 0 lost personnel dossiers."),
        ],
    },
    {
        "num": 7,
        "part": 2,
        "title": "Academic Admissions Screening & Quota-Guarded Offer Pipelines",
        "folder": "Ch07_Admissions_Portal",
        "script": "Admissions_Offer_Engine.gs",
        "workbook": "Master_Admissions_Register",
        "template_doc": "Provisional_Offer_Letter.gdoc",
        "id_format": "APP-2027-1000",
        "golden_rule": "Batch high-volume offer emails in quota-guarded 20-record windows so surge days never hit Gmail daily suspension.",
        "quick_win": "Run dispatchDecisionEmails() against 3 synthetic applicants and verify APP-2027-1000 + quota-safe batch logs.",
        "flow": [
            ("1. Intake", "Applicant form captures programme, CGPA, and credentials into Master_Admissions_Register."),
            ("2. Storage", "Weighted deterministic rules classify Approved (>=3.00), Conditional (>=2.50), and Committee Review."),
            ("3. Automation", "Admissions_Offer_Engine.gs paces PDF offers via MAX_EMAILS_PER_RUN=20 & MailApp quota checks."),
            ("4. Intelligence", "Decision cycle drops from 42 days to 3 days, lifting enrolment yield from 38% to 72% ($120,000+ USD gain)."),
        ],
    },
    {
        "num": 8,
        "part": 2,
        "title": "Service Desk SLA Governance, SERVQUAL Quality & PDCA Loops",
        "folder": "Ch08_Service_Desk_SLA",
        "script": "Service_Desk_SLA_Engine.gs",
        "workbook": "Service_Desk_Master_Log",
        "template_doc": "Service_Resolution_Summary.gdoc",
        "id_format": "TCK-2027-0001",
        "golden_rule": "Measure every stakeholder promise in hours, not intentions—let hourly SLA breach monitors escalate before complaints fester.",
        "quick_win": "Activate Service_Desk_SLA_Engine.gs and watch Critical (4h) through Low (72h) SLA deadlines stamp automatically.",
        "flow": [
            ("1. Intake", "Stakeholder ticket form records category, urgency, and narrative inside Service_Desk_Master_Log."),
            ("2. Storage", "Engine assigns TCK-2027-0001, calculates priority due timestamp, and protects SLA audit columns."),
            ("3. Automation", "Hourly monitorSLABreachesAndAudit() flags overdue tickets idempotently without spamming alerts."),
            ("4. Intelligence", "SLA compliance climbs from 61.8% to 96.5% and CSAT rises from 2.1 to 4.7 / 5.0."),
        ],
    },
    {
        "num": 9,
        "part": 2,
        "title": "Fiscal Procurement Control, Budget Locks & Purchase Order Governance",
        "folder": "Ch09_Procurement_Control",
        "script": "Procurement_Fiscal_Engine.gs",
        "workbook": "Procurement_Master_Register",
        "template_doc": "Official_Purchase_Order.gdoc",
        "id_format": "REQ-2027-0001 / PO-2027-00001",
        "golden_rule": "Lock departmental budget ledgers BEFORE issuing a Purchase Order so maverick split-requisitions fail automatically.",
        "quick_win": "Configure CONFIG.CURRENCY_SYMBOL (default USD $) and test Tier 0–2 threshold checks against Budget_Ledger.",
        "flow": [
            ("1. Intake", "Requisition form submits vendor, item cost, and budget code under CONFIG.CURRENCY_SYMBOL (USD $ default)."),
            ("2. Storage", "LockService checks Budget_Ledger uncommitted balance and reserves funds atomically."),
            ("3. Automation", "3-tier thresholds ($5k/$25k USD) route doGet->doPost tokens before issuing PO-2027-00001 PDFs."),
            ("4. Intelligence", "Eliminates $200,000+ USD maverick spend and cuts PO turnaround from 22 days to 1.5 days."),
        ],
    },
    {
        "num": 10,
        "part": 2,
        "title": "Healthcare Triage, Research Grants & WCAG 2.2 Digital Inclusion",
        "folder": "Ch10_Clinical_Inclusion",
        "script": "Clinical_Grant_Inclusion_Engine.gs",
        "workbook": "Master_Admin_Tracker",
        "template_doc": "IRB_Compliance_Clearance.gdoc",
        "id_format": "GRT-2027-0001 / ACC-2027-0001",
        "golden_rule": "Keep Personal Health Information strictly isolated inside workspace ledgers while automating fair IRB and accessibility SLAs.",
        "quick_win": "Run Clinical_Grant_Inclusion_Engine.gs on a synthetic grant and accessibility case to inspect GRT/ACC routing.",
        "flow": [
            ("1. Intake", "Dual-track forms capture IRB grant risk parameters and WCAG 2.2 inclusion accommodation requests."),
            ("2. Storage", "Master_Admin_Tracker isolates PHI under ISO 27799 / HIPAA and tracks +2d/+5d inclusion SLA clocks."),
            ("3. Automation", "Weighted scoring calculates grant risk tier; daily trigger monitors accommodation SLA breaches."),
            ("4. Intelligence", "IRB turnaround drops from 60 days to 8 days; grant freeze rate falls from 15% to 0.8%."),
        ],
    },
]


def hex_shading(cell, hex_color):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_borders(cell, top=None, bottom=None, left=None, right=None):
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = tcPr.first_child_found_in("w:tcBorders")
    if tcBorders is None:
        tcBorders = OxmlElement("w:tcBorders")
        tcPr.append(tcBorders)
    sides = {"top": top, "bottom": bottom, "left": left, "right": right}
    for name, spec in sides.items():
        if spec is None:
            continue
        val, sz, color = spec
        el = OxmlElement(f"w:{name}")
        el.set(qn("w:val"), val)
        el.set(qn("w:sz"), str(sz))
        el.set(qn("w:space"), "0")
        el.set(qn("w:color"), color)
        tcBorders.append(el)


def set_cell_margins(cell, top=80, bottom=80, left=130, right=130):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def prevent_row_split(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def repeat_header_row(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))


def add_p_bottom_border(paragraph, color=HEX_BORDER, sz=6):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), str(sz))
    bottom.set(qn("w:space"), "4")
    bottom.set(qn("w:color"), color)
    pBdr.append(bottom)
    pPr.append(pBdr)


def add_hyperlink(paragraph, url, text, color=RGB_NAVY, font_name="Consolas", size_pt=8.0, bold=False):
    part = paragraph.part
    r_id = part.relate_to(
        safe_hyperlink_uri(url),
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)
    new_run = OxmlElement("w:r")
    rPr = OxmlElement("w:rPr")
    rFonts = OxmlElement("w:rFonts")
    rFonts.set(qn("w:ascii"), font_name)
    rFonts.set(qn("w:hAnsi"), font_name)
    rPr.append(rFonts)
    if bold:
        rPr.append(OxmlElement("w:b"))
    c = OxmlElement("w:color")
    c.set(qn("w:val"), f"{color[0]:02X}{color[1]:02X}{color[2]:02X}")
    rPr.append(c)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), str(int(size_pt * 2)))
    rPr.append(sz)
    u = OxmlElement("w:u")
    u.set(qn("w:val"), "single")
    rPr.append(u)
    new_run.append(rPr)
    t = OxmlElement("w:t")
    t.text = text
    new_run.append(t)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)


def add_hyperlink_picture(paragraph, url, image_path, width_in):
    """Embed a PNG inside a clickable OOXML <w:hyperlink> so both image and text label open the same URL."""
    part = paragraph.part
    r_id = part.relate_to(
        safe_hyperlink_uri(url),
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    run = paragraph.add_run()
    run.add_picture(str(image_path), width=Inches(width_in))
    r_el = run._r
    paragraph._p.remove(r_el)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), r_id)
    hyperlink.append(r_el)
    paragraph._p.append(hyperlink)
    return hyperlink


def add_field(run, field_str):
    fldChar1 = parse_xml(r'<w:fldChar %s w:fldCharType="begin"/>' % nsdecls("w"))
    instrText = parse_xml(r'<w:instrText %s xml:space="preserve"> %s </w:instrText>' % (nsdecls("w"), field_str))
    fldChar2 = parse_xml(r'<w:fldChar %s w:fldCharType="separate"/>' % nsdecls("w"))
    fldChar3 = parse_xml(r'<w:fldChar %s w:fldCharType="end"/>' % nsdecls("w"))
    run._r.append(fldChar1)
    run._r.append(instrText)
    run._r.append(fldChar2)
    run._r.append(fldChar3)


def enable_update_fields(doc):
    settings = doc.settings.element
    if settings.find(qn("w:updateFields")) is None:
        settings.append(parse_xml(r'<w:updateFields %s w:val="true"/>' % nsdecls("w")))


def set_section_page_numbering(section, fmt="decimal", start=None):
    sectPr = section._sectPr
    for existing in sectPr.findall(qn("w:pgNumType")):
        sectPr.remove(existing)
    attrs = f'w:fmt="{fmt}"'
    if start is not None:
        attrs += f' w:start="{start}"'
    pgNumType = parse_xml(f'<w:pgNumType {nsdecls("w")} {attrs}/>')
    sectPr.append(pgNumType)


def configure_a4_section(section, top_in=0.68, bot_in=0.68, left_in=0.68, right_in=0.68):
    section.page_width = Mm(210)
    section.page_height = Mm(297)
    section.top_margin = Inches(top_in)
    section.bottom_margin = Inches(bot_in)
    section.left_margin = Inches(left_in)
    section.right_margin = Inches(right_in)
    section.header_distance = Inches(0.36)
    section.footer_distance = Inches(0.36)


def attach_running_chrome(section, header_text, footer_prefix):
    section.header.is_linked_to_previous = False
    section.footer.is_linked_to_previous = False

    hp = section.header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hp.paragraph_format.space_after = Pt(2)
    add_p_bottom_border(hp, HEX_BORDER, sz=4)
    hr = hp.add_run(header_text)
    hr.font.name = "Calibri"
    hr.font.size = Pt(8)
    hr.font.italic = True
    hr.font.color.rgb = RGB_MUTED

    fp = section.footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    fp.paragraph_format.space_before = Pt(2)
    fr1 = fp.add_run(f"{footer_prefix}  •  Page ")
    fr1.font.name = "Calibri"
    fr1.font.size = Pt(8)
    fr1.font.color.rgb = RGB_MUTED

    fr_pg = fp.add_run()
    fr_pg.font.name = "Calibri"
    fr_pg.font.size = Pt(8)
    fr_pg.font.bold = True
    fr_pg.font.color.rgb = RGB_NAVY
    add_field(fr_pg, "PAGE")

    fr_of = fp.add_run(" of ")
    fr_of.font.name = "Calibri"
    fr_of.font.size = Pt(8)
    fr_of.font.color.rgb = RGB_MUTED

    fr_tot = fp.add_run()
    fr_tot.font.name = "Calibri"
    fr_tot.font.size = Pt(8)
    fr_tot.font.bold = True
    fr_tot.font.color.rgb = RGB_NAVY
    add_field(fr_tot, "NUMPAGES")


def add_para(
    container,
    text="",
    *,
    bold=False,
    italic=False,
    color=RGB_INK,
    size_pt=10.0,
    font_name="Calibri",
    space_before=0,
    space_after=4,
    line_spacing=1.14,
    align=None,
    keep_with_next=False,
    left_indent_in=0,
    bottom_border=None,
):
    p = container.add_paragraph()
    if align is not None:
        p.alignment = align
    pf = p.paragraph_format
    pf.space_before = Pt(space_before)
    pf.space_after = Pt(space_after)
    pf.line_spacing = line_spacing
    pf.keep_with_next = keep_with_next
    if left_indent_in:
        pf.left_indent = Inches(left_indent_in)
    if bottom_border:
        add_p_bottom_border(p, bottom_border[0], sz=bottom_border[1])
    if text:
        r = p.add_run(text)
        r.font.name = font_name
        r.font.size = Pt(size_pt)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = color
    return p


def add_heading_styled(doc, text, level=1, size_pt=None):
    h = doc.add_heading("", level=level)
    pf = h.paragraph_format
    pf.keep_with_next = True
    if level == 1:
        pf.space_before = Pt(4)
        pf.space_after = Pt(4)
        sz = size_pt or 18.0
        fn = "Georgia"
        col = RGB_NAVY
    elif level == 2:
        pf.space_before = Pt(9)
        pf.space_after = Pt(3)
        sz = size_pt or 12.5
        fn = "Georgia"
        col = RGB_NAVY
    else:
        pf.space_before = Pt(6)
        pf.space_after = Pt(2)
        sz = size_pt or 10.5
        fn = "Calibri"
        col = RGB_NAVY
    r = h.add_run(text)
    r.font.name = fn
    r.font.size = Pt(sz)
    r.font.bold = True
    r.font.color.rgb = col
    return h


def add_bullet(doc, text, size_pt=9.8):
    p = doc.add_paragraph(style="List Bullet")
    pf = p.paragraph_format
    pf.space_before = Pt(0)
    pf.space_after = Pt(2.5)
    pf.line_spacing = 1.12
    r = p.add_run(text)
    r.font.name = "Calibri"
    r.font.size = Pt(size_pt)
    r.font.color.rgb = RGB_INK
    return p


def add_callout_box(doc, kicker, title, body_lines, fill_hex, accent_hex, accent_rgb):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.cell(0, 0)
    cell.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[0])
    hex_shading(cell, fill_hex)
    set_cell_borders(
        cell,
        top=("single", 4, HEX_BORDER),
        bottom=("single", 4, HEX_BORDER),
        left=("single", 24, accent_hex),
        right=("single", 4, HEX_BORDER),
    )
    set_cell_margins(cell, top=85, bottom=85, left=145, right=135)

    p0 = cell.paragraphs[0]
    p0.paragraph_format.space_before = Pt(0)
    p0.paragraph_format.space_after = Pt(2.5)
    p0.paragraph_format.line_spacing = 1.12
    rk = p0.add_run(kicker.upper() + (" — " if title else ""))
    rk.font.name = "Calibri"
    rk.font.size = Pt(8.5)
    rk.font.bold = True
    rk.font.color.rgb = accent_rgb
    if title:
        rt = p0.add_run(title)
        rt.font.name = "Georgia"
        rt.font.size = Pt(9.5)
        rt.font.bold = True
        rt.font.color.rgb = RGB_NAVY

    for idx, line in enumerate(body_lines):
        add_para(
            cell,
            line,
            size_pt=9.2,
            space_after=2.0 if idx < len(body_lines) - 1 else 0,
            line_spacing=1.12,
        )
    add_para(doc, "", space_after=3)


def add_code_block_box(doc, title, lines):
    safe_lines = lines if lines else [" "]
    is_template = bool(re.match(r"^DOCUMENT TEMPLATE", title, re.I))
    is_prompt = bool(re.match(r"^AI SYSTEM PROMPT", title, re.I))

    if is_template or is_prompt:
        accent_hex = HEX_AMBER if is_template else HEX_STEEL
        accent_rgb = RGB_AMBER if is_template else RGB_STEEL
        fill_hex = HEX_TEMPLATE_BG if is_template else HEX_PROMPT_BG
        tbl = doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        cell = tbl.cell(0, 0)
        cell.width = Inches(PRINT_WIDTH_IN)
        hex_shading(cell, fill_hex)
        set_cell_borders(
            cell,
            top=("single", 4, HEX_BORDER),
            bottom=("single", 4, HEX_BORDER),
            left=("single", 24, accent_hex),
            right=("single", 4, HEX_BORDER),
        )
        set_cell_margins(cell, top=75, bottom=75, left=130, right=120)
        p0 = cell.paragraphs[0]
        p0.paragraph_format.space_after = Pt(2.5)
        p0.paragraph_format.keep_with_next = True
        r0 = p0.add_run(title)
        r0.font.name = "Calibri"
        r0.font.size = Pt(8.5)
        r0.font.bold = True
        r0.font.color.rgb = accent_rgb
        for idx, line in enumerate(safe_lines):
            add_para(
                cell,
                line if line else " ",
                font_name="Consolas",
                size_pt=7.6,
                color=RGBColor(0x1E, 0x29, 0x3B),
                space_after=0.6 if idx < len(safe_lines) - 1 else 0,
                line_spacing=1.06,
            )
        add_para(doc, "", space_after=3)
        return

    # Google Apps Script (.gs) or Standalone Sidebar HTML — Dark Header + Crisp Consolas Monospace Code
    is_html = bool(re.match(r"^HTML FILE", title, re.I))
    hdr_hex = "0F766E" if is_html else HEX_NAVY
    tbl = doc.add_table(rows=2, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    hdr_cell = tbl.cell(0, 0)
    hdr_cell.width = Inches(PRINT_WIDTH_IN)
    repeat_header_row(tbl.rows[0])
    prevent_row_split(tbl.rows[0])
    hex_shading(hdr_cell, hdr_hex)
    set_cell_borders(
        hdr_cell,
        top=("single", 4, hdr_hex),
        bottom=("single", 4, hdr_hex),
        left=("single", 4, hdr_hex),
        right=("single", 4, hdr_hex),
    )
    set_cell_margins(hdr_cell, top=55, bottom=55, left=120, right=120)
    hp = hdr_cell.paragraphs[0]
    hp.paragraph_format.space_after = Pt(0)
    hr = hp.add_run(title)
    hr.font.name = "Consolas"
    hr.font.size = Pt(7.8)
    hr.font.bold = True
    hr.font.color.rgb = RGB_WHITE

    code_cell = tbl.cell(1, 0)
    code_cell.width = Inches(PRINT_WIDTH_IN)
    hex_shading(code_cell, HEX_CODE_BG)
    set_cell_borders(
        code_cell,
        top=("single", 4, HEX_BORDER),
        bottom=("single", 4, HEX_BORDER),
        left=("single", 18, hdr_hex),
        right=("single", 4, HEX_BORDER),
    )
    set_cell_margins(code_cell, top=65, bottom=65, left=105, right=85)
    for idx, line in enumerate(safe_lines):
        p_line = code_cell.paragraphs[0] if idx == 0 else code_cell.add_paragraph()
        pf = p_line.paragraph_format
        pf.space_before = Pt(0)
        pf.space_after = Pt(0.4 if idx < len(safe_lines) - 1 else 0)
        pf.line_spacing = 1.04
        r = p_line.add_run(line if line else " ")
        r.font.name = "Consolas"
        r.font.size = Pt(6.8)
        r.font.color.rgb = RGB_NAVY
    add_para(doc, "", space_after=3)


def compute_col_widths_in(headers, rows):
    col_count = max(len(headers), max((len(r) for r in rows), default=1), 1)
    if col_count == 1:
        return [PRINT_WIDTH_IN]
    weights = []
    for c_i in range(col_count):
        hl = len(headers[c_i]) if c_i < len(headers) else 8
        mb = max((len(r[c_i]) for r in rows if c_i < len(r)), default=8)
        eff = max(hl * 1.15, min(mb, 105), 10)
        weights.append(eff ** 0.5)
    s_w = sum(weights) or col_count
    min_w = min(0.85, PRINT_WIDTH_IN / (col_count * 1.5))
    raw = [max(min_w, (w / s_w) * PRINT_WIDTH_IN) for w in weights]
    scale = PRINT_WIDTH_IN / sum(raw)
    return [w * scale for w in raw]


def add_data_table(doc, headers, rows):
    if not rows and len(headers) == 3 and re.match(r"^PHASE 1:", headers[0].strip(), re.I):
        tbl = doc.add_table(rows=1, cols=3)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        tbl.autofit = False
        prevent_row_split(tbl.rows[0])
        col_w = PRINT_WIDTH_IN / 3.0
        for idx, txt in enumerate(headers):
            c = tbl.cell(0, idx)
            c.width = Inches(col_w)
            hex_shading(c, HEX_SLATE_BG)
            set_cell_borders(
                c,
                top=("single", 14, HEX_NAVY),
                bottom=("single", 4, HEX_BORDER),
                left=("single", 4, HEX_BORDER),
                right=("single", 4, HEX_BORDER),
            )
            set_cell_margins(c, top=70, bottom=70, left=90, right=90)
            dot = txt.find(". ")
            head_ln = txt[: dot + 1] if dot != -1 else txt
            det_ln = txt[dot + 2 :] if dot != -1 else ""
            p0 = c.paragraphs[0]
            p0.paragraph_format.space_after = Pt(2)
            r0 = p0.add_run(head_ln)
            r0.font.name = "Calibri"
            r0.font.size = Pt(8.2)
            r0.font.bold = True
            r0.font.color.rgb = RGB_NAVY
            if det_ln:
                add_para(c, det_ln, size_pt=8.2, color=RGB_STEEL, space_after=0, line_spacing=1.10)
        add_para(doc, "", space_after=3)
        return

    col_count = max(len(headers), max((len(r) for r in rows), default=1), 1)
    norm_h = [(headers[i] if i < len(headers) else "") for i in range(col_count)]
    norm_r = [[(r[i] if i < len(r) else "") for i in range(col_count)] for r in rows]
    widths = compute_col_widths_in(norm_h, norm_r)
    font_pt = 7.4 if col_count >= 7 else (8.0 if col_count >= 5 else 8.6)
    pad_lr = 55 if col_count >= 7 else 85

    tbl = doc.add_table(rows=1 + len(norm_r), cols=col_count)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False

    hdr_row = tbl.rows[0]
    repeat_header_row(hdr_row)
    prevent_row_split(hdr_row)
    for c_i, htxt in enumerate(norm_h):
        c = hdr_row.cells[c_i]
        c.width = Inches(widths[c_i])
        hex_shading(c, HEX_NAVY)
        set_cell_borders(
            c,
            top=("single", 4, HEX_BORDER),
            bottom=("single", 4, HEX_BORDER),
            left=("single", 4, HEX_BORDER),
            right=("single", 4, HEX_BORDER),
        )
        set_cell_margins(c, top=60, bottom=60, left=pad_lr, right=pad_lr)
        p0 = c.paragraphs[0]
        p0.paragraph_format.space_after = Pt(0)
        p0.paragraph_format.line_spacing = 1.08
        r0 = p0.add_run(htxt)
        r0.font.name = "Calibri"
        r0.font.size = Pt(font_pt)
        r0.font.bold = True
        r0.font.color.rgb = RGB_WHITE

    for r_i, r_vals in enumerate(norm_r):
        row = tbl.rows[r_i + 1]
        prevent_row_split(row)
        for c_i, val in enumerate(r_vals):
            c = row.cells[c_i]
            c.width = Inches(widths[c_i])
            if r_i % 2 == 1:
                hex_shading(c, HEX_ZEBRA)
            set_cell_borders(
                c,
                top=("single", 4, HEX_BORDER),
                bottom=("single", 4, HEX_BORDER),
                left=("single", 4, HEX_BORDER),
                right=("single", 4, HEX_BORDER),
            )
            set_cell_margins(c, top=55, bottom=55, left=pad_lr, right=pad_lr)
            p0 = c.paragraphs[0]
            p0.paragraph_format.space_after = Pt(0)
            p0.paragraph_format.line_spacing = 1.10
            r0 = p0.add_run(val)
            r0.font.name = "Calibri"
            r0.font.size = Pt(font_pt)
            r0.font.bold = (c_i == 0 and col_count <= 3)
            r0.font.color.rgb = RGB_INK
    add_para(doc, "", space_after=3)


def render_callout_block(doc, lines):
    safe = [ln for ln in lines if ln.strip()]
    first = safe[0] if safe else "AIT STRATEGIC INSIGHT"
    rest = safe[1:]
    if " — " in first:
        idx = first.index(" — ")
        kicker, title = first[:idx], first[idx + 3 :]
    else:
        kicker, title = first, ""

    fill_hex, acc_hex, acc_rgb = HEX_BLUE_BG, HEX_NAVY, RGB_NAVY
    if re.search(r"CORE PHILOSOPHY|PORTFOLIO TOTALS|MANIFESTO", kicker, re.I):
        fill_hex, acc_hex, acc_rgb = HEX_SLATE_BG, HEX_NAVY, RGB_NAVY
    elif re.search(r"EXECUTIVE FAST-TRACK", kicker, re.I):
        fill_hex, acc_hex, acc_rgb = HEX_TEMPLATE_BG, HEX_AMBER, RGB_AMBER
    elif re.search(r"GOVERNANCE|COMPLIANCE|WARNING|TRAP|SAFEGUARD", kicker, re.I):
        fill_hex, acc_hex, acc_rgb = HEX_RED_BG, HEX_CRIMSON, RGB_CRIMSON
    elif re.search(r"OPERATIONAL EFFICIENCY|COMPANION|TURNKEY", kicker, re.I):
        fill_hex, acc_hex, acc_rgb = HEX_GREEN_BG, HEX_FOREST, RGB_FOREST

    add_callout_box(doc, kicker, title, rest if rest else [kicker], fill_hex, acc_hex, acc_rgb)


def add_access_card_fm1(doc):
    portal_url = f"{PORTAL_BASE_URL}/starter-kit"
    qr_path = QR_DIR / "qr_starter_kit.png"

    tbl = doc.add_table(rows=3, cols=3)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    widths = [1.85, 2.75, PRINT_WIDTH_IN - 1.85 - 2.75]

    # Row 0: Navy header spanning 3 cols
    c_top = tbl.cell(0, 0).merge(tbl.cell(0, 2))
    c_top.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[0])
    hex_shading(c_top, HEX_NAVY)
    set_cell_borders(c_top, top=("single", 12, HEX_NAVY), bottom=("single", 12, HEX_NAVY), left=("single", 12, HEX_NAVY), right=("single", 12, HEX_NAVY))
    set_cell_margins(c_top, top=75, bottom=75, left=120, right=120)
    p0 = c_top.paragraphs[0]
    p0.paragraph_format.space_after = Pt(1.5)
    p0.paragraph_format.keep_with_next = True
    r0 = p0.add_run("COMPANION ACCESS CARD FM.1  ·  AIT CHAPTER-BY-CHAPTER STARTER KIT PORTAL")
    r0.font.name = "Calibri"
    r0.font.size = Pt(9.2)
    r0.font.bold = True
    r0.font.color.rgb = RGB_WHITE
    add_para(
        c_top,
        "Zero-Password Chapter-Locked QR Architecture  ·  Clickable QR & Direct HTTPS Links  ·  Instant One-Click Copy for Tech Beginners",
        size_pt=7.8,
        color=RGBColor(0xCB, 0xD5, 0xE1),
        space_after=0,
        keep_with_next=True,
    )

    # Row 1: QR + Folder Tree + 3-Min Workflow + CSV Paste Tip
    prevent_row_split(tbl.rows[1])
    c_qr, c_tree, c_flow = tbl.cell(1, 0), tbl.cell(1, 1), tbl.cell(1, 2)
    for idx, c in enumerate([c_qr, c_tree, c_flow]):
        c.width = Inches(widths[idx])
        c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        set_cell_borders(c, top=("single", 6, HEX_BORDER), bottom=("single", 6, HEX_BORDER), left=("single", 6, HEX_BORDER), right=("single", 6, HEX_BORDER))
        set_cell_margins(c, top=75, bottom=75, left=95, right=95)

    hex_shading(c_qr, "FFFFFF")
    p_img = c_qr.paragraphs[0]
    p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img.paragraph_format.space_after = Pt(3)
    p_img.paragraph_format.keep_with_next = True
    add_hyperlink_picture(p_img, portal_url, qr_path, 1.12)
    add_para(c_qr, "SCAN OR CLICK QR CODE", bold=True, color=RGB_FOREST, size_pt=7.4, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=1.5, keep_with_next=True)
    p_lnk = add_para(c_qr, "", align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0, keep_with_next=True)
    add_hyperlink(p_lnk, portal_url, f"{PORTAL_BASE_URL}/starter-kit", color=RGB_NAVY, font_name="Consolas", size_pt=6.4, bold=True)

    hex_shading(c_tree, HEX_ZEBRA)
    p_t0 = c_tree.paragraphs[0]
    p_t0.paragraph_format.space_after = Pt(3)
    rt0 = p_t0.add_run("CHAPTER-ISOLATED FOLDER ARCHITECTURE")
    rt0.font.name = "Calibri"
    rt0.font.size = Pt(7.6)
    rt0.font.bold = True
    rt0.font.color.rgb = RGB_TERRACOTTA
    add_para(c_tree, "/AIT_Companion_Starter_Kit/", font_name="Consolas", bold=True, color=RGB_NAVY, size_pt=7.8, space_after=1.5)
    add_para(c_tree, " ├── /kit/ch00 .. /kit/ch05 (Part I)", font_name="Consolas", color=RGB_STEEL, size_pt=7.3, space_after=1)
    add_para(c_tree, " └── /kit/ch06 .. /kit/ch10 (Part II)", font_name="Consolas", color=RGB_STEEL, size_pt=7.3, space_after=3)
    add_para(
        c_tree,
        "Zero Cross-Chapter Leaks: Scan the Starter Kit QR Card at the start of Section 7 (AIT Implementation Lab) in any chapter (0–10) to unlock ONLY that chapter's scripts, CSV schemas, and Docs templates.",
        size_pt=7.8,
        color=RGB_MUTED,
        space_after=0,
        line_spacing=1.10,
    )

    hex_shading(c_flow, "FBF9F5")
    p_f0 = c_flow.paragraphs[0]
    p_f0.paragraph_format.space_after = Pt(3)
    rf0 = p_f0.add_run("BEGINNER 3-STEP & CSV PASTE GUIDE")
    rf0.font.name = "Calibri"
    rf0.font.size = Pt(7.6)
    rf0.font.bold = True
    rf0.font.color.rgb = RGB_NAVY
    add_para(c_flow, "1 · Open single-login Chrome Profile (/u/0/).", bold=True, size_pt=7.6, space_after=1.5)
    add_para(c_flow, "2 · Scan or click the Chapter Lab QR (Section 7).", bold=True, size_pt=7.6, space_after=1.5)
    add_para(
        c_flow,
        "3 · Sheet CSV Shortcut: Tap Copy Row 1 Headers, paste into Cell A1 -> Data -> Split text to columns (choose Detect automatically, Comma, Semicolon, or Custom).",
        bold=True,
        color=RGB_FOREST,
        size_pt=7.3,
        space_after=1.5,
        line_spacing=1.08,
    )
    add_para(c_flow, LIVE_QR_VERIFIED_NOTE, italic=True, color=RGB_FOREST, size_pt=6.8, space_after=0)

    # Row 2: Green guarantee bar
    c_bot = tbl.cell(2, 0).merge(tbl.cell(2, 2))
    c_bot.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[2])
    hex_shading(c_bot, HEX_GREEN_BG)
    set_cell_borders(c_bot, top=("single", 12, HEX_NAVY), bottom=("single", 12, HEX_NAVY), left=("single", 12, HEX_NAVY), right=("single", 12, HEX_NAVY))
    set_cell_margins(c_bot, top=55, bottom=55, left=120, right=120)
    p_b = c_bot.paragraphs[0]
    p_b.paragraph_format.space_after = Pt(0)
    rb = p_b.add_run(
        "Zero-Login Companion Guarantee: Both the QR graphic and text link work across desktop & mobile with zero password; every scan isolates strictly to its chapter."
    )
    rb.font.name = "Calibri"
    rb.font.size = Pt(8.0)
    rb.font.bold = True
    rb.font.color.rgb = RGB_FOREST
    add_para(doc, "", space_after=4)


def add_chapter_starter_kit_card(doc, ch_meta):
    """Render compact, zero-password Chapter Starter Kit & QR Access Card at the VERY BEGINNING of Section 7."""
    num = ch_meta["num"]
    ch_url = f"{PORTAL_BASE_URL}/kit/ch{num:02d}"
    qr_path = QR_DIR / f"qr_ch{num:02d}.png"

    tbl = doc.add_table(rows=4, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    q_w = 1.65
    r_w = PRINT_WIDTH_IN - q_w

    # Row 0: Navy Header spanning both columns
    c_hdr = tbl.cell(0, 0).merge(tbl.cell(0, 1))
    c_hdr.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[0])
    hex_shading(c_hdr, HEX_NAVY)
    set_cell_borders(c_hdr, top=("single", 12, HEX_NAVY), bottom=("single", 8, HEX_GOLD), left=("single", 12, HEX_NAVY), right=("single", 12, HEX_NAVY))
    set_cell_margins(c_hdr, top=65, bottom=65, left=115, right=115)
    p0 = c_hdr.paragraphs[0]
    p0.paragraph_format.space_after = Pt(1)
    p0.paragraph_format.keep_with_next = True
    rk = p0.add_run(f"CHAPTER {num} BEGINNER STARTER KIT & QR ACCESS CARD  ·  NO PASSWORD REQUIRED")
    rk.font.name = "Calibri"
    rk.font.size = Pt(8.8)
    rk.font.bold = True
    rk.font.color.rgb = RGBColor(0xFD, 0xE6, 0x8A)
    add_para(
        c_hdr,
        f"Chapter {num}: {ch_meta['title']}  ·  Isolated Folder (/kit/ch{num:02d})",
        bold=True,
        size_pt=8.8,
        color=RGB_WHITE,
        space_after=0,
        keep_with_next=True,
    )

    # Row 1: Linked QR Image + 3-Step Beginner Setup + Quick CSV Paste Option
    prevent_row_split(tbl.rows[1])
    qc, ic = tbl.cell(1, 0), tbl.cell(1, 1)
    qc.width, ic.width = Inches(q_w), Inches(r_w)
    qc.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    ic.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
    hex_shading(qc, "FFFFFF")
    hex_shading(ic, HEX_ZEBRA)
    for c in (qc, ic):
        set_cell_borders(c, top=("single", 4, HEX_BORDER), bottom=("single", 4, HEX_BORDER), left=("single", 8, HEX_NAVY), right=("single", 8, HEX_NAVY))
        set_cell_margins(c, top=70, bottom=70, left=90, right=95)

    qp = qc.paragraphs[0]
    qp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    qp.paragraph_format.space_after = Pt(2)
    qp.paragraph_format.keep_with_next = True
    add_hyperlink_picture(qp, ch_url, qr_path, 1.08)
    add_para(qc, "SCAN OR CLICK QR", bold=True, color=RGB_FOREST, size_pt=7.1, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=1)
    p_link = add_para(qc, "", align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    add_hyperlink(p_link, ch_url, f"Open Chapter {num} Kit (/kit/ch{num:02d})", color=RGB_NAVY, font_name="Consolas", size_pt=6.7, bold=True)

    ip0 = ic.paragraphs[0]
    ip0.paragraph_format.space_after = Pt(2.5)
    ir0 = ip0.add_run(f"3-STEP BEGINNER SETUP (/AIT_Companion_Starter_Kit/{ch_meta['folder']}/)")
    ir0.font.name = "Calibri"
    ir0.font.size = Pt(8.3)
    ir0.font.bold = True
    ir0.font.color.rgb = RGB_NAVY
    add_para(
        ic,
        f"1. Scan QR or Click Link (No Password): Opens ONLY Chapter {num} files cleanly.",
        size_pt=7.9,
        color=RGB_INK,
        space_after=1.5,
    )
    add_para(
        ic,
        f"2. Easy Sheet Columns (CSV Paste or Import): Copy Row 1 Headers into Cell A1 of '{ch_meta['workbook']}' -> Data -> Split text to columns (choose Detect automatically, Comma, Semicolon, or Custom), then copy '{ch_meta['template_doc']}' into Google Docs.",
        size_pt=7.8,
        color=RGB_INK,
        space_after=1.5,
    )
    add_para(
        ic,
        f"3. Paste Production Script: Open Extensions -> Apps Script and paste {ch_meta['script']} ({ch_meta['id_format']}).",
        bold=True,
        size_pt=7.9,
        color=RGB_FOREST,
        space_after=1.5,
    )
    p_full_lnk = add_para(ic, "Direct HTTPS URL: ", bold=True, size_pt=7.1, color=RGB_MUTED, space_after=1)
    add_hyperlink(p_full_lnk, ch_url, ch_url, color=RGB_NAVY, font_name="Consolas", size_pt=6.8, bold=True)
    add_para(ic, LIVE_QR_VERIFIED_NOTE, italic=True, size_pt=6.7, color=RGB_FOREST, space_after=0)

    # Row 2: AIT Golden Rule + 15-Minute Quick Win
    c_gr = tbl.cell(2, 0).merge(tbl.cell(2, 1))
    c_gr.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[2])
    hex_shading(c_gr, HEX_LIMESTONE)
    set_cell_borders(c_gr, top=("single", 4, HEX_BORDER), bottom=("single", 4, HEX_BORDER), left=("single", 18, HEX_NAVY), right=("single", 8, HEX_NAVY))
    set_cell_margins(c_gr, top=55, bottom=55, left=105, right=95)
    gp = c_gr.paragraphs[0]
    gp.paragraph_format.space_after = Pt(1.5)
    grk = gp.add_run(f"AIT GOLDEN RULE — CHAPTER {num}: ")
    grk.font.name = "Calibri"
    grk.font.size = Pt(8.1)
    grk.font.bold = True
    grk.font.color.rgb = RGB_NAVY
    grv = gp.add_run(ch_meta["golden_rule"])
    grv.font.name = "Georgia"
    grv.font.size = Pt(8.4)
    grv.font.bold = True
    grv.font.color.rgb = RGB_INK
    add_para(c_gr, f"Quick Win in 15 Minutes: {ch_meta['quick_win']}", bold=True, color=RGB_FOREST, size_pt=8.0, space_after=0)

    # Row 3: 4-Stage No-Code Architecture Summary
    c_fl = tbl.cell(3, 0).merge(tbl.cell(3, 1))
    c_fl.width = Inches(PRINT_WIDTH_IN)
    prevent_row_split(tbl.rows[3])
    hex_shading(c_fl, "FFFFFF")
    set_cell_borders(c_fl, top=("single", 4, HEX_BORDER), bottom=("single", 12, HEX_NAVY), left=("single", 12, HEX_NAVY), right=("single", 12, HEX_NAVY))
    set_cell_margins(c_fl, top=55, bottom=55, left=105, right=95)
    fp0 = c_fl.paragraphs[0]
    fp0.paragraph_format.space_after = Pt(2)
    fr0 = fp0.add_run("SYSTEM PIPELINE AT A GLANCE: ")
    fr0.font.name = "Calibri"
    fr0.font.size = Pt(7.8)
    fr0.font.bold = True
    fr0.font.color.rgb = RGB_TERRACOTTA
    for f_idx, (st_title, st_desc) in enumerate(ch_meta["flow"]):
        add_para(
            c_fl,
            f"{st_title}: {st_desc}",
            size_pt=7.7,
            color=RGB_INK,
            space_after=1.0 if f_idx < len(ch_meta["flow"]) - 1 else 0,
            line_spacing=1.08,
        )
    add_para(doc, "", space_after=4)


def build_title_pages(doc, edition_line, subtitle_line):
    # Half-Title Page (Page i)
    add_para(
        doc,
        "ZERO-COST DIGITAL OFFICE  •  VOLUME 1",
        bold=True,
        color=RGB_TERRACOTTA,
        size_pt=10.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_before=150,
        space_after=10,
    )
    add_para(
        doc,
        "THE ZERO-COST DIGITAL OFFICE",
        bold=True,
        color=RGB_NAVY,
        font_name="Georgia",
        size_pt=17.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=4,
    )
    add_para(
        doc,
        "Administrative Information Technology (AIT)",
        bold=True,
        color=RGB_TERRACOTTA,
        font_name="Calibri",
        size_pt=11.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=10,
    )
    add_para(
        doc,
        "Christopher O. Edeyoe  •  Administrative Information Technology Researcher",
        italic=True,
        color=RGB_MUTED,
        size_pt=10.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=0,
    )
    doc.add_page_break()

    # Full Title Page
    add_para(
        doc,
        "ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT)  •  VOLUME 1",
        bold=True,
        color=RGB_NAVY,
        size_pt=10.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_before=105,
        space_after=4,
    )
    add_para(
        doc,
        "INTERNATIONAL TEXTBOOK & PRACTICAL IMPLEMENTATION HANDBOOK",
        bold=True,
        color=RGB_TERRACOTTA,
        size_pt=9.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=10,
    )
    add_para(
        doc,
        "The Zero-Cost Digital Office",
        bold=True,
        color=RGB_NAVY,
        font_name="Georgia",
        size_pt=26.0,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=8,
    )
    add_para(
        doc,
        subtitle_line,
        italic=True,
        color=RGB_MUTED,
        size_pt=12.0,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=14,
        bottom_border=(HEX_TERRACOTTA, 14),
    )
    add_para(
        doc,
        "Christopher O. Edeyoe",
        bold=True,
        color=RGB_NAVY,
        size_pt=13.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_before=14,
        space_after=3,
    )
    add_para(
        doc,
        "Administrative Information Technology Researcher",
        italic=True,
        color=RGB_MUTED,
        size_pt=10.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=115,
    )
    add_para(
        doc,
        edition_line,
        bold=True,
        color=RGB_NAVY,
        size_pt=9.8,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=3,
    )
    add_para(
        doc,
        "Formal British English  •  APA 7th Edition Citations  •  Zero-Cost Cloud Implementation Labs",
        italic=True,
        color=RGB_MUTED,
        size_pt=9.2,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=0,
    )


def build_toc_block(doc, heading_title="Table of Contents"):
    doc.add_page_break()
    add_para(
        doc,
        "HANDBOOK DIRECTORY & CHAPTER ARCHITECTURE",
        bold=True,
        color=RGB_TERRACOTTA,
        size_pt=9.0,
        keep_with_next=True,
        space_after=2,
    )
    add_heading_styled(doc, heading_title, level=1)
    add_para(
        doc,
        'Master architectural directory for Zero-Cost Digital Office (Volume 1). Press Ctrl + A then F9 in Microsoft Word to refresh live page numbers across every section below.',
        italic=True,
        color=RGB_MUTED,
        size_pt=8.8,
        space_after=5,
    )

    # Structured Directory Matrix (guaranteed visible immediately in Word & LibreOffice even before F9)
    dir_rows = [
        ["FRONT MATTER", "1-Page Executive Manifesto, Executive ROI Cheat Sheet, Quick-Start Selector (Table FM.0), Maturity Scale & Access Card FM.1"],
        ["PART I", "FOUNDATIONS & CORE WORKFLOW ARCHITECTURE"],
        ["Chapter 0", f"{CHAPTER_META[0]['title']} (Registry Intake, Atomic REF-2027 IDs & AutoCrat Merges)"],
        ["Chapter 1", f"{CHAPTER_META[1]['title']} (Relational HR Schema, XLOOKUP Routing & EMP-2027-001)"],
        ["Chapter 2", f"{CHAPTER_META[2]['title']} (Zero-Trust Vaults, ARC-2027-001 & Daily 30-Day Alerts)"],
        ["Chapter 3", f"{CHAPTER_META[3]['title']} (AppSheet Field Capture, ETL Hygiene & TSK-2027-001)"],
        ["Chapter 4", f"{CHAPTER_META[4]['title']} (Custom 350px Sidebar.html Console, ACT-1001 & Mandates)"],
        ["Chapter 5", f"{CHAPTER_META[5]['title']} (BLUF Web App Portal, 4-Tier Sensitivity & AIT/MEMO/2027)"],
        ["PART II", "ENTERPRISE, SECTORAL & SPECIALISED OPERATIONS"],
        ["Chapter 6", f"{CHAPTER_META[6]['title']} (Bot-Immune doGet->doPost Tokens & LV-0001001)"],
        ["Chapter 7", f"{CHAPTER_META[7]['title']} (Weighted Admissions Rules & 20-Email Batch Quotas)"],
        ["Chapter 8", f"{CHAPTER_META[8]['title']} (4h–72h SLA Clocks, Hourly Escalation & TCK-2027-0001)"],
        ["Chapter 9", f"{CHAPTER_META[9]['title']} (LockService Budget Commitments & PO-2027-00001 Control)"],
        ["Chapter 10", f"{CHAPTER_META[10]['title']} (Isolated PHI Vaults, IRB Scoring & WCAG 2.2 Inclusion SLAs)"],
        ["BACK MATTER", "Master Quick-Reference Index (Tables BM.1–BM.7) + Instructor & Academic Appendix (Table BM.8, Composite Case Studies & APA 7th Research Standards)"],
        ["END MATTER", "Unified Master Glossary (Chapters 0–10 Consolidated A–Z Reference — Table EM.1) & Back Cover Copy"],
    ]
    tbl = doc.add_table(rows=len(dir_rows), cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    w_sec, w_desc = 1.45, PRINT_WIDTH_IN - 1.45
    for idx, (sec_lbl, sec_desc) in enumerate(dir_rows):
        row = tbl.rows[idx]
        prevent_row_split(row)
        is_part = sec_lbl in ("PART I", "PART II")
        is_bookend = sec_lbl in ("FRONT MATTER", "BACK MATTER", "END MATTER")
        c0, c1 = row.cells[0], row.cells[1]
        c0.width, c1.width = Inches(w_sec), Inches(w_desc)
        fill = HEX_NAVY if is_part else (HEX_LIMESTONE if is_bookend else (HEX_ZEBRA if idx % 2 == 1 else "FFFFFF"))
        for c in (c0, c1):
            hex_shading(c, fill)
            set_cell_borders(c, top=("single", 4, HEX_BORDER), bottom=("single", 4, HEX_BORDER), left=("single", 4, HEX_BORDER), right=("single", 4, HEX_BORDER))
            set_cell_margins(c, top=36, bottom=36, left=80, right=80)
        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(sec_lbl)
        r0.font.name = "Calibri"
        r0.font.size = Pt(8.2)
        r0.font.bold = True
        r0.font.color.rgb = RGB_WHITE if is_part else (RGB_TERRACOTTA if is_bookend else RGB_NAVY)

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(sec_desc)
        r1.font.name = "Calibri"
        r1.font.size = Pt(8.1)
        r1.font.bold = is_part or is_bookend
        r1.font.color.rgb = RGB_WHITE if is_part else RGB_INK

    add_para(doc, "Live Auto-Updating Word Navigation Field (Press F9 to Populate Page Numbers):", bold=True, color=RGB_NAVY, size_pt=8.4, space_before=6, space_after=2)
    p = doc.add_paragraph()
    r = p.add_run()
    add_field(r, 'TOC \\o "1-2" \\h \\z \\u')
    doc.add_page_break()


def add_part_divider(doc, part_num):
    is_p1 = part_num == 1
    add_para(
        doc,
        "PART I" if is_p1 else "PART II",
        bold=True,
        color=RGB_TERRACOTTA,
        size_pt=13.5,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_before=145,
        space_after=6,
    )
    add_para(
        doc,
        "FOUNDATIONS & CORE WORKFLOW ARCHITECTURE"
        if is_p1
        else "ENTERPRISE, SECTORAL & SPECIALISED OPERATIONS",
        bold=True,
        color=RGB_NAVY,
        font_name="Georgia",
        size_pt=20.0,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_after=12,
        bottom_border=(HEX_NAVY, 16),
    )
    add_para(
        doc,
        "Chapters 0 through 5 · Registry Requests, HR Onboarding, Digital Archives, Field Task Routing, Governance Action Tracking (AGATS) & Classified Correspondence"
        if is_p1
        else "Chapters 6 through 10 · HR Leave Lifecycle, Admissions Queue Throttling, Service Desk SLAs, Fiscal Procurement Control & Healthcare/Inclusion Engines",
        italic=True,
        color=RGB_MUTED,
        size_pt=10.8,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        space_before=8,
        space_after=10,
    )
    doc.add_page_break()


def render_block(doc, block):
    btype = block.get("type")
    if btype == "heading":
        lvl = block.get("level", 3)
        txt = sanitize_prose(block.get("text", ""))
        if lvl == 1:
            add_heading_styled(doc, txt, level=1)
        elif lvl == 2:
            add_heading_styled(doc, txt, level=2)
        else:
            add_heading_styled(doc, txt, level=3)
    elif btype == "paragraph":
        add_para(
            doc,
            sanitize_prose(block.get("text", "")),
            bold=bool(block.get("bold")),
            italic=bool(block.get("italic")),
        )
    elif btype == "bullet":
        add_bullet(doc, sanitize_prose(block.get("text", "")))
    elif btype == "numbered":
        add_para(doc, sanitize_prose(block.get("text", "")), space_after=2.5, line_spacing=1.12)
    elif btype == "table":
        rows = block.get("rows", [])
        if rows:
            clean_rows = [[sanitize_prose(c) for c in r] for r in rows]
            add_data_table(doc, clean_rows[0], clean_rows[1:])
    elif btype == "callout":
        render_callout_block(doc, [sanitize_prose(ln) for ln in block.get("lines", [])])
    elif btype == "code":
        add_code_block_box(doc, block.get("title", ""), block.get("lines", []))


def find_fm_split_idx(book_data):
    for i, b in enumerate(book_data["frontMatter"]):
        if b.get("type") == "heading" and b.get("text", "").strip().upper() == "FRONT MATTER":
            return i
    return 16


def render_front_matter(doc, book_data):
    split_idx = find_fm_split_idx(book_data)
    fm_rest = book_data["frontMatter"][split_idx:]
    inserted_card = False
    for idx, blk in enumerate(fm_rest):
        if idx == 0 and blk.get("type") == "heading" and blk.get("text", "").strip().upper() == "FRONT MATTER":
            add_para(doc, "FRONT MATTER", bold=True, color=RGB_TERRACOTTA, size_pt=9.0, keep_with_next=True, space_after=2)
            continue
        if idx == 1 and blk.get("type") == "heading":
            add_heading_styled(doc, f"FRONT MATTER: {blk['text']}", level=1, size_pt=20.0)
            continue
        if idx == 2 and blk.get("type") == "paragraph":
            add_para(doc, blk["text"], italic=True, color=RGB_MUTED, size_pt=10.5, space_after=7, bottom_border=(HEX_BORDER, 6))
            continue
        if not inserted_card and blk.get("type") == "paragraph" and "Companion Access Card FM.1" in blk.get("text", ""):
            doc.add_page_break()
            render_block(doc, blk)
            continue
        if blk.get("type") == "heading" and blk.get("level") == 1:
            add_heading_styled(doc, blk["text"], level=2)
        else:
            render_block(doc, blk)
        if not inserted_card and blk.get("type") == "paragraph" and (
            "One-click Google Drive /copy" in blk.get("text", "")
            or "Row 1 CSV Header Copy-Paste" in blk.get("text", "")
        ):
            add_access_card_fm1(doc)
            add_callout_box(
                doc,
                "BEGINNER CSV PASTE GUIDE — NO FILE UPLOAD NEEDED",
                "Import Any Chapter Sheet Schema in 10 Seconds (Global Locales)",
                [
                    "If you are reading on a phone, tablet, or locked office browser where uploading a .csv file is awkward, every Chapter Starter Kit QR portal gives you a 1-click 'Copy Row 1 Headers' button.",
                    "1) Tap 'Copy Row 1 Headers' in the portal -> 2) Open a blank Google Sheet and click Cell A1 -> 3) Paste (Ctrl+V / Cmd+V) -> 4) Click Data -> Split text to columns -> select 'Detect automatically', 'Comma' (US/UK/Nigeria), 'Semicolon' (Europe/Francophone Africa), or 'Custom'. Every column snaps cleanly across Row 1.",
                ],
                HEX_TEMPLATE_BG,
                HEX_AMBER,
                RGB_AMBER,
            )
            inserted_card = True
    if not inserted_card:
        add_access_card_fm1(doc)
    doc.add_page_break()


def render_chapter(doc, ch_meta, book_data):
    num = ch_meta["num"]
    blocks = book_data["chapters"][str(num)]
    add_para(doc, f"CHAPTER {num}", bold=True, color=RGB_TERRACOTTA, size_pt=9.5, keep_with_next=True, space_after=2)
    add_heading_styled(doc, f"Chapter {num}: {ch_meta['title']}", level=1, size_pt=20.0)

    inserted_qr_card = False
    i = 0
    while i < len(blocks):
        blk = blocks[i]
        if i <= 1 and blk.get("type") == "heading" and re.match(r"^CHAPTER\s+\d+$", blk.get("text", "").strip(), re.I):
            i += 1
            continue
        if i <= 2 and blk.get("type") == "heading" and blk.get("level") == 3 and blk.get("text", "").startswith(ch_meta["title"].split("—")[0].strip()[:18]):
            i += 1
            continue
        if i == 2 and blk.get("type") == "paragraph":
            txt = blk["text"]
            q_idx = txt.find("“")
            if q_idx == -1:
                add_para(doc, txt, italic=True, color=RGB_MUTED, size_pt=10.5, space_after=6, bottom_border=(HEX_BORDER, 6))
            else:
                add_para(doc, txt[:q_idx].strip(), italic=True, color=RGB_MUTED, size_pt=10.5, space_after=5, bottom_border=(HEX_BORDER, 6))
                add_para(doc, txt[q_idx:].strip(), italic=True, color=RGB_MUTED, size_pt=9.8, left_indent_in=0.20, space_after=7)
            i += 1
            continue
        if i == 3 and blk.get("type") == "paragraph" and "At a Glance" in blk.get("text", ""):
            add_para(doc, blk["text"], bold=True, color=RGB_NAVY, size_pt=9.8, keep_with_next=True, space_after=3)
            i += 1
            continue

        # Check if this heading is Section 7 (AIT Implementation Lab) -> place QR Starter Kit Card at its VERY BEGINNING
        if not inserted_qr_card and blk.get("type") == "heading" and re.match(r"^7\.\s+AIT Implementation Lab", blk.get("text", "").strip(), re.I):
            add_heading_styled(doc, blk["text"], level=2)
            add_chapter_starter_kit_card(doc, ch_meta)
            inserted_qr_card = True
            i += 1
            continue

        # Check if this heading is a Figure X.Y with an accompanying matplotlib PNG
        if blk.get("type") == "heading":
            m_fig = re.match(r"^Figure\s+(\d+\.\d+):", blk.get("text", "").strip())
            if m_fig:
                fig_id = m_fig.group(1)
                fig_png = FIG_DIR / f"fig_{fig_id.replace('.', '_')}.png"
                add_heading_styled(doc, blk["text"], level=3)
                # Render subtitle paragraph if present
                if i + 1 < len(blocks) and blocks[i + 1].get("type") == "paragraph":
                    add_para(doc, blocks[i + 1].get("text", ""), italic=True, color=RGB_MUTED, size_pt=9.2, keep_with_next=True, space_after=3)
                    i += 1
                # Embed crisp 300-DPI matplotlib PNG directly (and skip redundant wireframe table right below it)
                if fig_png.exists():
                    p_fig = doc.add_paragraph()
                    p_fig.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    p_fig.paragraph_format.space_before = Pt(2)
                    p_fig.paragraph_format.space_after = Pt(5)
                    p_fig.add_run().add_picture(str(fig_png), width=Inches(6.25))
                    if i + 1 < len(blocks) and blocks[i + 1].get("type") == "table":
                        i += 2
                        continue
                i += 1
                continue
            elif blk.get("level") == 1:
                add_heading_styled(doc, blk["text"], level=2)
                i += 1
                continue

        render_block(doc, blk)
        i += 1

    if not inserted_qr_card:
        add_chapter_starter_kit_card(doc, ch_meta)

    # Compact "Quick Win in 15 Minutes" closing CTA bar (replaces old full-page closing QR sheet)
    add_callout_box(
        doc,
        f"QUICK WIN IN 15 MINUTES — CHAPTER {num}",
        "Verify Your Implementation Now",
        [
            ch_meta["quick_win"],
            f"Need the turnkey copy files? Scan /kit/ch{num:02d} at the start of Section 7 (AIT Implementation Lab) — zero password needed.",
        ],
        HEX_GREEN_BG,
        HEX_FOREST,
        RGB_FOREST,
    )
    doc.add_page_break()


def render_back_matter(doc, book_data):
    """Render Back Matter (Master Quick-Reference Index: Sections 1–6 & Tables BM.1–BM.7)."""
    bm = book_data["backMatter"]
    for idx, blk in enumerate(bm):
        if idx == 0 and blk.get("type") == "heading" and blk.get("text", "").strip().upper() == "BACK MATTER":
            add_para(doc, "BACK MATTER", bold=True, color=RGB_TERRACOTTA, size_pt=9.5, keep_with_next=True, space_after=2)
            continue
        if idx == 1 and blk.get("type") == "heading":
            add_heading_styled(doc, f"BACK MATTER: {blk['text']}", level=1, size_pt=20.0)
            continue
        if idx == 2 and blk.get("type") == "paragraph":
            add_para(doc, blk["text"], italic=True, color=RGB_MUTED, size_pt=10.5, space_after=7, bottom_border=(HEX_BORDER, 6))
            continue

        if blk.get("type") == "heading" and blk.get("level") == 1:
            add_heading_styled(doc, blk["text"], level=2)
        else:
            render_block(doc, blk)


def render_end_matter(doc, book_data):
    """Render END MATTER: Unified Master Glossary (Chapters 0–10 Consolidated A–Z Reference) strictly AFTER Back Matter."""
    em = book_data.get("endMatter", [])
    if not em:
        return
    doc.add_page_break()
    for idx, blk in enumerate(em):
        if idx == 0 and blk.get("type") == "heading" and blk.get("text", "").strip().upper() == "END MATTER":
            add_para(doc, "END MATTER", bold=True, color=RGB_TERRACOTTA, size_pt=9.5, keep_with_next=True, space_after=2)
            continue
        if idx == 1 and blk.get("type") == "heading":
            add_heading_styled(doc, f"END MATTER: {blk['text']}", level=1, size_pt=20.0)
            continue
        if idx == 2 and blk.get("type") == "paragraph":
            add_para(doc, blk["text"], italic=True, color=RGB_MUTED, size_pt=10.2, space_after=7, bottom_border=(HEX_BORDER, 6))
            continue
        if blk.get("type") == "table" and blk.get("rows"):
            # Reorder columns cleanly as: Term | Source Chapter(s) | Practical & Regulatory Definition
            orig_rows = blk["rows"]
            if len(orig_rows[0]) == 3 and orig_rows[0][0] == "Term":
                hdr = ["Term", "Source Chapter(s)", "Practical & Regulatory Definition"]
                body = sorted(
                    [[r[0], r[2], r[1]] for r in orig_rows[1:]],
                    key=lambda row: row[0].lower(),
                )
                add_data_table(doc, hdr, body)
                continue
        render_block(doc, blk)


def create_base_document():
    doc = Document()
    enable_update_fields(doc)
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.0)
    normal.font.color.rgb = RGB_INK
    configure_a4_section(doc.sections[0])
    return doc


def render_prelims(doc, book_data):
    split_idx = find_fm_split_idx(book_data)
    fm_head = book_data["frontMatter"][:split_idx]
    for idx, blk in enumerate(fm_head):
        btype = blk.get("type")
        btxt = blk.get("text", "")
        if btype == "heading" and (
            btxt.startswith("Executive Manifesto:")
            or btxt.startswith("Quick-Start Problem Selector:")
        ):
            doc.add_page_break()
        if btype == "paragraph" and btxt.startswith("EXECUTIVE ROI CHEAT SHEET"):
            doc.add_page_break()
            add_para(doc, btxt, bold=True, color=RGB_TERRACOTTA, size_pt=9.0, keep_with_next=True, space_after=3)
            continue
        if btype == "paragraph" and btxt.startswith("90-DAY PHASED IMPLEMENTATION ROADMAP"):
            doc.add_page_break()
            add_para(doc, "EXECUTIVE ROI CHEAT SHEET • 90-DAY IMPLEMENTATION ROADMAP & GLOBAL CALIBRATION", bold=True, color=RGB_TERRACOTTA, size_pt=9.0, keep_with_next=True, space_after=2)
            add_para(doc, btxt, bold=True, color=RGB_NAVY, size_pt=9.5, keep_with_next=True, space_after=3)
            continue
        render_block(doc, blk)


def build_complete_edition(book_data):
    doc = create_base_document()
    build_title_pages(
        doc,
        "2027 EDITION (COMPLETE CHAPTERS 0–10)  •  ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT)",
        "Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI Using Free Cloud Tools",
    )

    sec_prelim = doc.add_section()
    configure_a4_section(sec_prelim)
    set_section_page_numbering(sec_prelim, fmt="lowerRoman", start=1)
    attach_running_chrome(
        sec_prelim,
        "The Zero-Cost Digital Office  •  Administrative Information Technology (AIT)  •  Christopher O. Edeyoe",
        "© 2027 Christopher O. Edeyoe  •  2027 Edition (Complete Chapters 0–10)  •  Zero-Password QR Companion",
    )
    render_prelims(doc, book_data)
    build_toc_block(doc, "Table of Contents")
    render_front_matter(doc, book_data)

    sec_body = doc.add_section()
    configure_a4_section(sec_body)
    set_section_page_numbering(sec_body, fmt="decimal", start=1)
    attach_running_chrome(
        sec_body,
        "Zero-Cost Digital Office (Vol. 1)  •  Administrative Information Technology (AIT)  •  Christopher O. Edeyoe",
        "© 2027 Christopher O. Edeyoe  •  Zero-Cost Digital Office (Vol. 1)  •  Chapter-Locked QR Companion",
    )

    add_part_divider(doc, 1)
    added_p2 = False
    for ch in CHAPTER_META:
        if ch["part"] == 2 and not added_p2:
            add_part_divider(doc, 2)
            added_p2 = True
        render_chapter(doc, ch, book_data)

    render_back_matter(doc, book_data)
    render_end_matter(doc, book_data)
    out_path = OUT_DIR / "AIT_Complete_Handbook_2027_Edition.docx"
    doc.save(out_path)
    print(f"Saved single unified master volume: {out_path}")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for legacy in (
        "AIT_Handbook_Volume_1_Part_I_Ch0_to_Ch5_2027.docx",
        "AIT_Handbook_Volume_2_Part_II_Ch6_to_Ch10_2027.docx",
    ):
        legacy_path = OUT_DIR / legacy
        if legacy_path.exists():
            legacy_path.unlink()
    with open(BOOK_JSON, "r", encoding="utf-8") as f:
        book_data = json.load(f)
    build_complete_edition(book_data)


if __name__ == "__main__":
    main()
