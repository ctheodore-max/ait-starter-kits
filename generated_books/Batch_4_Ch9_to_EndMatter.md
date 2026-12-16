# BATCH 4: COMPLETE REVISED MANUSCRIPT — CHAPTERS 9–10, BACK MATTER & END MATTER (2027 EDITION)

> **Zero-Truncation Verbatim Output** covering Chapter 9 (Finance, Procurement & Compliance), Chapter 10 (Healthcare, Research, Innovation & Inclusion), Back Matter (Master Quick-Reference Index & Instructor Appendix), and End Matter (Consolidated A–Z Glossary & Back Cover Copy).

# CHAPTER 9

### Finance, Procurement, Compliance, Risk and Operational Administration

*Concurrent USD ($) Budget Checks (Multi-Currency), Tiered One-Click PO Authorisations & Forensic Split-Order Screening “Dependable fiscal control does not live inside thick policy binders; it is enforced automatically at the exact second money is committed.”*

**CHAPTER 9 At a Glance**

| Chapter Dimension | Operational & Architectural Scope |
| :--- | :--- |
| Strategic Focus | Re-engineers budget control, purchase requisitions, supplier compliance, and operational risk management through automated concurrent digital controls. |
| Core Domains Covered | Real-time departmental ledger checks, USD ($) multi-tier approval thresholds ($5,000 / $25,000; multi-currency via Table BM.4), vendor master governance, ISO 31000:2018, ISO 20400:2017 & ISO 37001:2016 compliance, and live spend analytics. |
| AIT Maturity Scale Movement | Advances fiscal administration from paper vouchers and unmonitored petty cash (Level 1) to concurrent budget enforcement, one-click inbox approvals, and AI anomaly screening (Level 5). |
| Primary Hands-On Build | Automated Purchase Requisition, Real-Time Budget Ledger Guard, Multi-Tier Approval, and PDF Purchase Order Engine (/AIT_Procurement_Control_System/ and Procurement_Fiscal_Engine.gs) built at $0.00 USD software cost. |

## 1. Learning Objectives

Upon completing this chapter and building the automated procurement engine, finance officers, procurement buyers, plant administrators, internal auditors, and students will be able to:

- Analyse: Diagnose structural vulnerabilities, payment bottlenecks, and fraud exposure inside manual paper-based procurement and bursary workflows.
- Design: Architect a digital resource control pipeline enforcing real-time budget balance verification and USD ($) value-tiered authorisation thresholds.
- Implement: Build an integrated requisition portal, three-tab relational financial database, and automated PDF Purchase Order generator inside Google Workspace.
- Create: Deploy concurrency-safe Google Apps Script routines assigning Requisition IDs (REQ-2027-XXXX), blocking over-budget requests, routing one-click email approvals, and issuing POs.
- Apply & Evaluate: Apply Google Gemini enterprise prompts with financial PII anonymisation to compare vendor quotes, identify contract liabilities under ISO 31000:2018 and NDPA (2023), and detect split-requisition anomalies.
- Create & Evaluate: Construct a live Looker Studio financial surveillance dashboard monitoring budget burn rates, pending approvals, and vendor spend concentration.
## 2. Introduction

At 4:55 PM on a Friday afternoon, a plant procurement clerk split a single $12,000 USD diesel generator overhaul into three separate $4,000 USD purchase vouchers—deliberately keeping every requisition below the institution's $5,000 USD Tier 1 approval ceiling. By Monday morning, verbal supplier commitments had already been issued before Bursary discovered the departmental maintenance vote was overdrawn by tens of thousands of dollars. Legacy administrative finance relied on retrospective accounting—recording transactions weeks after funds were spent and chasing six physical signatures across campus buildings. Modern Administrative Information Technology (AIT) replaces retrospective inspection with concurrent automated control: verifying remaining departmental balances, vendor compliance, and value-tiered authorisations at the exact instant a purchase request is lodged, backed by tamper-evident operational audit logs.

## 3. Academic Foundation

Three established governance, internal control, and strategic resource theories anchor automated financial administration (Table 9.1):

### Table 9.1: Theoretical Foundations of Automated Financial & Procurement Governance

| Theoretical Framework | Core Principle & Practical Governance Translation |
| :--- | :--- |
| 1. Principal-Agent Theory & Internal Controls (Jensen & Meckling, 1976; Organisation for Economic Co-operation and Development [OECD], 2023) | Eliminates information asymmetry and moral hazard by replacing discretionary paper approvals with deterministic, code-enforced spending rules. |
| 2. COSO Internal Control — Integrated Framework (Committee of Sponsoring Organizations of the Treadway Commission [COSO], 2013) | Embeds Control Environment, Risk Assessment, Control Activities, Information & Communication, and Monitoring directly into digital workflows. |
| 3. Resource-Based View (RBV) & Operational Efficiency (Barney & Clark, 2007) | Transforms lean, compliant procurement execution into a strategic capability unlocking early-payment discounts and uninterrupted plant output. |

Mapping COSO’s five internal control pillars directly onto Google Workspace eliminates the agency gap identified by Jensen and Meckling (1976): locked Budget_Ledger tabs establish the Control Environment; split-order screening conducts Risk Assessment; LockService budget checks execute Control Activities; automated PDF Purchase Orders fulfil Information & Communication; and live Looker Studio dashboards anchor continuous Monitoring (COSO, 2013; Barney & Clark, 2007).

## 4. Industry Perspective & Workplace Reality

Industrial enterprises align procurement controls with three ISO frameworks alongside global fiscal and privacy mandates including SOX, GDPR, POPIA, and the Nigeria Data Protection Act, 2023 (Federal Republic of Nigeria, 2023; International Organization for Standardization [ISO], 2016, 2017, 2018; Table 9.2):

- ISO 31000:2018 (Risk Management — Guidelines): Structures systematic screening of supplier liquidity, freight liabilities, and single-vendor risk.
- ISO 20400:2017 (Sustainable Procurement — Guidance): Enforces transparent Value-for-Money evaluation and lifecycle supplier accountability.
- ISO 37001:2016 (Anti-Bribery Management Systems): Mandates value thresholds, segregation of duties, and tamper-evident digital logs to deter split orders and kickbacks.
### Table 9.2: Industrial Benchmarks — Manual Paper Procurement vs. Automated AIT Controls

| Operational Benchmark | Legacy Manual Workflow | Automated AIT Architecture | Industrial Efficiency Gain |
| :--- | :--- | :--- | :--- |
| Processing Cost per Requisition | $25 USD–$50 USD (labour, courier, rework) | $2 USD–$5 USD (automated routing & PDF) | Up to 89% unit transaction cost reduction |
| End-to-End PO Cycle Time | 18–22 Business Days | 1.0–1.5 Business Days | 93% faster requisition-to-PO turnaround |
| Off-Budget / Maverick Spend | 12%–25% of departmental spend | 0.0% (blocked automatically at intake) | 100% pre-commitment budget enforcement |
| Audit File Completeness | 65%–72% (missing slips / GRNs) | 100% (timestamped digital audit log) | Zero audit qualification findings |

### 4.1 Workplace Reality

In university bursaries, factory buying offices, and public parastatals, four chronic operational breakdowns disrupt fiscal control (Table 9.3):

### Table 9.3: Legacy Paper Procurement Friction & Audit Vulnerabilities

| Workplace Bottleneck | Daily Operational Reality | Financial & Compliance Consequence |
| :--- | :--- | :--- |
| 1. Physical Voucher Delays | Paper slips sit 4–6 days per desk awaiting wet physical signatures. | Urgent repairs stall; vendors inflate quotes to price in payment delays. |
| 2. Maverick Buying & Off-Budget Debt | Units place verbal orders directly and send invoices to Finance afterwards. | Unbudgeted liabilities accumulate, forcing retrospective regularisation memos. |
| 3. Fragmented Vendor Records | Tax Identification Numbers (TIN), CAC records, and bank details sit scattered. | Duplicate supplier entries, tax compliance errors, and misrouted transfers. |
| 4. Audit Trail Breakdowns | Auditors spend weeks chasing missing Goods Received Notes and balance checks. | Qualified audit opinions, surcharges, and suspension of institutional funding. |

## 5. Case Study: Digital Transformation of Fiscal Operations at Horizon State Polytechnic

Opening Scene: At 08:30 on a Monday morning, Dr. Samuel Okafor—Bursar and Chief Procurement Officer at Horizon State Polytechnic (a composite institutional profile serving 18,000 students across 24 departments and directorates)—walked into the Treasury vault to find 64 unindexed six-signature paper purchase vouchers stacked beside an urgent contractor invoice for a $38,000 USD chiller repair nobody in Bursary had pre-authorised.

Institutional Context & Baseline Challenge: Prior to automation, all requisitions moved through a six-signature paper voucher workflow across four buildings, taking an average of 22 business days. To bypass stalled paperwork, units placed verbal orders accumulating $200,000 USD in unbudgeted maverick liabilities in a single fiscal year, while over 30% of audit files lacked verified balance checks.

The AIT Intervention & Verified Outcomes: Using existing Google Workspace licences at $0.00 USD software cost, Dr. Okafor's Bursary and Procurement Directorate deployed the five-stage control architecture in Figure 9.1. Within six months: requisition-to-PO turnaround dropped from 22 days to 1.5 business days (-93.2%); off-budget maverick spend fell from $200,000 USD to $0.00 USD as vendors accepted only script-verified PO numbers; audit completeness hit 100% (earning an unqualified statutory audit opinion); and reassigning four clerks saved $45,000 USD annually in operational overheads.

### Figure 9.1: Horizon State Polytechnic — Five-Stage Automated Fiscal Control Architecture

*Concurrent USD ($) budget balance verification and threshold-segregated approvals blocking maverick debt before PO release.*

| Workflow Stage | Automated Action & Governance Scope |
| :--- | :--- |
| 1. Form Intake | Captures unit, verified vendor, specs, qty, unit price ($ via CONFIG.CURRENCY_SYMBOL), and PDF quote. |
| 2. Ledger Guard | Apps Script checks remaining balance instantly; blocks over-budget requests. |
| 3. Tiered Routing | ≤ $5,000 USD auto-approved; $5,001–$25,000 USD Dept Head; > $25,000 USD Finance Director via inbox. |
| 4. Verified PDF PO | AutoCrat stamps unique PO number & verification code and emails vendor. |
| 5. Live Burn Board | Gemini screens quote risk while Looker Studio tracks real-time spend. |

## 6. Workflow Model

Figure 9.2 contrasts Level 1–2 paper voucher chasing against Level 4–5 concurrent automated budget enforcement:

### Figure 9.2: Current State (Level 1–2 Paper Voucher) vs. Future State (Level 4–5 Automated Fiscal Engine)

*Side-by-side transformation of requisition validation, spending thresholds, and audit readiness.*

| Current State: Retrospective Paper Routing (Level 1–2) | Future State: Concurrent AIT Control (Level 4–5) |
| :--- | :--- |
| 1. Handwritten Slip: Messenger carries slip to physical tray; frequent verbal pre-orders. | 1. Validated Portal: Google Form enforces numeric qty, unit cost ($), and mandatory PDF quote. |
| 2. Delayed Check: Bursary checks printed ledger days later; errors bounce voucher back. | 2. LockService Check: Script computes Total_Amount, assigns atomic REQ/PO via PropertiesService, and verifies Budget_Ledger. |
| 3. Uniform Friction: Six wet signatures required regardless of transaction value; 22-day stalls. | 3. Value-Based Gate: Token-verified doGet → doPost portal routes tiered approvals for $5,001–$25,000 USD and > $25,000 USD. |
| 4. Audit Chaos: Manual quarter-end reconciliation delays external statutory audits. | 4. Live Surveillance: AutoCrat issues PO PDF while Looker Studio displays live commitments. |

## 7. AIT Implementation Lab: Automated Requisition, Budget Ledger & PO System

> EXECUTIVE FAST-TRACK — Non-Technical Leaders & Operations Leads
> Skip to Section 8 for AI Governance, Risk Controls & Prompts, or hand Section 7 directly to your Operations/ICT Lead to build in 30 minutes.

### A. Business Scenario

> REGIONAL COMPLIANCE & CURRENCY CALIBRATION — Default USD ($) with Multi-Currency CONFIG
> • International Baseline (USD $): Tier 0 Auto-Approve ≤ $5,000; Tier 1 Dept Head ≤ $25,000; Tier 2 Finance Director / Board > $25,000 (SOX Section 404).
> • Instant Regional Switching (Table BM.4): Swap 3 CONFIG lines for UK (£2,500 / £15,000), EU (€3,000 / €20,000), Nigeria (₦1M / ₦5M), or South Africa (R50k / R250k).

As Lead Financial Systems Consultant, deploy a zero-cost ($0.00 USD) procurement platform inside /AIT_Procurement_Control_System/ that checks departmental balances in real time, routes approvals across configurable governance tiers ($5,000 USD (Tier 1) and $25,000 USD (Tier 2) defaults (regional currency tiers adaptable in two minutes per Table BM.4), issues signed PDF Purchase Orders automatically, and streams live commitments to executive dashboards.

### B. Objectives

- Build a self-validating Purchase Requisition Google Form requiring supplier quotations.
- Code concurrent balance verification against a protected Budget_Ledger sheet.
- Configure dynamic USD-default routing: auto-approval ≤ $5,000 (Tier 1), Department Head $5,001–$25,000 (Tier 2), and Finance Director / Tender Board > $25,000 (adaptable globally via CONFIG and Table BM.4).
- Automate PDF Purchase Order generation and dispatch via AutoCrat and Looker Studio.
### C–F. Environment Spec Box & Expected Outcome

**Chapter 9 Environment Spec Box (Master Drive & OAuth Setup per Chapter 0)**

| Environment Dimension | Chapter 9 Standard Specification |
| :--- | :--- |
| Root Folder & Tree | /AIT_Procurement_Control_System/ (Standard 5 subfolders 01_Forms–05_Dashboards per Ch. 0 Master Setup) |
| Master Sheet & Template Doc | 02_Databases/Procurement_Master_Register (Requisitions, Budget_Ledger, Vendor_Master) • 03_Templates/Purchase_Order_Template |
| Toolkit & Script Engine | Google Workspace + AutoCrat + Looker Studio + Gemini (R.O.C.E.) • Script: Procurement_Fiscal_Engine.gs ($0.00 USD) |

Expected Outcome: A production procurement control platform that rejects over-budget claims at intake, prevents email-scanner false approvals via token-verified doGet → doPost confirmations, commits ledger balances atomically, and dispatches verifiable PDF Purchase Orders automatically.

### G. Folder Structure & Permissions

### Table 9.4: Standardised /AIT_Procurement_Control_System/ Directory & RBAC Policy

| Google Drive Directory Path | Stored Artefact & Access Control Policy |
| :--- | :--- |
| /AIT_Procurement_Control_System/ (Root) | Restricted Shared Drive: Finance Director & System Administrator only. |
| ├── 01_Forms/ | Requisition_Intake_Form (Internal domain staff: submit responses only). |
| ├── 02_Databases/ | Procurement_Master_Register (Finance Director & System Admin Editors; hidden from general staff). |
| ├── 03_Templates/ | Purchase_Order_Template (System Admin Editor; Finance Officers Viewer). |
| ├── 04_Generated_Documents/ | Auto-archived PDF Purchase Orders (Finance Team Editors; emailed to requisitioners). |
| └── 05_Dashboards/ | Executive_Financial_Dashboard (Executive Management, Bursar & Dept Heads Viewers). |

### H. Spreadsheet Setup

Inside 02_Databases/, create Procurement_Master_Register with three structured tabs: (1) Requisitions (Columns A–P: Timestamp | Requisition_ID | Requisitioner_Email | Department | Vendor_Name | Item_Description | Quantity | Unit_Cost | Total_Amount | Budget_Check_Status | Approval_Status | PO_Number | Approver_Notes | PDF_Link | Vendor_Tax_ID | Currency); (2) Budget_Ledger (Department | Annual_Allocation ($) | Committed_Spend ($) [Script-owned via commitBudgetSpend() under LockService] | Actual_Disbursed ($) [Treasury settlement ledger] | Remaining_Balance [=B2-C2-D2]; see Section 10 Template 1 for Formula-Only Alternative if disabling commitBudgetSpend()); and (3) Vendor_Master (Vendor_Name | Tax_ID | Category | Bank_Name | Bank_Account_Number | Compliance_Status).

### Table 9.5: Budget_Ledger Initial Departmental Allocations (Default: USD $ / Adaptable per Table BM.4)

| Department (Col A) | Annual_Allocation ($) | Committed_Spend ($) | Actual_Disbursed ($) | Remaining_Balance (Formula) |
| :--- | :--- | :--- | :--- | :--- |
| Human Resources | 50,000.00 | 4,200.00 | 1,800.00 | =B2-C2-D2 |
| Facilities & Engineering | 120,000.00 | 18,500.00 | 12,000.00 | =B3-C3-D3 |
| Information Technology | 95,000.00 | 14,000.00 | 9,500.00 | =B4-C4-D4 |
| Academic Registry | 65,000.00 | 7,500.00 | 3,200.00 | =B5-C5-D5 |

### I. Column-by-Column Data Mapping

### Table 9.6: Procurement Mapping Schema (Requisitions Tab & AutoCrat Merge Tags)

| Form / Script Source | Requisitions Header | Budget & Validation Logic | AutoCrat Merge Tag |
| :--- | :--- | :--- | :--- |
| Form Auto-Timestamp | Col A: Timestamp | Immutable intake UTC/script timestamp | <<Timestamp>> |
| Script Generated | Col B: Requisition_ID | Atomic REQ-2027-XXXX (PropertiesService) | <<Requisition_ID>> |
| Form: Email Address | Col C: Requisitioner_Email | Auto-collected corporate email | <<Requisitioner_Email>> |
| Form: Department | Col D: Department | Matches Budget_Ledger Col A | <<Department>> |
| Form: Vendor Name | Col E: Vendor_Name | Matches Vendor_Master Col B | <<Vendor_Name>> |
| Form: Item Description | Col F: Item_Description | Technical spec & milestone | <<Item_Description>> |
| Form: Quantity | Col G: Quantity | Validated Number > 0 | <<Quantity>> |
| Form: Unit Cost | Col H: Unit_Cost | Validated Number > 0 | <<Unit_Cost>> |
| Script Calculated | Col I: Total_Amount | Verified against Remaining_Balance | <<Total_Amount>> |
| Script Budget Check | Col J: Budget_Check_Status | BUDGET_VERIFIED / REJECTED_EXCEEDS_BUDGET | — |
| Script / Web App POST | Col K: Approval_Status | PENDING_APPROVAL / APPROVED / REJECTED | <<Approval_Status>> |
| Script Generated | Col L: PO_Number | Atomic PO-2027-XXXXX (PropertiesService) | <<PO_Number>> |
| Approval Action Log | Col M: Approver_Notes | Records Friction Gate justification (map manually in Step 3) | <<Approved_By>> |
| Script Archive URL | Col N: PDF_Link | Drive PDF archive URL written post-merge | — |
| Vendor_Master Lookup | Col O: Vendor_Tax_ID | Header ARRAYFORMULA in O1 (no manual dragging) | <<Tax_ID>> |
| Script Config Currency | Col P: Currency | Stamped from CONFIG.CURRENCY_SYMBOL (default $) | <<Currency>> |

### J. Google Form Configuration

Create Purchase Requisition Intake Portal inside 01_Forms/ capturing: Email Address (auto-collected), Department dropdown, Vendor Name (short text matching Vendor_Master), Item Description (paragraph), Quantity (Number > 0), Unit Cost (Number > 0), and Mandatory Quotation Upload (PDF/Image, max 10 MB). Link responses to Requisitions inside Procurement_Master_Register.

### K. Google Docs Template

**DOCUMENT TEMPLATE — Purchase_Order_Template (03_Templates/)**
```text
OFFICIAL PURCHASE ORDER
PO NUMBER: <<PO_Number>>
REQUISITION ID: <<Requisition_ID>>
DATE ISSUED: <<Timestamp>>
ISSUED TO:
Vendor: <<Vendor_Name>> | Tax ID: <<Tax_ID>>
DELIVERY & BILLING ADDRESS:
Horizon State Polytechnic, Administrative Block 4, Main Campus.
DEPARTMENT: <<Department>> | REQUISITIONER: <<Requisitioner_Email>>
LINE ITEM & VALUATION SUMMARY
- Item Description: <<Item_Description>>
- Quantity: <<Quantity>>
- Unit Cost: <<Currency>><<Unit_Cost>>
- Grand Total: <<Currency>><<Total_Amount>>
AUTHORISATION & APPROVAL
Approval Status: APPROVED
Approved By: <<Approved_By>>
Authorisation Verification Code: <<PO_Number>>-AUTH-VERIFIED
Notice: Electronically generated under AIT Financial Governance Controls. Payment processes
within 30 days of verified Goods Received Note (GRN) and valid tax invoice.
```

### L. AutoCrat Configuration

Open Procurement_Master_Register → Extensions → AutoCrat → New Job named Automated PO Generator Job; select Purchase_Order_Template; map all tags from Table 9.6 (note that <<Requisition_ID>> auto-maps 1:1 to Col B: Requisition_ID, whereas Col M: Approver_Notes → <<Approved_By>> and Col O: Vendor_Tax_ID → <<Tax_ID>> must be matched explicitly in

Step 3); set filename PO_<<PO_Number>>_<<Vendor_Name>> (PDF, Multiple output mode); target 04_Generated_Documents/; set condition Approval_Status EQUALS APPROVED; Share Doc = Yes (PDF attachment—never raw Drive URL—to <<Requisitioner_Email>> so recipients avoid multi-account Drive permission errors) with Subject APPROVED: Purchase Order <<PO_Number>> - <<Vendor_Name>>, and Save.

### M. Google Apps Script: Procurement_Fiscal_Engine.gs

Open Procurement_Master_Register -> Extensions -> Apps Script -> rename the file to Procurement_Fiscal_Engine.gs and paste the hardened script below. Key enterprise safeguards include: (1) primary USD baseline (CONFIG.CURRENCY_SYMBOL = "$", TIER1_THRESHOLD = 5000, TIER2_THRESHOLD = 25000; adaptable in 2 minutes to NGN ₦1,000,000 / ₦5,000,000 or UK/EU/ZAR tiers per Table BM.4), (2) atomic PropertiesService REQ/PO counters and LockService commitBudgetSpend() updates to Budget_Ledger Column C (Remaining_Balance =B2-C2-D2), and (3) bot-immune doGet(e) -> doPost(e) one-time token confirmation so automated corporate email security link-scanners can never approve Purchase Orders prematurely.

**GOOGLE APPS SCRIPT (Procurement_Fiscal_Engine.gs) — Procurement_Fiscal_Engine.gs — Concurrent Budget Guard, Atomic IDs & Token-Secured PO Authorisations**
```javascript
/**
 * AIT CHAPTER 9: AUTOMATED FINANCE, PROCUREMENT & BUDGET ENFORCEMENT ENGINE
 * File: Procurement_Fiscal_Engine.gs (Currency-Parameterised &
 * Token-Secured doGet -> doPost)
 */
const CONFIG = {
  SHEET_REQ: "Requisitions",
  SHEET_BUDGET: "Budget_Ledger",
  SHEET_VENDOR: "Vendor_Master",
  PO_TEMPLATE_DOC_ID: "YOUR_PO_TEMPLATE_DOC_ID",
  ARCHIVE_FOLDER_ID: "YOUR_ARCHIVE_FOLDER_ID",
  CURRENCY_SYMBOL: "$",
    // Default USD ($); adapt per Back Matter Table BM.4 (£, €, ₦, R)
  CURRENCY_CODE: "USD",
  LOCALE: "en-US",
  TIER1_THRESHOLD: 5000.00,  // Tier 0 Auto-Approval Ceiling ($5,000 USD)
  TIER2_THRESHOLD: 25000.00, // Tier 1 Department Head Ceiling ($25,000 USD)
  TIER1_APPROVER: "dept-head@institution.org",
  TIER2_APPROVER: "finance-director@institution.org"
};
/**
 * Escapes $ characters so DocumentApp.Body.replaceText() never misinterprets
 * currency figures ($5,000, $100) as regex capture-group backreferences.
 */
function escapeReplacement_(val) {
  return String(val == null ? "" : val).replace(/\$/g, "$$$$");
}


function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function formatMoney_(amount) {
  return CONFIG.CURRENCY_SYMBOL + Number(amount || 0).toLocaleString(CONFIG
    .LOCALE, { minimumFractionDigits: 2 });
}
function getNextFiscalSeq_(prefixKey, digits) {
  const props = PropertiesService.getScriptProperties();
  const current = parseInt(props.getProperty(prefixKey) || "0", 10);
  const next = current + 1;
  props.setProperty(prefixKey, String(next));
  return Utilities.formatString("%0" + digits + "d", next);
}
function onFormSubmitProcess(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    Logger.log("Lock timeout: " + err.toString());
    return;
  }
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = (e && e.range) ? e.range.getSheet() : ss.getSheetByName(
      CONFIG.SHEET_REQ);
    if (!sheet || sheet.getName() !== CONFIG.SHEET_REQ) return;
    const targetRow = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    const reqEmail = sheet.getRange(targetRow, 3).getValue();
    const dept = sheet.getRange(targetRow, 4).getValue();
    const itemDesc = sheet.getRange(targetRow, 6).getValue();
    const qty = parseFloat(sheet.getRange(targetRow, 7).getValue()) || 0;
    const unitCost = parseFloat(sheet.getRange(targetRow, 8).getValue()) || 0;
    const totalAmount = qty * unitCost;
    sheet.getRange(targetRow, 9).setValue(totalAmount);
    sheet.getRange(targetRow, 16).setValue(CONFIG
      .CURRENCY_SYMBOL); // Col P Currency merge tag
    const year = new Date().getFullYear();
    const reqId = "REQ-" + year + "-" + getNextFiscalSeq_("REQ_SEQ_" + year,
      4);
    sheet.getRange(targetRow, 2).setValue(reqId);
    if (!checkBudgetLedger(dept, totalAmount)) {
      sheet.getRange(targetRow, 10).setValue("REJECTED_EXCEEDS_BUDGET");
      sheet.getRange(targetRow, 11).setValue("AUTO_REJECTED");
      SpreadsheetApp.flush();
      sendBudgetRejectionEmail(reqEmail, reqId, dept, totalAmount);
      return;
    }
    sheet.getRange(targetRow, 10).setValue("BUDGET_VERIFIED");
    const poNumber = "PO-" + year + "-" + getNextFiscalSeq_("PO_SEQ_" +
      year, 5);
    sheet.getRange(targetRow, 12).setValue(poNumber);
    if (totalAmount <= CONFIG.TIER1_THRESHOLD) {
      sheet.getRange(targetRow, 11).setValue("APPROVED");
      sheet.getRange(targetRow, 13).setValue("AUTO_APPROVED_SYSTEM_TIER0");
      commitBudgetSpend(dept, totalAmount);
      SpreadsheetApp.flush();
      sendApprovalConfirmation(reqEmail, reqId, poNumber, totalAmount,
        targetRow);
    } else {
      const verifyToken = Utilities.getUuid();
      PropertiesService.getScriptProperties().setProperty("PO_TOKEN_" +
        reqId, verifyToken);
      sheet.getRange(targetRow, 11).setValue("PENDING_APPROVAL");
      SpreadsheetApp.flush();
      const approver = (totalAmount <= CONFIG.TIER2_THRESHOLD) ? CONFIG
        .TIER1_APPROVER : CONFIG.TIER2_APPROVER;
      sendApprovalRequestEmail(approver, reqId, poNumber, reqEmail, dept,
        itemDesc, totalAmount, targetRow, verifyToken);
    }
  } finally {
    lock.releaseLock();
  }
}
function checkBudgetLedger(dept, requestedAmount) {
  const budgetSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(
    CONFIG.SHEET_BUDGET);
  const data = budgetSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === dept) {
      return parseFloat(data[i][4]) >= requestedAmount;
    }
  }
  return false;
}
/**
 * Script-owned mutation: atomically adds approved spend to Budget_Ledger
 * Col C
 * (Committed_Spend) under LockService. Do NOT mix with Col C SUMIFS formulas.
 */
function commitBudgetSpend(dept, amount) {
  const budgetSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(
    CONFIG.SHEET_BUDGET);
  const data = budgetSheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === dept) {
      const currentCommitted = parseFloat(data[i][2]) || 0;
      budgetSheet.getRange(i + 1, 3).setValue(currentCommitted + amount);
      break;
    }
  }
}
function sendApprovalRequestEmail(approverEmail, reqId, poNumber, reqEmail,
  dept, itemDesc, totalAmount, rowId, verifyToken) {
  if (MailApp.getRemainingDailyQuota() < 1) {
    Logger.log("Daily MailApp quota exhausted; approval email paused for " +
      reqId);
    return;
  }
  const webAppUrl = ScriptApp.getService().getUrl();
  const approveUrl = webAppUrl + "?action=approve&row=" + rowId +
    "&reqId=" + encodeURIComponent(reqId) + "&token=" + encodeURIComponent(
    verifyToken);
  const rejectUrl = webAppUrl + "?action=reject&row=" + rowId + "&reqId=" +
    encodeURIComponent(reqId) + "&token=" + encodeURIComponent(verifyToken);
  const formattedAmt = formatMoney_(totalAmount);
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 580px; margin: 0
      auto; border: 1px solid #cbd5e1; border-radius: 6px; overflow:
      hidden;">
      <div style="background: #1a365d; color: #ffffff; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">Purchase Requisition
          Authorisation Required</h2>
      </div>
      <div style="padding: 24px; color: #1e293b; line-height: 1.6;">
        <p>A verified in-budget requisition awaits your executive
          determination:</p>
        <p><strong>Requisition ID:</strong> ${escapeHtml(reqId)} (Draft
          ${escapeHtml(poNumber)})<br>
           <strong>Department:</strong> ${escapeHtml(dept)} &bull;
             <strong>Requester:</strong> ${escapeHtml(reqEmail)}<br>
           <strong>Description:</strong> ${escapeHtml(itemDesc)}<br>
           <strong>Total Amount:</strong> ${escapeHtml(formattedAmt)}</p>
        <div style="margin: 24px 0; text-align: center;">
          <a href="${approveUrl}" style="background: #1e4e8c; color:
            #ffffff; padding: 12px 24px; text-decoration: none;
            border-radius: 4px; font-weight: bold; margin-right:
            10px;">REVIEW &amp; APPROVE</a>
          <a href="${rejectUrl}" style="background: #c53030; color: #ffffff;
            padding: 12px 24px; text-decoration: none; border-radius: 4px;
            font-weight: bold;">REVIEW &amp; REJECT</a>
        </div>
        <p style="font-size: 12px; color: #64748b;">Security Notice:
          Clicking opens a read-only confirmation portal. Funds commit only
          after you click Confirm via HTTP POST.</p>
      </div>
    </div>
  `;
  MailApp.sendEmail({
    to: approverEmail,
    subject: "ACTION REQUIRED: Purchase Requisition Approval " + reqId +
      " (" + formattedAmt + ")",
    htmlBody: htmlBody
  });
}
/**
 * READ-ONLY VERIFICATION GATE (doGet)
 * Immune to corporate link-prefetch bots: displays requisition summary &
 * submits via POST.
 */
function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) ? e.parameter
    .action.toLowerCase() : "";
  const row = e && e.parameter ? parseInt(e.parameter.row, 10) : NaN;
  const reqId = e && e.parameter ? e.parameter.reqId : "";
  const token = e && e.parameter ? e.parameter.token : "";
  if ((action !== "approve" && action !== "reject") || isNaN(row) ||
    !reqId || !token) {
    return HtmlService.createHtmlOutput(
      "<h3>Invalid or incomplete Requisition verification link.</h3>");
  }
  const storedToken = PropertiesService.getScriptProperties().getProperty(
    "PO_TOKEN_" + reqId);
  if (!storedToken || storedToken !== token) {
    return HtmlService.createHtmlOutput(
      "<h3>Authorisation link expired or already consumed for " +
      escapeHtml(reqId) + ".</h3>");
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG
    .SHEET_REQ);
  const storedReqId = sheet.getRange(row, 2).getValue();
  const currentStatus = sheet.getRange(row, 11).getValue();
  if (storedReqId !== reqId) {
    return HtmlService.createHtmlOutput(
      "<h3>Invalid Requisition Reference.</h3>");
  }
  if (currentStatus !== "PENDING_APPROVAL") {
    return HtmlService.createHtmlOutput("<h3>Requisition " + escapeHtml(
      reqId) + " already processed (" + escapeHtml(currentStatus) +
      ").</h3>");
  }
  const dept = sheet.getRange(row, 4).getValue();
  const vendor = sheet.getRange(row, 5).getValue();
  const itemDesc = sheet.getRange(row, 6).getValue();
  const amount = parseFloat(sheet.getRange(row, 9).getValue()) || 0;
  const poNumber = sheet.getRange(row, 12).getValue();
  const webAppUrl = ScriptApp.getService().getUrl();
  const isApprove = action === "approve";
  return HtmlService.createHtmlOutput(`
    <div style="font-family: Arial, sans-serif; max-width: 540px; margin:
      30px auto; padding: 28px; border: 1px solid #cbd5e1; border-radius:
      6px;">
      <h2 style="margin-top: 0; color: #1a365d;">Confirm Fiscal
        Authorisation</h2>
      <p><strong>Requisition:</strong> ${escapeHtml(reqId)} &bull;
        <strong>PO:</strong> ${escapeHtml(poNumber)}<br>
         <strong>Department:</strong> ${escapeHtml(dept)} &bull;
           <strong>Vendor:</strong> ${escapeHtml(vendor)}<br>
         <strong>Item:</strong> ${escapeHtml(itemDesc)}<br>
         <strong>Total Commitment:</strong> <span style="font-size: 16px;
           font-weight:
           bold;">${escapeHtml(formatMoney_(amount))}</span></p>
      <form method="post" action="${escapeHtml(webAppUrl)}">
        <input type="hidden" name="action" value="${escapeHtml(action)}">
        <input type="hidden" name="row" value="${row}">
        <input type="hidden" name="reqId" value="${escapeHtml(reqId)}">
        <input type="hidden" name="token" value="${escapeHtml(token)}">
        <label style="display: block; font-size: 13px; font-weight: bold;
          margin-bottom: 6px;">Approver Audit Notes &amp; Budget Justification (Required)</label>
        <input type="text" name="notes"
          placeholder="Enter specific budget justification..." required
          style="width: 100%; padding: 8px; margin-bottom: 16px;
          border: 1px solid #cbd5e1; border-radius: 4px;">
        <button type="submit" style="width: 100%; padding: 12px;
          font-weight: bold; color: #ffffff; background:
          ${isApprove ? '#1e4e8c' : '#c53030'}; border: none; border-radius:
          4px; cursor: pointer;">
          ${isApprove ?
            'CONFIRM APPROVE & COMMIT FUNDS' : 'CONFIRM REJECT REQUISITION'}
        </button>
      </form>
    </div>
  `);
}
/**
 * STATE-MUTATING AUTHORISATION ENDPOINT (doPost)
 * Consumes single-use token under LockService, verifies remaining budget,
 * and commits spend.
 */
function doPost(e) {
  const action = (e && e.parameter && e.parameter.action) ? e.parameter
    .action.toLowerCase() : "";
  const row = e && e.parameter ? parseInt(e.parameter.row, 10) : NaN;
  const reqId = e && e.parameter ? e.parameter.reqId : "";
  const token = e && e.parameter ? e.parameter.token : "";
  const notes = (e && e.parameter && e.parameter.notes) ? e.parameter.notes
    .trim() : "";
  if ((action !== "approve" && action !== "reject") || isNaN(row) ||
    !reqId || !token) {
    return HtmlService.createHtmlOutput(
      "<h3>Invalid Requisition POST Payload.</h3>");
  }
  if (!notes) {
    return HtmlService.createHtmlOutput(
      "<h3>Specific budget justification notes are required before committing a fiscal decision.</h3>");
  }
  if (!notes) {
    return HtmlService.createHtmlOutput(
      "<h3>Specific budget justification notes are required before committing a fiscal decision.</h3>");
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    return HtmlService.createHtmlOutput(
      "<h3>System busy processing another authorisation. Please retry in " +
      "a few seconds.</h3>");
  }
  try {
    const props = PropertiesService.getScriptProperties();
    const storedToken = props.getProperty("PO_TOKEN_" + reqId);
    if (!storedToken || storedToken !== token) {
      return HtmlService.createHtmlOutput(
        "<h3>Invalid, expired, or already used verification token for " +
        escapeHtml(reqId) + ".</h3>");
    }
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(
      CONFIG.SHEET_REQ);
    const storedReqId = sheet.getRange(row, 2).getValue();
    const currentStatus = sheet.getRange(row, 11).getValue();
    if (storedReqId !== reqId) {
      return HtmlService.createHtmlOutput(
        "<h3>Invalid Requisition Reference.</h3>");
    }
    if (currentStatus !== "PENDING_APPROVAL") {
      props.deleteProperty("PO_TOKEN_" + reqId);
      return HtmlService.createHtmlOutput("<h3>Requisition " + escapeHtml(
        reqId) + " already processed (" + escapeHtml(currentStatus) +
        ").</h3>");
    }
    // Consume single-use token inside lock before any ledger mutation
    props.deleteProperty("PO_TOKEN_" + reqId);
    const dept = sheet.getRange(row, 4).getValue();
    const amount = parseFloat(sheet.getRange(row, 9).getValue()) || 0;
    const reqEmail = sheet.getRange(row, 3).getValue();
    const poNumber = sheet.getRange(row, 12).getValue();
    if (action === "approve") {
      if (!checkBudgetLedger(dept, amount)) {
        sheet.getRange(row, 10).setValue("REJECTED_EXCEEDS_BUDGET");
        sheet.getRange(row, 11).setValue("AUTO_REJECTED");
        SpreadsheetApp.flush();
        return HtmlService.createHtmlOutput(
          "<h2>Insufficient Budget Remaining for " + escapeHtml(reqId) +
          ".</h2>");
      }
      sheet.getRange(row, 11).setValue("APPROVED");
      sheet.getRange(row, 13).setValue(notes ? ("APPROVED_POST: " +
        notes) : "APPROVED_VIA_PORTAL_POST");
      commitBudgetSpend(dept, amount);
      SpreadsheetApp.flush();
      sendApprovalConfirmation(reqEmail, reqId, poNumber, amount, row);
      return HtmlService.createHtmlOutput("<h2>Requisition " + escapeHtml(
        reqId) + " APPROVED (" + escapeHtml(formatMoney_(amount)) +
        ").</h2><p>Budget commitment logged and Purchase Order PDF " +
        "dispatched.</p>");
    } else {
      sheet.getRange(row, 11).setValue("REJECTED_BY_APPROVER");
      sheet.getRange(row, 13).setValue(notes ? ("REJECTED_POST: " +
        notes) : "REJECTED_VIA_PORTAL_POST");
      SpreadsheetApp.flush();
      sendRejectionNotification(reqEmail, reqId, amount);
      return HtmlService.createHtmlOutput("<h2>Requisition " + escapeHtml(
        reqId) + " REJECTED.</h2>");
    }
  } finally {
    lock.releaseLock();
  }
}
function sendBudgetRejectionEmail(email, reqId, dept, amount) {
  if (MailApp.getRemainingDailyQuota() < 1) return;
  MailApp.sendEmail(email, "REJECTED: " + reqId + " Exceeds Budget",
    "Requisition " + reqId + " (" + formatMoney_(amount) +
      ") exceeded remaining balance for " + dept + ".");
}
function sendRejectionNotification(email, reqId, amount) {
  if (MailApp.getRemainingDailyQuota() < 1) return;
  MailApp.sendEmail(email, "REJECTED: Purchase Requisition " + reqId,
    "Requisition " + reqId + " (" + formatMoney_(amount) +
      ") was declined by the authorising officer.");
}
function generatePurchaseOrderPdf_(sheet, rowNum) {
  const tz = Session.getScriptTimeZone();
  const reqId = sheet.getRange(rowNum, 2).getValue();
  const reqEmail = sheet.getRange(rowNum, 3).getValue();
  const dept = sheet.getRange(rowNum, 4).getValue();
  const vendor = sheet.getRange(rowNum, 5).getValue();
  const itemDesc = sheet.getRange(rowNum, 6).getValue();
  const qty = sheet.getRange(rowNum, 7).getValue();
  const unitCost = sheet.getRange(rowNum, 8).getValue();
  const totalAmt = sheet.getRange(rowNum, 9).getValue();
  const poNumber = sheet.getRange(rowNum, 12).getValue();
  const approvedBy = sheet.getRange(rowNum, 13).getValue();
  const taxId = sheet.getRange(rowNum, 15).getValue();
  const currency = sheet.getRange(rowNum, 16).getValue() || CONFIG
    .CURRENCY_SYMBOL;
  const templateFile = DriveApp.getFileById(CONFIG.PO_TEMPLATE_DOC_ID);
  const archiveFolder = DriveApp.getFolderById(CONFIG.ARCHIVE_FOLDER_ID);
  const copyDoc = templateFile.makeCopy("PO_DRAFT_" + poNumber,
    archiveFolder);
  const poDoc = DocumentApp.openById(copyDoc.getId());
  const body = poDoc.getBody();
  body.replaceText("<<PO_Number>>", escapeReplacement_(String(poNumber)));
  body.replaceText("<<Requisition_ID>>", escapeReplacement_(String(reqId)));
  body.replaceText("<<Timestamp>>", Utilities.formatDate(new Date(), tz,
    "yyyy-MM-dd HH:mm"));
  body.replaceText("<<Vendor_Name>>", escapeReplacement_(String(vendor)));
  body.replaceText("<<Tax_ID>>", escapeReplacement_(String(taxId)));
  body.replaceText("<<Department>>", escapeReplacement_(String(dept)));
  body.replaceText("<<Requisitioner_Email>>",
    escapeReplacement_(String(reqEmail)));
  body.replaceText("<<Item_Description>>",
    escapeReplacement_(String(itemDesc)));
  body.replaceText("<<Quantity>>", escapeReplacement_(String(qty)));
  body.replaceText("<<Currency>>", escapeReplacement_(String(currency)));
  body.replaceText("<<Unit_Cost>>", escapeReplacement_(String(unitCost)));
  body.replaceText("<<Total_Amount>>", escapeReplacement_(String(totalAmt)));
  body.replaceText("<<Approved_By>>", escapeReplacement_(String(approvedBy)));
  poDoc.saveAndClose();
  const pdfFile = archiveFolder.createFile(copyDoc.getAs(MimeType.PDF))
    .setName("PO_" + poNumber + "_" + vendor + ".pdf");
  copyDoc.setTrashed(true);
  return pdfFile;
}
function sendApprovalConfirmation(email, reqId, poNumber, amount, rowNum) {
  if (MailApp.getRemainingDailyQuota() < 1) return;
  const mailPayload = {
    to: email,
    subject: "APPROVED: " + reqId + " (PO: " + poNumber + ")",
    body: "Requisition " + reqId + " (" + formatMoney_(amount) +
      ") is approved. Your official Purchase Order " + poNumber +
      " is attached directly as a PDF."
  };
  const sheet = rowNum ? SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName(CONFIG.SHEET_REQ) : null;
  const existingUrl = sheet ? String(sheet.getRange(rowNum, 14)
    .getValue() || "") : "";
  const urlMatch = existingUrl.match(/[-\w]{25,}/);
  if (urlMatch) {
    const pdfFile = DriveApp.getFileById(urlMatch[0]);
    mailPayload.attachments = [pdfFile.getAs(MimeType.PDF)];
  } else if (sheet && rowNum && CONFIG.PO_TEMPLATE_DOC_ID.indexOf(
    "YOUR_") !== 0 && CONFIG.ARCHIVE_FOLDER_ID.indexOf("YOUR_") !== 0) {
    const pdfFile = generatePurchaseOrderPdf_(sheet, rowNum);
    sheet.getRange(rowNum, 14).setValue(pdfFile.getUrl());
    SpreadsheetApp.flush();
    mailPayload.attachments = [pdfFile.getAs(MimeType.PDF)];
  }
  MailApp.sendEmail(mailPayload);
}
function checkPendingApprovalsReminder() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG
    .SHEET_REQ);
  const data = sheet.getDataRange().getValues();
  const props = PropertiesService.getScriptProperties();
  const todayStr = Utilities.formatDate(new Date(), Session
    .getScriptTimeZone(), "yyyy-MM-dd");
  for (let i = 1; i < data.length; i++) {
    if (MailApp.getRemainingDailyQuota() < 1) break;
    if (data[i][10] === "PENDING_APPROVAL") {
      const reqId = data[i][1];
      const reminderKey = "REMINDER_" + reqId;
      if (props.getProperty(reminderKey) === todayStr) continue;
      const amount = parseFloat(data[i][8]) || 0;
      const approver = (amount <= CONFIG.TIER2_THRESHOLD) ? CONFIG
        .TIER1_APPROVER : CONFIG.TIER2_APPROVER;
      MailApp.sendEmail(approver, "REMINDER: Pending Approval " + reqId,
        "Requisition " + reqId + " (" + formatMoney_(amount) +
          ") remains pending authorisation.");
      props.setProperty(reminderKey, todayStr);
    }
  }
}
```

### N. Trigger & Web App Deployment Setup

Complete the two Apps Script trigger bindings and one Web App deployment inside Procurement_Master_Register → Extensions → Apps Script so automated intake checks, daily escalation reminders, and bot-immune doGet → doPost approvals align with Back Matter Table BM.1:

- 1. Form Submit Trigger (onFormSubmitProcess): Click Triggers (clock icon) → + Add Trigger → Function: onFormSubmitProcess | Deployment: Head | Event source: From spreadsheet | Event type: On form submit → Save and authorise.
- 2. Daily Reminder Trigger (checkPendingApprovalsReminder): Click + Add Trigger → Function: checkPendingApprovalsReminder | Event source: Time-driven | Type: Day timer | Time of day: 9:00 AM to 10:00 AM (09:00 daily) → Save.
- 3. Bot-Immune Web App Deployment: Click Deploy → New deployment → Type: Web app → Description: AIT Procurement Approval Portal v1 → Execute as: Me (script owner account) → Who has access: Anyone (or Anyone within [Organization] strictly when all approvers sign into single-account institutional Chrome profiles). Single-use PropertiesService PO_TOKEN_ keys block unauthorised or prefetcher execution.
**Trigger & Web App Deployment Schedule (Aligned with Back Matter Table BM.1)**

| Binding Type | Handler / Endpoint | Event Source / Schedule | Security & Access Configuration |
| :--- | :--- | :--- | :--- |
| Spreadsheet Trigger | onFormSubmitProcess(e) | From spreadsheet → On form submit | Runs under LockService (30s); assigns REQ/PO IDs & checks Budget_Ledger. |
| Time-Driven Cron | checkPendingApprovalsReminder() | Time-driven → Day timer (09:00 AM daily) | Idempotent daily REMINDER_ cache per reqId + MailApp quota guard. |
| HTTPS Web App | doGet(e) → doPost(e) | Deploy → New deployment → Web app | Execute as: Me \| Who has access: Anyone (or org-only); single-use PO_TOKEN_ + Friction Gate. |

- 1. Form Submit Trigger (onFormSubmitProcess): Click Triggers (clock icon) → + Add Trigger → Function: onFormSubmitProcess | Deployment: Head | Event source: From spreadsheet | Event type: On form submit → Save and authorise.
- 2. Daily Reminder Trigger (checkPendingApprovalsReminder): Click + Add Trigger → Function: checkPendingApprovalsReminder | Event source: Time-driven | Type: Day timer | Time of day: 9:00 AM to 10:00 AM (09:00 daily) → Save.
- 3. Bot-Immune Web App Deployment: Click Deploy → New deployment → Type: Web app → Description: AIT Procurement Approval Portal v1 → Execute as: Me (script owner account) → Who has access: Anyone (or Anyone within [Organization] strictly when all approvers sign into single-account institutional Chrome profiles). Single-use PropertiesService PO_TOKEN_ keys block unauthorised or prefetcher execution.
**Trigger & Web App Deployment Schedule (Aligned with Back Matter Table BM.1)**

| Binding Type | Handler / Endpoint | Event Source / Schedule | Security & Access Configuration |
| :--- | :--- | :--- | :--- |
| Spreadsheet Trigger | onFormSubmitProcess(e) | From spreadsheet → On form submit | Runs under LockService (30s); assigns REQ/PO IDs & checks Budget_Ledger. |
| Time-Driven Cron | checkPendingApprovalsReminder() | Time-driven → Day timer (09:00 AM daily) | Idempotent daily REMINDER_ cache per reqId + MailApp quota guard. |
| HTTPS Web App | doGet(e) → doPost(e) | Deploy → New deployment → Web app | Execute as: Me \| Who has access: Anyone (or org-only); single-use PO_TOKEN_ + Friction Gate. |

### O. Testing & Verification Steps

### Table 9.7: Four-Tier Fiscal Control Verification Scenarios

| Test Case | Submission Input Parameters | Expected System Behaviour |
| :--- | :--- | :--- |
| Test 1: Tier-0 Auto-Approve | Dept: Information Technology \| Qty: 2 \| Unit Cost: $1,200.00 ($2,400.00 USD total) | Auto-approves (<= $5,000 USD Tier 1 ceiling), assigns atomic REQ/PO, locks $2,400.00 in Budget_Ledger Col C. |
| Test 2: Tier-1 Dept Head | Dept: Human Resources \| Qty: 1 \| Unit Cost: $12,500.00 USD | Sets PENDING_APPROVAL; emails tokenised link opening doGet -> doPost confirmation card for Dept Head ($5,001–$25,000 tier). |
| Test 3: Tier-2 Finance Director | Dept: Facilities & Engineering \| Qty: 1 \| Unit Cost: $30,000.00 USD | Sets PENDING_APPROVAL (> $25,000 USD Tier 2 threshold); routes tokenised doGet -> doPost card to Finance Director. |
| Test 4: Over-Budget Block | Dept: Human Resources \| Qty: 50 \| Unit Cost: $1,000.00 ($50,000.00 USD total vs. Remaining Balance) | Sets REJECTED_EXCEEDS_BUDGET; emails instant budget rejection without mutating Budget_Ledger Col C. |

*Nigeria Calibration Note (Table BM.4): When deploying in NGN (₦), set CONFIG.CURRENCY_SYMBOL = "₦", CURRENCY_CODE = "NGN", LOCALE = "en-NG", TIER1_THRESHOLD = 1000000 (Tier 1), and TIER2_THRESHOLD = 5000000 (Tier 2).*

### Figure 9.3: Token-Secured Purchase Order Authorisation Portal (doGet → doPost Confirmation Card)

*Interactive executive approval card blocking automated email security scanners from triggering commitments.*

### P. Troubleshooting & Maintenance

### Table 9.8: Fiscal Engine Diagnostics & Resolution Matrix

| Symptom / Error | Root Cause | Resolution Action |
| :--- | :--- | :--- |
| Script function not found: onFormSubmitProcess or doPost | Trigger bound or Web App deployed prior to saving function updates. | Re-save Procurement_Fiscal_Engine.gs and deploy a New Web App version (Deploy → Manage deployments). |
| Exceeded Email Recipients Quota | Consumer @gmail.com caps MailApp at 100 emails/day (1,500/day on Workspace). | Script verifies MailApp.getRemainingDailyQuota() automatically; upgrade to Google Workspace for high-volume buying. |
| AutoCrat PDF Not Generating | Row 1 header trailing spaces or tag mismatch (including Col P <<Currency>>). | Verify exact match between Purchase_Order_Template and Requisitions Row 1 Columns A–P. |
| Resetting REQ/PO sequences after pilot tests | REQ_SEQ_YYYY and PO_SEQ_YYYY persist atomically in ScriptProperties so deleted test rows never collide. | Reset REQ_SEQ_2027 and PO_SEQ_2027 to 0 in Project Settings → Script Properties right before fiscal go-live. |

### Q. Security & Access Control

- Role-Based Segregation: Restrict Procurement_Master_Register solely to Finance Directors and Systems Administrators; general staff interact exclusively through Google Forms.
- Protected Budget Ranges: Lock Budget_Ledger via Data → Protect sheets and ranges so departmental ceilings cannot be edited manually.
- Tamper-Evident Audit Integrity: System-generated PO codes, one-time POST authorisation notes, and LockService commitments remain locked inside Version History under ISO 37001:2016, SOX, GDPR, POPIA, and NDPA (2023).
### R. Scaling the Solution: Looker Studio Financial Surveillance

### Figure 9.4: Executive Looker Studio Financial & Procurement Surveillance Dashboard

*Live departmental spend, committed obligations, and aged pending-approval surveillance.*

## 8. AI Implementation Lab: Anonymised Quote Comparison & Forensic Risk Screening (R.O.C.E. Framework)

Before evaluating vendor quotes, contracts, or expenditure logs inside Google Gemini Enterprise under the R.O.C.E. Prompt Framework (Role, Objective, Constraint, Evidence), apply the Chapter 0 AIT 4-Gate Privacy Shield (Figure 0.4). Human Procurement Committees retain final award authority.

> GOVERNANCE & COMPLIANCE — AIT 4-Gate Privacy Shield — Chapter 9 Domain Redaction Targets
> Before submitting procurement packets to Gemini, strip and tokenise: (1) Vendor Tax Identification Numbers
> (Tax ID / TIN), CAC Registrations & Bank Account Identifiers → [VENDOR_A], (2) Signatory Personal Names, Emails &
> Director Government/Tax IDs → [DIRECTOR_REDACTED], and (3) Confidential Proprietary Unit Bid Rates where
> competition sensitivity applies → [PRICE_TIER_A].

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 1: Multi-Vendor Value-for-Money (VfM) Comparison Matrix**
```text
ROLE: Senior Industrial Procurement Analyst & VfM Audit Specialist aligned with ISO 20400:2017.
OBJECTIVE: Compare three anonymised supplier quotes across Total Lifecycle Contract Price,
Delivery Lead Time, Warranty & Post-Warranty SLA, Hidden Costs (freight, clearing, installation,
licences), and Technical Compliance.
CONSTRAINT: Use formal British English; evaluate strictly from provided quote figures without
assuming unstated warranty discounts; highlight single-point hidden fees explicitly.
EVIDENCE: [PASTE ANONYMISED QUOTE SUMMARIES FOR VENDOR A, VENDOR B, AND VENDOR C IN CONFIGURED
CURRENCY]
```

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 2: Procurement Contract Compliance & NDPA Risk Audit**
```text
ROLE: Chief Legal & Corporate Compliance Auditor (ISO 31000:2018 & ISO 20400:2017).
OBJECTIVE: Scan the redacted supplier contract draft for commercial liability hazards and verify
mandatory clauses: Liquidated Damages, Nigeria Data Protection Act (2023) safeguards, IP
ownership, and unilateral non-performance termination. Output a High-Risk Clauses Table plus
redrafted safeguard wording.
CONSTRAINT: Rely strictly on supplied contract text in formal British English; flag ambiguous
indemnity shifts as HIGH risk; Human-in-the-Loop legal counsel review is mandatory before
execution.
EVIDENCE: [INSERT REDACTED SUPPLIER CONTRACT DRAFT HERE]
```

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 3: Forensic Split-Requisition & Duplicate Billing Detector**
```text
ROLE: Lead Forensic Accountant & Anti-Bribery Specialist (ISO 37001:2016).
OBJECTIVE: Inspect the anonymised expenditure log to flag: (1) Split-Requisition Structuring
(multiple requests from one unit to one vendor within 14 days sitting just under executive
approval thresholds); (2) Duplicate Invoices (matching items, unit costs, and quantities within
30 days); and (3) Pricing Outliers (> 25% above baseline). Output an Actionable Forensic Audit
Table.
CONSTRAINT: Flag objective numerical anomalies only—do not accuse named individuals of fraud
prior to physical Goods Received Note (GRN) and voucher audit.
EVIDENCE: [INSERT ANONYMISED EXPENDITURE CSV ROWS HERE]
```

> GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 9: Procurement)
> • Failure Mode Observed: Comparing vendor PDF quotes via naive text summary missed a hidden indemnities clause and fabricated a "10% early-payment discount" absent from Vendor B’s bid.
> • Root Cause & Guardrail Fix: Anonymise vendor names ([VENDOR_A]), demand verbatim quote citations per R.O.C.E. line item, and enforce atomic LockService budget ledger checks in code.

## 9. Digital Toolkit

### Table 9.9: Zero-Cost Fiscal & Procurement Control Stack

| Category | Primary Tool | Function in Financial Architecture & Cost Tier |
| :--- | :--- | :--- |
| Data Capture | Google Forms | Self-validating requisition intake portal with mandatory quote upload ($0.00 USD) |
| Database Engine | Google Sheets | Relational ledger: Requisitions, Budget_Ledger & Vendor_Master ($0.00 USD) |
| Automation Engine | Google Apps Script | Concurrent balance lookup, value routing & idempotent Web App approvals ($0.00 USD) |
| Document Engine | AutoCrat Add-on | Automated PDF Purchase Order generation and vendor email dispatch ($0.00 USD) |
| Analytics | Looker Studio | Live departmental budget burn & pending approval surveillance dashboard ($0.00 USD) |
| Intelligence | Google Gemini Enterprise | Multi-quote VfM scoring, NDPA/ISO contract audit & split-order detection ($0.00 USD) |

## 10. Ready-to-Use Templates

**DOCUMENT TEMPLATE — Template 1: Quick Purchase Order Merge Tag Reference & Ledger Roll-Up**
```text
QUICK PO MERGE TAG REFERENCE
OFFICIAL PURCHASE ORDER: <<PO_Number>> | REQ REF: <<Requisition_ID>> | DATE: <<Timestamp>>
SUPPLIER: <<Vendor_Name>> (TIN: <<Tax_ID>>) | DEPARTMENT: <<Department>>
ITEM: <<Item_Description>> | QTY: <<Quantity>> | UNIT PRICE: <<Currency>><<Unit_Cost>> |
TOTAL: <<Currency>><<Total_Amount>>
AUTHORISATION: <<Approved_By>> | VERIFICATION CODE: <<PO_Number>>-AUTH-VERIFIED

BUDGET LEDGER OWNERSHIP OPTIONS (Budget_Ledger Sheet — Choose Option A OR Option B)
Option A (Default Script-Managed Mode — Enabled by commitBudgetSpend() under LockService):
 Col C (Committed_Spend): Leave raw numeric column; written atomically by commitBudgetSpend().
 Col D (Actual_Disbursed): Updated upon Finance/Treasury wire settlement (or cleared against Col C).
 Col E (Remaining_Balance): =B2 - (C2 + D2)

Option B (Formula-Only Alternative — ONLY if you disable commitBudgetSpend() in the script):
 Col C (Pending Reserve): =SUMIFS(Requisitions!$I$2:$I, Requisitions!$D$2:$D, A2,
 Requisitions!$K$2:$K, "PENDING_APPROVAL")
 Col D (Actual Approved): =SUMIFS(Requisitions!$I$2:$I, Requisitions!$D$2:$D, A2,
 Requisitions!$K$2:$K, "APPROVED")
 Col E (Remaining_Balance): =B2 - (C2 + D2)
```

## 11. Standardised AIT Insight Callout Boxes

> AIT STRATEGIC INSIGHT — AIT Strategy: Preventing Maverick Spend Through Frictionless Compliance
> Policy circulars alone never stop off-budget buying; staff bypass rules when paper vouchers take three weeks.
> Making compliant digital intake the fastest route removes operational incentives to bypass controls.

> OPERATIONAL EFFICIENCY — AIT Efficiency: Concurrent vs. Retrospective Budget Control
> Retrospective financial auditing works like an autopsy—it discovers overruns only after cash is spent.
> Concurrent Apps Script checks block budget breaches programmatically at the exact instant a requisition is
> submitted.

> GOVERNANCE & COMPLIANCE — AIT Governance: Tamper-Evident Audit Readiness (ISO 37001:2016)
> Automated workflows record verification codes, requester emails, budget ledger snapshots, and token-verified
> POST approval timestamps inside protected Sheets Version History—cutting external audit preparation from
> weeks to minutes.

## 12. Implementation Checklist

### Table 9.10: Procurement Automation Deployment Checklist

| Deployment Phase | Verification Milestone | Status |
| :--- | :--- | :--- |
| Phase 1: Architecture Setup | Create /AIT_Procurement_Control_System/ and subfolders with least-privilege RBAC permissions. | ☐ |
| Phase 2: Database & Ledgers | Create Procurement_Master_Register with Requisitions (A–P), Budget_Ledger (A–E), and Vendor_Master (A–H). | ☐ |
| Phase 3: Form & PO Template | Configure Requisition Intake Portal with mandatory quote upload and format Purchase_Order_Template with <<Currency>> tags. | ☐ |
| Phase 4: Apps Script & Web App | Paste Procurement_Fiscal_Engine.gs, set CURRENCY_SYMBOL, deploy Web App (doGet + doPost), and bind Form + Daily triggers. | ☐ |
| Phase 5: AutoCrat & Gemini | Configure Automated PO Generator Job (APPROVED) and validate R.O.C.E. redacted quote/contract prompts. | ☐ |
| Phase 6: Testing & Go-Live | Execute Tests 1–4 (Auto-Approve, Tier 1, Tier 2, Over-Budget Block) and connect Looker Studio. | ☐ |

## 13. Build Your Own System

Capstone Build Challenge — Automated Petty Cash Imprest & Expense Disbursement System: Central administration operates a $25,000 USD monthly petty cash imprest hampered by paper chits and missing receipts. Engineer a zero-cost replacement featuring: (1) Google Form capturing Staff Name, Department, Category, Requested Amount ($), and mandatory Receipt Image Upload; (2) Apps Script rejecting single claims > $1,500 USD and verifying cumulative monthly departmental claims stay <= $5,000 USD; (3) Auto-routing <= $250 USD to Cashier and $251–$1,500 USD via token-secured email confirmation to Finance Manager; and (4) AutoCrat issuing PDF Payment Voucher (PV-2027-XXXX). (Localise thresholds via Table BM.4 for NGN/GBP/EUR.)

## 14. Workbook Exercises

- Exercise 9.1 (End-of-Year Budget Dumping Crisis): Two weeks before fiscal year-end, 45 requisitions totalling 300% of remaining funds arrive inside 48 hours. Design a 48-hour fiscal containment protocol and prioritisation script scoring requests by criticality while blocking over-budget commitments.
- Exercise 9.2 (Split-Requisition Fraud Detection): An officer submits four separate requisitions of $4,800 USD each to the same vendor over five days to dodge the $5,000 USD Tier 1 and $25,000 USD Finance Director thresholds. Write Apps Script rolling 14-day vendor/department aggregation logic that freezes matching orders for forensic review.
- Exercise 9.3 (AI Contract Liability Blind Spot): An uncalibrated prompt misses a transit indemnification trap in a $160,000 USD medical equipment contract. Draft a mandatory Human-in-the-Loop Legal Sign-Off Protocol and refine Gemini R.O.C.E. Prompt 2 to isolate risk-transfer clauses.
## 15. Chapter Summary

Re-engineering finance, procurement, compliance, and risk administration turns resource oversight into a strategic organisational capability. Grounded in Principal-Agent Theory, the COSO Internal Control Framework, and the Resource-Based View—aligned with ISO 31000:2018, ISO 20400:2017, ISO 37001:2016, ISO/IEC 27001:2022, SOX, GDPR, POPIA, and the Nigeria Data Protection Act, 2023—Google Workspace enforces real-time budget protection, token-verified inbox approvals, and live spend visibility without licensing outlay (Table 9.11).

### Table 9.11: AIT Maturity Scale Progression in Finance & Procurement

| Maturity Tier | Operational & Control Characteristics |
| :--- | :--- |
| Level 1 – Manual Administration | Paper purchase vouchers, wet physical signatures, retrospective ledger checks. |
| Level 2 – Digitised Administration | Unlinked desktop spreadsheets, email attachments, unmonitored petty cash envelopes. |
| Level 3 – Integrated Administration | Standardised Google Forms intake paired with centralised Sheet registers. |
| Level 4 – Intelligent Administration | Real-time LockService budget lookup, token-secured POST inbox approvals, automated PDF POs. |
| Level 5 – AI-Powered Administration | Redacted Gemini contract risk audits, split-order anomaly alerts, and live Looker Studio analytics. |

> OPERATIONAL EFFICIENCY — Quick Win in 15 Minutes — Add a Rolling 14-Day Split-Order Formula to Your
> Spend Sheet
> In your existing purchase spreadsheet, add one check column right now using =COUNTIFS(E:E, E2, D:D, D2, A:A,
> ">="&(A2-14)) beside Vendor and Department. In ten minutes, any clerk splitting one large invoice into smaller
> orders to dodge approval thresholds lights up automatically.

## 16. References

- Barney, J. B., & Clark, D. N. (2007). Resource-based theory: Creating and sustaining competitive advantage. Oxford University Press.
- Committee of Sponsoring Organizations of the Treadway Commission. (2013). Internal control — Integrated framework. COSO.
- Federal Republic of Nigeria. (2023). Nigeria Data Protection Act, 2023 (Act No. 37). Official Gazette of the Federal Republic of Nigeria, Vol. 110, No. 119. Federal Government Printer.
- International Organization for Standardization. (2016). Anti-bribery management systems — Requirements with guidance for use (ISO Standard No. 37001:2016). https://www.iso.org/standard/65034.html
- International Organization for Standardization. (2017). Sustainable procurement — Guidance (ISO Standard No. 20400:2017). https://www.iso.org/standard/63026.html
- International Organization for Standardization. (2018). Risk management — Guidelines (ISO Standard No. 31000:2018). https://www.iso.org/standard/65694.html
- Jensen, M. C., & Meckling, W. H. (1976). Theory of the firm: Managerial behavior, agency costs and ownership structure. Journal of Financial Economics, 3(4), 305–360. https://doi.org/10.1016/0304-405X(76)90026-X
- Organisation for Economic Co-operation and Development. (2023). Government at a glance 2023. OECD Publishing. https://doi.org/10.1787/3d5c5d31-en
- World Bank. (2024). Business Ready 2024. World Bank Group. https://doi.org/10.1596/978-1-4648-2021-2
---

# CHAPTER 10

### Healthcare, Research, Innovation, Inclusion and Specialised Administration

*PHI-Protected Clinical Triage, Weighted USD ($) IRB Risk Routing & WCAG 2.2 Accessibility SLA Governance “Specialised administrative systems fail when digital workflows separate human dignity and ethical safeguards into disconnected operational silos.”*

**CHAPTER 10 At a Glance**

| Chapter Dimension | Operational & Architectural Scope |
| :--- | :--- |
| Strategic Focus | Re-engineers clinical intake operations, research grant lifecycles, ethics committee (IRB) clearances, R&D innovation pipelines, and workplace accessibility compliance into automated human-centred workflows. |
| Core Domains Covered | Patient triage scoring, weighted monetary (USD-default) grant risk evaluation, IRB routing, ISO 27799:2016, ISO 56002:2019, ISO/IEC 40500:2025 & W3C WCAG 2.2 compliance, HIPAA, GDPR, POPIA & NDPA (2023), and SLA inclusion monitoring. |
| AIT Maturity Scale Movement | Advances specialised administration from paper clinical folders, stalled grant spreadsheets, and unmonitored accommodation emails (Level 1) to automated risk routing, PHI-redacted Google Gemini summarisation, and live SLA dashboards (Level 5). |
| Primary Hands-On Build | An end-to-end Healthcare Triage, Research Grant Clearance, and Workplace Inclusion Tracking System (/AIT_Specialised_Admin_System/ and Clinical_Grant_Inclusion_Engine.gs) built at $0.00 USD licensing cost. |

## 1. Learning Objectives

Upon completing this chapter and constructing the specialised administrative system, hospital administrators, research grant managers, innovation hub coordinators, inclusion officers, and students will be able to:

- Analyse: Diagnose operational bottlenecks, ethical oversight gaps, and accessibility barriers across healthcare clinics, research directorates, and workplace inclusion units.
- Design: Architect multi-tier digital workflows compliant with ISO 27799:2016, ISO/IEC 27001:2022, HIPAA, GDPR, POPIA, and the Nigeria Data Protection Act, 2023 health informatics security, ISO 56002:2019 innovation management, and ISO/IEC 40500:2025 / W3C WCAG 2.2 accessibility standards.
- Implement: Build WCAG-compliant Google Forms portals, two-tab relational trackers, and automated PDF clearance certificates using Google Workspace and AutoCrat.
- Create: Programme concurrency-safe Google Apps Script routines for unique tracking IDs (GRT-2027-XXXX and ACC-2027-XXXX), weighted USD ($) risk scoring, SLA deadline computation, and overdue escalations.
- Apply & Evaluate: Apply Google Gemini enterprise prompts with mandatory local PHI/PII redaction to translate technical research abstracts, draft accessible patient notices, and audit digital accessibility.
- Create & Evaluate: Construct a live Looker Studio Executive Control Centre monitoring grant funding portfolios, clinical throughput, and workplace inclusion SLA fulfilment rates.
## 2. Introduction

Seven days before a quarterly research disbursement deadline, a national academic hospital came within hours of losing $120,000 USD in frozen clinical trial funding—because a physical Institutional Review Board (IRB) ethics renewal folder had vanished in transit between three faculty offices. During that same month, an outpatient clinic patient waited 45 minutes at a crowded reception desk while a disabled technician’s accommodation request sat unacknowledged for 30 days in a generic email inbox. Historically, specialised units answered strict statutory duties (such as the Nigeria Data Protection Act, 2023 and health security controls) with defensive bureaucracy—adding duplicate paper desks and opaque signature jackets. Modern Administrative Information Technology (AIT) transforms defensive compliance into proactive operational care: automating ethical risk routing, accessible WCAG 2.2 intake, and SLA escalation at $0.00 USD licensing cost (World Health Organization [WHO], 2021).

## 3. Academic Foundation

Three foundational management, governance, and universal design frameworks guide the engineering of specialised administrative systems (Table 10.1):

### Table 10.1: Theoretical Foundations of Specialised Healthcare, Research & Inclusion Administration

| Theoretical Framework | Core Principle & Practical Administrative Translation |
| :--- | :--- |
| 1. Sociotechnical Systems (STS) Theory (Trist & Bamforth, 1951; Carayon et al., 2020) | Jointly optimises technical automation (scripts, cloud forms) with social and ethical oversight (clinicians, IRB committees, human empathy). |
| 2. Principal-Agent Theory in Governance (Jensen & Meckling, 1976; Eisenhardt, 1989) | Reduces information asymmetry across grant stewardship and clinical units via automated audit logs and milestone SLA tracking. |
| 3. Universal Design & Institutional Inclusion (Burgstahler, 2021; CAST, 2024) | Embeds WCAG 2.2 accessibility natively into intake portals, certificates, and dashboards rather than retrofitting adjustments later. |

Sociotechnical Systems theory establishes that clinical and ethics reliability requires automation to amplify—never replace—human moral judgement (Carayon et al., 2020). Simultaneously, embedding Universal Design (Burgstahler, 2021; CAST, 2024) alongside Principal-Agent milestone transparency (Eisenhardt, 1989) prevents research grant freezes while removing structural exclusion at intake.

## 4. Industry Perspective & Workplace Reality

Global health agencies, research sponsors, and industrial enterprises align specialised administrative workflows with three international standards alongside global health and data privacy laws including HIPAA, GDPR, POPIA, and NDPA 2023 (WHO, 2021; World Wide Web Consortium [W3C], 2023; Federal Republic of Nigeria, 2023;

Table 10.2):

- ISO 27799:2016 (Health Informatics — Information Security Management in Health): Defines organisational and technical controls safeguarding Personal Health Information (PHI) across electronic clinical intake and triage systems (International Organization for Standardization [ISO], 2016).
- ISO 56002:2019 (Innovation Management System — Guidance): Structures how institutions capture, evaluate, and govern industrial R&D and innovation proposals (ISO, 2019).
- ISO/IEC 40500:2025 & W3C WCAG 2.2 (Web Content Accessibility Guidelines): Formally codified in ISO/IEC 40500:2025 (Second Edition) adopting the W3C Web Content Accessibility Guidelines (WCAG 2.2) Recommendation for screen-reader markup, keyboard navigation, contrast ratios, and plain-language clarity (ISO, 2025; W3C, 2023).
### Table 10.2: Global & Industrial Benchmarks — Traditional Friction vs. Modern AIT Standard

| Specialised Domain | Traditional Administrative Friction | Modern AIT Operational Standard |
| :--- | :--- | :--- |
| Healthcare & Clinical Ops | Manual reception check-ins, paper case notes, phone-based routing, lobby congestion. | WCAG-compliant digital intake, automated urgency scoring, ISO 27799 logs, live clinic alerts. |
| Research Grants & Ethics (IRB) | Physical ethics signature folders, manual spreadsheets, missed milestone renewals. | Weighted USD ($) risk-tier routing (Exempt, Expedited, Full IRB), automated PDF clearance. |
| Workplace Inclusion & Accessibility | Unmonitored accommodation inboxes, inaccessible PDFs, 30-day adjustment lags. | Self-service accessible portals aligned with ISO/IEC 40500:2025 and WCAG 2.2, automated SLA timers. |

### 4.1 Workplace Reality

Across outpatient clinics, research directorates, and inclusion offices, four recurring bottlenecks undermine speed and equity (Table 10.3):

### Table 10.3: Chronic Workplace Friction Points in Specialised Administration

| Operational Area | Daily Workplace Bottleneck | Institutional & Human Impact |
| :--- | :--- | :--- |
| 1. Patient Intake Desk | 45-minute multi-page paper registration followed by manual typing into legacy tools. | Severe waiting-room queues, transcription errors, and delayed clinical triage. |
| 2. Research Grant Office | Physical IRB signature folders moved by internal mail across faculty offices. | Up to 60-day ethics delays and frozen research grant disbursements. |
| 3. Workplace Inclusion Unit | Staff accommodation requests sit in shared email inboxes with zero SLA monitoring. | 30-day lags for assistive equipment and statutory accessibility non-compliance. |
| 4. Executive Directorate | Disconnected spreadsheets across clinics, labs, and HR units. | Zero live SLA visibility; staff lose days compiling manual quarterly reports. |

## 5. Case Study: Digital Transformation at St. Elizabeth Academic Health & Research Centre

Opening Scene: At 07:45 on a Tuesday morning, Dr. Aris Thorne—Director of Research Governance & Clinical Informatics at St. Elizabeth Academic Health & Research Centre (a composite institutional profile handling over 35,000 outpatient visits annually, administering 120 active clinical and industrial research grants valued at $29M USD, and operating an innovation hub and workplace inclusion directorate)—arrived in the outpatient lobby to inspect two simultaneous breakdowns: thirty-five clinic patients queueing 45 minutes with clipboards while a $420,000 USD multi-centre grant renewal faced suspension because a signed paper IRB clearance folder had disappeared between campus blocks.

Institutional Context & Baseline Challenge: Manual clinic registration averaged 45 minutes per patient, physical IRB folders took 60 days (freezing 15% of active grants over missed milestones), and staff disability accommodation requests lingered 30 days in generic email queues.

The AIT Intervention: Dr. Thorne led the deployment of an integrated Google Workspace platform (Forms, Sheets, Apps Script, AutoCrat, Looker Studio) at $0.00 USD licensing cost—compressing triage, ethics routing, and inclusion fulfilment while saving 1,400 administrative hours annually ($35,000 USD/yr) (Table 10.4):

### Table 10.4: St. Elizabeth Academic Health & Research Centre — Pre-AIT vs. Post-AIT Outcomes

| Operational Performance Metric | Pre-AIT Manual Baseline | Post-AIT Automated Standard | Verified Operational Gain |
| :--- | :--- | :--- | :--- |
| Patient Intake & Triage Duration | 45 Minutes (Paper Forms) | 4 Minutes (Digital Triage) | 91% faster check-in; +22% clinic capacity |
| Research Grant Funding Freeze Rate | 15.0% Annual Suspension | 0.8% Non-Compliance Rate | 99.2% active grant milestone compliance |
| Workplace Accommodation SLA | 30 Days Average Lag | 48 Hours Resolution Time | 100% statutory SLA fulfilment |
| IRB Ethics Clearance Turnaround | 60 Days Physical Routing | 8 Days Automated Routing | 86.7% reduction in ethics approval lag |

## 6. Workflow Model

Moving from disconnected Level 1–2 paper silos to an accessible, rule-driven Level 4–5 cloud ecosystem transforms institutional speed and ethical stewardship (Figure 10.1):

### Figure 10.1: Current State (Level 1–2 Defensive Paper Silos) vs. Future State (Level 4–5 Human-Centred AIT)

*Comparison of intake accessibility, deterministic risk scoring, IRB clearance routing, and live SLA oversight.*

| Current State: Defensive Paper Silos (Level 1–2) | Future State: Automated Ethical Care (Level 4–5) |
| :--- | :--- |
| 1. Inaccessible Intake: Paper patient forms, bulky grant packets, and unmonitored accommodation emails. | 1. WCAG 2.2 Forms: Accessible portals enforce HIPAA/GDPR/NDPA consent & numeric validation cleanly. |
| 2. Manual Re-Keying: Clerks re-type into local desktop files; unindexed naming. | 2. LockService IDs: Master_Admin_Tracker logs entry and assigns GRT-2027 / ACC-2027 IDs. |
| 3. Subjective Triage: Physical IRB packets stall 60 days; zero 48-hour inclusion countdown. | 3. Risk & SLA Engine: Weighted USD ($) + human-subject formula assigns Tier 1/2/3 IRB or +2d/+5d SLA. |
| 4. Quarterly Blindness: Staff spend days compiling manual quarterly spreadsheet totals. | 4. AutoCrat + Control: PDF clearance certificates issued instantly; Looker Studio tracks SLAs live. |

## 7. AIT Implementation Lab: Healthcare Intake, Research Grant Approval & Inclusion Management System

> EXECUTIVE FAST-TRACK — Non-Technical Leaders & Operations Leads
> Skip to Section 8 for AI Governance, Risk Controls & Prompts, or hand Section 7 directly to your Operations/ICT Lead to build in 30 minutes.

This capstone implementation lab integrates two high-stakes workflows inside /AIT_Specialised_Admin_System/: (1) Research Grant & IRB Ethics Risk Screening, and (2) Clinical Intake & Workplace Accessibility SLA Enforcement (Figure 10.2).

> REGIONAL COMPLIANCE & CLINICAL PRIVACY — HIPAA, NDPA 2023 & ISO 27799
> • United States (HIPAA): Execute a Google Workspace Business Associate Agreement (BAA) before logging clinical accommodation notes.
> • Nigeria (NDPA 2023) & UK/EU GDPR: Treat patient disability & medical disclosures as Special Category Data—transmit only ACC-2027-XXXX IDs in email.

### Figure 10.2: End-to-End Specialised Administrative System Architecture

*Five-layer zero-cost workflow unifying Grant Research Clearance, Clinical Inclusion SLAs, and Looker Studio Control.*

| Workflow Stage | Automated Action & Governance Scope |
| :--- | :--- |
| 1. Layer 1: Accessible Portals | Research_Grant_Application_Form & Clinical_Inclusion_Intake_Form (WCAG 2.2). |
| 2. Layer 2: Master Tracker | Master_Admin_Tracker (Grant_Research_Log & Clinical_Inclusion_Tracker). |
| 3. Layer 3: Risk & SLA Engine | Clinical_Grant_Inclusion_Engine.gs computes GRT/ACC IDs, risk score & SLAs. |
| 4. Layer 4: Certificate Merge | AutoCrat + Grant_And_Accommodation_Approval_Template compiles official PDFs. |
| 5. Layer 5: Control Centre | Looker Studio displays active portfolio ($29M USD), IRB queues & inclusion SLA %. |

### A. Business Scenario

St. Elizabeth Academic Health & Research Centre requires a unified, low-code system governing two workflows: ingesting research grants with weighted USD ($) funding (> $100,000 USD and > $500,000 USD) and human-subject screening to route IRB tiers and PDF clearance certificates; and logging clinical/staff accommodation requests with strict 2-day (Critical/High) and 5-day (Medium/Low) SLA tracking.

### B. Objectives

- Automate intake across grant and inclusion portals with zero manual re-keying.
- Generate unique IDs under LockService (GRT-2027-XXXX for grants; ACC-2027-XXXX for inclusion cases).
- Compute weighted risk scores combining requested grant amounts (> $100,000 USD [+30 pts] and > $500,000 USD [+20 pts]) with human-subject participation (+40 pts).
- Issue automated PDF clearance certificates via AutoCrat and monitor inclusion SLAs daily via Looker Studio.
### C–F. Environment Spec Box & Expected Outcome

**Chapter 10 Environment Spec Box (Master Drive & OAuth Setup per Chapter 0)**

| Environment Dimension | Chapter 10 Standard Specification |
| :--- | :--- |
| Root Folder & Tree | /AIT_Specialised_Admin_System/ (Standard 5 subfolders 01_Forms–05_Dashboards per Ch. 0 Master Setup) |
| Master Sheet & Template Doc | 02_Databases/Master_Admin_Tracker (Grant_Research_Log & Clinical_Inclusion_Tracker) • 03_Templates/Grant_And_Accommodation_Approval_Template |
| Toolkit & Script Engine | WCAG Forms + AutoCrat (5/15m timer) + Gemini (R.O.C.E.) • Script: Clinical_Grant_Inclusion_Engine.gs ($0.00 USD) |

Expected Outcome: A privacy-protected operational platform issuing atomic PropertiesService GRT/ACC IDs, scoring grant risks across currency-parameterised thresholds, routing IRB ethics packets, enforcing +2d/+5d inclusion SLAs, and streaming WCAG-aware executive KPIs.

### G. Folder Structure & Permissions

### Table 10.5: Standardised /AIT_Specialised_Admin_System/ Directory & RBAC Policy

| Google Drive Directory Path | Stored Artefact & Role-Based Access Policy |
| :--- | :--- |
| /AIT_Specialised_Admin_System/ (Root) | Restricted Shared Drive: AIT System Administrators & Governance Managers only. |
| ├── 01_Forms/ | Research_Grant_Application_Form & Clinical_Inclusion_Intake_Form (WCAG 2.2 compliant). |
| ├── 02_Databases/ | Master_Admin_Tracker (Grant_Research_Log & Clinical_Inclusion_Tracker; Editors restricted). |
| ├── 03_Templates/ | Grant_And_Accommodation_Approval_Template (Admins Editor; Approvers Viewer). |
| ├── 04_Generated_Documents/ | Official archived PDF Clearance Certificates (Restricted; emailed to PIs/Applicants). |
| └── 05_Dashboards/ | Executive_AIT_Control_Centre (Executive Leadership, Deans & Clinical Directors Viewer). |

### H. Spreadsheet Setup

### Table 10.6: Master_Admin_Tracker Multi-Tab Schema (Grant_Research_Log & Clinical_Inclusion_Tracker)

| Col | Tab 1: Grant_Research_Log Header | Col | Tab 2: Clinical_Inclusion_Tracker Header |
| :--- | :--- | :--- | :--- |
| A | Timestamp | A | Timestamp |
| B | Grant ID (GRT-2027-XXXX) | B | Case ID (ACC-2027-XXXX) |
| C | Principal Investigator | C | Applicant Name |
| D | PI Email | D | Contact Email |
| E | Department | E | Category (Assistive Tech / Physical Access / Clinical) |
| F | Project Title | F | Accommodation Requested |
| G | Requested Amount ($) | G | Urgency Level (Critical / High / Medium / Low) |
| H | Human Subjects Involved (Yes/No) | H | Assigned Officer |
| I | Ethics Review Status | I | Fulfilment Status |
| J | Calculated Risk Score | J | SLA Deadline (YYYY-MM-DD) |
| K | Approval Routing Tier | K | Notes & Audit Trail |
| L–M | L: Approval Status \| M: Certificate Link | — | — |
| N | Currency (Stamped via CONFIG) | — | — |

### I. Column-by-Column Data Mapping

### Table 10.7: Grant_Research_Log Weighted Risk Logic & AutoCrat Merge Tags

| Intake Form / Script Source | Grant_Research_Log Header | Apps Script Logic | AutoCrat Merge Tag |
| :--- | :--- | :--- | :--- |
| PI Name | Principal Investigator (Col C) | Auto-trim whitespace | <<PI_Name>> |
| PI Email | PI Email (Col D) | Institutional email check | <<PI_Email>> |
| Department | Department (Col E) | Clinical / Academic unit | <<Department>> |
| Project Title | Project Title (Col F) | Proposal title string | <<Project_Title>> |
| Requested Funding | Requested Amount (Col G) | +30 if > Tier 1 ($100,000); +20 if > Tier 2 ($500,000) | <<Amount>> |
| Human Subjects? | Human Subjects Involved (Col H) | +40 Risk Score if Yes | <<Human_Sub>> |
| Script Generated | Grant ID (Col B) | Atomic GRT-2027-XXXX (PropertiesService) | <<Grant_ID>> |
| Script Calculated | Calculated Risk Score (Col J) | Baseline 10 + weighted triggers | <<Risk_Score>> |
| Script Assigned | Approval Routing Tier (Col K) | Tier 1 (<40), Tier 2 (40–69), Tier 3 (≥70) | <<Tier>> |
| Script / IRB Status | Approval Status (Col L) | Approved (Exempt) / Pending IRB | <<Approval_Status>> |
| Script Config | Currency (Col N) | Stamped from CONFIG.CURRENCY_SYMBOL (default $) | <<Currency>> |

> LOCALIZED REGIONAL CALIBRATION NOTE — GRANT RISK THRESHOLDS (TABLE BM.4)
> Primary handbook tables calibrate Risk Thresholds in US Dollars (RISK_THRESHOLD_1 = 100000 [+30 pts]; RISK_THRESHOLD_2 = 500000 [+20 pts]). For Nigerian institutional deployments (NGN ₦), set CONFIG.CURRENCY_SYMBOL = "₦ ", LOCALE = "en-NG", RISK_THRESHOLD_1 = 100000000 (₦100,000,000), and RISK_THRESHOLD_2 = 500000000 (₦500,000,000).

### J. Google Form Configuration

Inside 01_Forms/, build Form 1 (Research Grant & Ethics Submission Portal linked to Grant_Research_Log) capturing Investigator Info, Proposal Specifications (Funding Amount > 0, Abstract), and Ethics Screening (Human Participants Yes/No, Personal Health Data Yes/No, Mandatory HIPAA / GDPR / HIPAA / GDPR / NDPA / ISO 27799 Compliance Consent). Build Form 2 (Clinical & Workplace Inclusion Intake Portal linked to Clinical_Inclusion_Tracker) capturing Applicant Name, Contact Email, Category (Assistive Tech / Physical Access / Clinical), Accommodation Requested, and Urgency Level (Critical / High / Medium / Low).

### K. Google Docs Template

**DOCUMENT TEMPLATE — Grant_And_Accommodation_Approval_Template (03_Templates/)**
```text
ST. ELIZABETH ACADEMIC HEALTH & RESEARCH CENTRE
OFFICIAL RESEARCH GRANT & ETHICS CLEARANCE CERTIFICATE
DOCUMENT IDENTIFIER: <<Grant_ID>>
DATE ISSUED: <<Timestamp>>
1. INVESTIGATOR & PROJECT INFORMATION
Principal Investigator: <<PI_Name>>
Department: <<Department>>
Project Title: <<Project_Title>>
Funding Approved: <<Currency>><<Amount>>
2. GOVERNANCE & ETHICS ASSESSMENT
Human Subjects Involved: <<Human_Sub>>
Calculated Risk Score: <<Risk_Score>>
Assigned Approval Tier: <<Tier>>
Final Status: <<Approval_Status>>
3. COMPLIANCE MANDATE
This certificate confirms that the proposal referenced above has completed official
administrative and ethical evaluation under ISO 27799:2016, the Nigeria Data Protection Act
(2023), and institutional IRB governance standards.
AUTHORISED SIGNATURE:
Dr. Aris Thorne, Director of Research Governance
St. Elizabeth Academic Health & Research Centre
```

### L. AutoCrat Configuration

Open Master_Admin_Tracker → Extensions → AutoCrat → New Job named Research_Grant_Certificate_Engine; select Grant_And_Accommodation_Approval_Template; map <<Grant_ID>>, <<Timestamp>>, <<PI_Name>>, <<Department>>, <<Project_Title>>, <<Currency>>, <<Amount>>, <<Human_Sub>>, <<Risk_Score>>, <<Tier>>, and <<Approval_Status>>; set File Name Grant_Certificate_<<Grant_ID>>_<<PI_Name>> (PDF, Multiple output mode); target 04_Generated_Documents/; set Merge Condition Approval_Status EQUALS Approved (Exempt) (and re-run upon IRB approval for Tier 2/3); and set Share Doc = Yes (As: PDF attachment to <<PI_Email>>, never as a raw Google Drive URL that triggers multi-account permission errors). Important Trigger Race-Condition Rule: Because AutoCrat’s built-in form trigger can occasionally evaluate a newly submitted row milliseconds before onFormSubmitTrigger(e) writes Approved (Exempt) to Column L, set Run on form trigger = NO and enable Run on time trigger = YES (5-minute or 15-minute schedule), then click Save. This guarantees Tier 1 clearance certificates always pick up complete risk scores and approval statuses.

### M. Google Apps Script: Clinical_Grant_Inclusion_Engine.gs

Open Extensions → Apps Script inside Master_Admin_Tracker, rename the file to Clinical_Grant_Inclusion_Engine.gs, and paste the hardened script below (incorporating CONFIG.CURRENCY_SYMBOL for global calibration, atomic PropertiesService GRT/ACC counters inside LockService, MailApp.getRemainingDailyQuota() guards, and aligned Session.getScriptTimeZone() SLA deadlines):

**GOOGLE APPS SCRIPT (Clinical_Grant_Inclusion_Engine.gs) — Clinical_Grant_Inclusion_Engine.gs — Atomic IDs, Weighted Risk Scoring & Inclusion SLA Engine**
```javascript
/**
 * ST. ELIZABETH ACADEMIC HEALTH & RESEARCH CENTRE
 * File: Clinical_Grant_Inclusion_Engine.gs
 * Handles LockService + PropertiesService Atomic IDs, Weighted Risk Scoring,
 * Currency Parameterisation, Ethics Routing & SLA Monitoring.
 * Note: Ensure Apps Script Project Settings timezone matches your
 * institution (e.g., America/New_York, Europe/London, or Africa/Lagos).
 */
const CONFIG = {
  GRANT_SHEET: "Grant_Research_Log",
  INCLUSION_SHEET: "Clinical_Inclusion_Tracker",
  CURRENCY_SYMBOL: "$",
    // Default USD ($); adapt per Back Matter Table BM.4
  CURRENCY_CODE: "USD",
  LOCALE: "en-US",
  RISK_THRESHOLD_1: 100000,  // >$100,000 USD adds +30 risk points
  RISK_THRESHOLD_2: 500000   // >$500,000 USD adds +20 risk points
};
function getNextSpecialisedSeq_(prefixKey) {
  const props = PropertiesService.getScriptProperties();
  const current = parseInt(props.getProperty(prefixKey) || "0", 10);
  const next = current + 1;
  props.setProperty(prefixKey, String(next));
  return Utilities.formatString("%04d", next);
}
function onFormSubmitTrigger(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    Logger.log("Lock timeout: " + err.toString());
    return;
  }
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = (e && e.range) ? e.range.getSheet() : ss.getActiveSheet();
    const targetRow = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    const sheetName = sheet.getName();
    if (sheetName === CONFIG.GRANT_SHEET) {
      processResearchGrantSubmission(sheet, targetRow);
    } else if (sheetName === CONFIG.INCLUSION_SHEET) {
      processInclusionSubmission(sheet, targetRow);
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}
function processResearchGrantSubmission(sheet, targetRow) {
  const piName = sheet.getRange(targetRow, 3).getValue().toString().trim();
  const piEmail = sheet.getRange(targetRow, 4).getValue().toString().trim();
  const projectTitle = sheet.getRange(targetRow, 6).getValue();
  const requestedAmount = parseFloat(sheet.getRange(targetRow, 7)
    .getValue()) || 0;
  const humanSubjects = sheet.getRange(targetRow, 8).getValue();
  const year = new Date().getFullYear();
  const grantID = "GRT-" + year + "-" + getNextSpecialisedSeq_("GRT_SEQ_" +
    year);
  sheet.getRange(targetRow, 2).setValue(grantID);
  sheet.getRange(targetRow, 14).setValue(CONFIG
    .CURRENCY_SYMBOL); // Col N Currency merge tag
  let riskScore = 10;
  if (requestedAmount > CONFIG.RISK_THRESHOLD_1) riskScore += 30;
  if (requestedAmount > CONFIG.RISK_THRESHOLD_2) riskScore += 20;
  if (humanSubjects.toString().trim()
    .toLowerCase() === "yes") riskScore += 40;
  sheet.getRange(targetRow, 10).setValue(riskScore);
  let ethicsStatus = "";
  let routingTier = "";
  let approvalStatus = "";
  if (riskScore >= 70) {
    ethicsStatus = "Full IRB Committee Assigned";
    routingTier = "Tier 3: Full IRB Committee Review";
    approvalStatus = "Pending IRB Review";
    sendApprovalEmail(piEmail, piName, grantID, projectTitle, routingTier,
      requestedAmount);
  } else if (riskScore >= 40) {
    ethicsStatus = "Expedited Ethics Screening";
    routingTier = "Tier 2: Expedited Departmental Review";
    approvalStatus = "Pending Department Sign-off";
    sendApprovalEmail(piEmail, piName, grantID, projectTitle, routingTier,
      requestedAmount);
  } else {
    ethicsStatus = "Exempt from IRB Review";
    routingTier = "Tier 1: Administrative Exempt Approval";
    approvalStatus = "Approved (Exempt)";
    sendDirectApprovalNotification(piEmail, piName, grantID, projectTitle,
      requestedAmount);
  }
  sheet.getRange(targetRow, 9).setValue(ethicsStatus);
  sheet.getRange(targetRow, 11).setValue(routingTier);
  sheet.getRange(targetRow, 12).setValue(approvalStatus);
}
function processInclusionSubmission(sheet, targetRow) {
  const year = new Date().getFullYear();
  const caseID = "ACC-" + year + "-" + getNextSpecialisedSeq_("ACC_SEQ_" +
    year);
  sheet.getRange(targetRow, 2).setValue(caseID);
  const urgency = sheet.getRange(targetRow, 7).getValue().toString().trim()
    .toLowerCase();
  const slaDeadline = new Date();
  const slaDays = (urgency === "high" || urgency === "critical") ? 2 : 5;
  slaDeadline.setDate(slaDeadline.getDate() + slaDays);
  const tz = Session.getScriptTimeZone();
  sheet.getRange(targetRow, 9).setValue("Logged / In Progress");
  sheet.getRange(targetRow, 10).setValue(Utilities.formatDate(slaDeadline,
    tz, "yyyy-MM-dd"));
}
function sendApprovalEmail(email, name, id, title, tier, amount) {
  if (MailApp.getRemainingDailyQuota() < 1) {
    Logger.log("Daily MailApp quota exhausted; review email queued for " +
      id);
    return;
  }
  const formattedAmt = CONFIG.CURRENCY_SYMBOL + Number(amount || 0)
    .toLocaleString(CONFIG.LOCALE);
  const subject = "ACTION REQUIRED: Research Grant Review [" + id + "] - " +
    tier;
  const body =
    "Dear Investigator " + name + ",\n\n" +
    "Your grant proposal titled '" + title + "' (ID: " + id +
      " | Budget: " + formattedAmt + ") has been logged.\n\n" +
    "Governance Screening Result: " + tier + ".\n" +
    "Current Status: Pending Evaluation.\n\n" +
    "The review committee has been notified. Your official clearance " +
      "certificate will follow once approved.\n\n" +
    "Best regards,\nResearch Governance Directorate\nSt. Elizabeth " +
      "Academic Health & Research Centre";
  MailApp.sendEmail(email, subject, body);
}
/**
 * Dispatches immediate Tier 1 Exempt notice. Note: certUrl is reserved for
 * the
 * post-merge 5-minute AutoCrat batch dispatch (pass null on immediate
 * trigger).
 */
function sendDirectApprovalNotification(email, name, id, title, amount,
  certUrl) {
  if (MailApp.getRemainingDailyQuota() < 1) {
    Logger.log("Daily MailApp quota exhausted; exempt notice queued for " +
      id);
    return;
  }
  const formattedAmt = CONFIG.CURRENCY_SYMBOL + Number(amount || 0)
    .toLocaleString(CONFIG.LOCALE);
  const mailPayload = {
    to: email,
    subject: "APPROVED: Research Grant Clearance [" + id + "]",
    body:
      "Dear Investigator " + name + ",\n\n" +
      "Your grant proposal titled '" + title + "' (ID: " + id +
        " | Budget: " + formattedAmt +
        ") qualifies for Tier 1: Administrative Exempt Approval.\n\n" +
      "Your official PDF clearance certificate is attached directly (or " +
        "queued by the 5-minute AutoCrat batch attachment service).\n\n" +
      "Best regards,\nResearch Governance Directorate\nSt. Elizabeth " +
        "Academic Health & Research Centre"
  };
  const match = certUrl ? String(certUrl).match(/[-\w]{25,}/) : null;
  if (match) {
    const pdfFile = DriveApp.getFileById(match[0]);
    mailPayload.attachments = [pdfFile.getAs(MimeType.PDF)];
  }
  MailApp.sendEmail(mailPayload);
}
function monitorInclusionSLAs() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG
    .INCLUSION_SHEET);
  const data = sheet.getDataRange().getValues();
  const tz = Session.getScriptTimeZone();
  const todayStr = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd");
  let updated = false;
  for (let i = 1; i < data.length; i++) {
    const status = data[i][8];
    const rawDeadline = data[i][9];
    const existingNotes = data[i][10];
    const caseID = data[i][1];
    if (!rawDeadline) continue;
    const deadlineStr = (rawDeadline instanceof Date)
      ? Utilities.formatDate(rawDeadline, tz, "yyyy-MM-dd")
      : rawDeadline.toString().trim();
    if (status !== "Completed" && status !== "Resolved" &&
      todayStr > deadlineStr &&
      existingNotes !== "OVERDUE - Escalated to Director") {
      Logger.log("SLA Breached for Case: " + caseID);
      sheet.getRange(i + 1, 11).setValue("OVERDUE - Escalated to Director");
      updated = true;
    }
  }
  if (updated) SpreadsheetApp.flush();
}
```

### N. Trigger & Event Setup

Bind onFormSubmitTrigger (From spreadsheet → On form submit) and monitorInclusionSLAs (Time-driven → Day timer: 8:00 AM to 9:00 AM daily). Confirm Project Settings timezone matches Africa/Lagos (or local operational zone).

### O. Testing & Verification Steps

### Table 10.8: Multi-Pipeline Verification & Acceptance Matrix

| Verification Test Case | Test Input Parameters | Expected System Behaviour |
| :--- | :--- | :--- |
| Test 1: Exempt Grant Proposal | Amount: $45,000 USD \| Human Subjects: No | Assigns GRT-2027-0001, Risk = 10 (base), Tier 1 Exempt, Approved email + PDF generated. |
| Test 2: High-Risk IRB Proposal | Amount: $600,000 USD \| Human Subjects: Yes | Assigns GRT-2027-0002, Risk = 100 (10 + 30 + 20 + 40), Tier 3 Full IRB Review, Pending IRB email sent. |
| Test 3: Critical Accommodation | Category: Assistive Tech \| Urgency: Critical | Assigns ACC-2027-0001, sets Status = Logged / In Progress, calculates +2 day SLA. |

### P. Troubleshooting & Maintenance

### Table 10.9: Specialised Engine Troubleshooting Matrix

| Operational Issue | Root Cause | Remediation Step |
| :--- | :--- | :--- |
| Apps Script Execution Timeout | Batch processing exceeds Google’s 6-minute execution limit. | Partition large loops into scheduled time-driven batch triggers. |
| AutoCrat Merge Failure | Case mismatch or trailing space between Doc tags (including <<Currency>>) and Row 1 headers. | Verify exact case-sensitive spelling of all <<merge_tags>> across Columns A–N. |
| Daily Email Quota Reached | Free @gmail.com caps MailApp at 100/day vs. 1,500/day on Google Workspace. | Script checks MailApp.getRemainingDailyQuota() automatically; batch alerts or deploy on Workspace. |
| Resetting GRT/ACC sequences after pilot tests | GRT_SEQ_YYYY and ACC_SEQ_YYYY persist atomically in ScriptProperties so deleted test rows never collide. | Reset GRT_SEQ_2027 and ACC_SEQ_2027 to 0 in Project Settings → Script Properties right before launch. |
| Tier 1 Exempt Certificate skipped on intake | AutoCrat form trigger ran milliseconds before Apps Script wrote Approved (Exempt) to Col L. | Switch AutoCrat Step 9 from Run on form trigger to a 5- or 15-minute time-driven trigger so scripts flush before merge evaluation. |

### Q. Security & Access Control

- Statutory Encryption & Privacy: Protect Personal Health Information (PHI) and unpatented research abstracts in transit and at rest under ISO 27799:2016 and the Nigeria Data Protection Act, 2023.
- Field-Level Segregation: Restrict Edit access on Master_Admin_Tracker solely to named governance leads; investigators and patients submit exclusively via Google Forms.
- Tamper-Evident Audit History: Keep Google Sheets Version History active continuously to record every risk score computation, IRB status change, and SLA escalation.
### R. Scaling the Solution: Looker Studio Executive Control Centre

### Figure 10.3: Looker Studio Executive Control Centre — Healthcare, Research & Inclusion

*Unified 16:9 high-contrast WCAG-aware dashboard monitoring grant funding, IRB queues, and SLA fulfilment.*

## 8. AI Implementation Lab: PHI-Redacted Clinical, Research & Accessibility AI (R.O.C.E. Framework)

Google Gemini Enterprise accelerates research abstract translation, plain-language patient communication, and digital accessibility audits under the R.O.C.E. Prompt Framework (Role, Objective, Constraint, Evidence) only when preceded by the Chapter 0 AIT 4-Gate Privacy Shield (Figure 0.4).

> GOVERNANCE & COMPLIANCE — AIT 4-Gate Privacy Shield — Chapter 10 Domain Redaction Targets
> Before submitting clinical, ethics, or inclusion files to Gemini under ISO 27799:2016 and NDPA (2023), strip and
> tokenise: (1) Patient Legal Names & Medical Record Numbers (MRN) → [PATIENT_04], (2) Clinical Diagnoses,
> Genetic/Lab Identifiers & Dates of Birth → [CLINICAL_SUMMARY_REDACTED], and (3) Unpatented Compound
> Formulas or PI Home Details → [IP_CLAUSE_REDACTED].

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 1: Anonymised Research Abstract Summariser & Layperson Translator**
```text
ROLE: Senior Research Administration Officer and Scientific Communicator aligned with ISO
56002:2019.
OBJECTIVE: Produce three structured outputs from the anonymised research proposal abstract: (1)
Core Metadata (Objective, Methodology, Budget Drivers, Explicit Human-Subject Risks); (2) a 150-
word plain-English summary for non-specialist IRB board members; and (3) a concise Ethics/NDPA
Risk Checklist.
CONSTRAINT: Use formal British English; evaluate strictly from the abstract supplied without
extrapolating unpublished clinical claims or naming proprietary drug/compound strings.
EVIDENCE: [INSERT ANONYMISED RESEARCH ABSTRACT HERE]
```

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 2: Plain-Language Patient Triage & Appointment Letter**
```text
ROLE: Lead Patient Experience & Clinical Triage Communications Specialist aligned with W3C WCAG
2.2.
OBJECTIVE: Draft a calm, supportive outpatient follow-up notice instructing Patient Ref
[PATIENT_ID] on clinic timing, fasting rules, medication list, and step-free Entrance B access.
CONSTRAINT: Formal British English at reading age 10–12 years with zero clinical jargon,
bulleted action steps, zero diagnostic speculation, and neutral linguistic framing verified by a
human triage nurse prior to release.
EVIDENCE: Patient Ref: [PATIENT_ID] | Priority: Routine Outpatient Consultation | Clinic:
Clinical Neurology | Time: Next Tuesday 10:30 AM | Instructions: Bring medication list; fast 2
hours prior; use Entrance B (step-free wheelchair access).
```

**AI SYSTEM PROMPT — Gemini R.O.C.E. Prompt 3: Digital Accessibility Conformance Auditor (ISO/IEC 40500:2025 & WCAG 2.2)**
```text
ROLE: Lead Digital Accessibility Auditor certified in ISO/IEC 40500:2025, W3C WCAG 2.2 Level
AA/AAA, and Universal Design for Learning (UDL).
OBJECTIVE: Audit the intake portal HTML/text snippet across: (1) Screen-reader H1–H3 hierarchy;
(2) Plain-language clarity; (3) Explicit form label associations & error-recovery cues; and (4)
Non-colour status indicators & contrast compliance. Provide line-by-line remediation and
compliant rewritten markup.
CONSTRAINT: Reference explicit WCAG 2.2 success criteria numbers; preserve semantic HTML
landmarks; never drop mandatory privacy consent controls.
EVIDENCE: [INSERT PORTAL HTML/TEXT SNIPPET HERE]
```

> GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 10: Clinical & IRB)
> • Failure Mode Observed: Translating a clinical study consent sheet into lay language altered a statistical complication rate from "1.5%" to "15%", failing IRB accuracy inspection.
> • Root Cause & Guardrail Fix: Keep clinical statistics frozen verbatim, enforce [PHI_TOKEN] masking under ISO 27799 / HIPAA, and require sign-off by a qualified clinical research nurse before release.

## 9. Digital Toolkit

### Table 10.10: Zero-Cost Specialised Healthcare, Research & Inclusion Software Stack

| Tool Category | Recommended Software | Core Administrative Function & Cost Tier |
| :--- | :--- | :--- |
| Productivity & Database Layer | Google Workspace (Forms, Sheets, Docs) | WCAG 2.2 compliant intake portals, relational audit ledgers, and certificate templates ($0.00 USD). |
| Automation & Document Engine | Google Apps Script & AutoCrat | Unique GRT/ACC ID generation, weighted USD ($) risk scoring, SLA timers & PDF certificates ($0.00 USD). |
| Business Intelligence | Looker Studio | Real-time clinical throughput, grant portfolio ($), and inclusion SLA dashboards ($0.00 USD). |
| Generative AI Layer | Google Gemini Enterprise | PHI-redacted research summaries, plain-language patient letters & WCAG 2.2 audits ($0.00 USD). |

## 10. Ready-to-Use Templates

**DOCUMENT TEMPLATE — Template 1: Grant & Inclusion Quick Certificate Merge Tag Reference**
```text
ST. ELIZABETH ACADEMIC HEALTH & RESEARCH CENTRE — GRANT & ETHICS CLEARANCE
CERTIFICATE ID: <<Grant_ID>> | ISSUE DATE: <<Timestamp>>
INVESTIGATOR: <<PI_Name>> (<<PI_Email>>) | DEPT: <<Department>>
PROJECT TITLE: <<Project_Title>> | APPROVED BUDGET: <<Currency>><<Amount>>
HUMAN SUBJECTS: <<Human_Sub>> | RISK INDEX: <<Risk_Score>> | TIER: <<Tier>>
FINAL STATUS: <<Approval_Status>> — Verified by AIT Workflow System.
```

**DOCUMENT TEMPLATE — Template 2: Quick-Deploy Grant ID & Weighted Risk Scoring Snippet (Apps Script)**
```text
function generateGrantRecord(sheet, row) {
 const lock = LockService.getScriptLock();
 try {
 lock.waitLock(25000);
 } catch (err) {
 Logger.log("Lock unavailable: " + err.toString());
 return;
 }
 try {
 const props = PropertiesService.getScriptProperties();
 const next = parseInt(props.getProperty("GRT_SEQ_2027") || "0", 10) + 1;
 props.setProperty("GRT_SEQ_2027", String(next));
 const grantID = "GRT-2027-" + Utilities.formatString("%04d", next);
 const amount = parseFloat(sheet.getRange(row, 7).getValue()) || 0;
 const humanSubjects = String(sheet.getRange(row, 8).getValue() || "").trim().toLowerCase();
 let risk = 10;
 if (amount > CONFIG.RISK_THRESHOLD_1) risk += 30;
 if (amount > CONFIG.RISK_THRESHOLD_2) risk += 20;
 if (humanSubjects === "yes") risk += 40;
 let tier = "Tier 1: Administrative Exempt Approval";
 if (risk >= 70) tier = "Tier 3: Full IRB Committee Review";
 else if (risk >= 40) tier = "Tier 2: Expedited Departmental Review";
 sheet.getRange(row, 2).setValue(grantID);
 sheet.getRange(row, 10).setValue(risk);
 sheet.getRange(row, 11).setValue(tier);
 sheet.getRange(row, 14).setValue(CONFIG.CURRENCY_SYMBOL);
 SpreadsheetApp.flush();
 } finally {
 lock.releaseLock();
 }
}
```

## 11. Standardised AIT Insight Callout Boxes

> AIT STRATEGIC INSIGHT — AIT Strategy: Designing for Inclusion from the Ground Up
> Retrofitting accessibility into legacy forms or scanned PDFs after launch is slow and costly (Burgstahler, 2021).
> Building portals aligned with ISO/IEC 40500:2025 and W3C WCAG 2.2 from day one removes barriers before
> they affect patients or staff (CAST, 2024).

> OPERATIONAL EFFICIENCY — AIT Efficiency: Protecting Scientific Momentum
> Manual ethics signature jackets and disconnected grant sheets stall clinical studies and freeze research funds.
> Automated ID assignment, weighted risk routing, and AutoCrat clearance certificates cut ethics turnaround
> from 60 days to 8 days.

> GOVERNANCE & COMPLIANCE — AIT Governance: Safeguarding PHI and NDPA Privacy in Cloud Workflows
> Convenience must never weaken patient confidentiality or proprietary R&D integrity (WHO, 2021). Enforce
> field-level RBAC locks, keep Sheets Version History enabled under the Nigeria Data Protection Act, 2023, and
> scrub all PHI/PII prior to Gemini AI prompting.

## 12. Implementation Checklist

### Table 10.11: Specialised Administration Deployment Checklist

| Implementation Phase | Verification Milestone | Status |
| :--- | :--- | :--- |
| Phase 1: Architecture & RBAC | Create /AIT_Specialised_Admin_System/ folders (01_Forms to 05_Dashboards) with restricted access. | ☐ |
| Phase 2: Database & Forms | Build Master_Admin_Tracker (2 tabs) and configure WCAG 2.2 Grant & Inclusion intake portals. | ☐ |
| Phase 3: Template & AutoCrat | Create Grant_And_Accommodation_Approval_Template and configure AutoCrat PDF merge job. | ☐ |
| Phase 4: Apps Script & Triggers | Paste Clinical_Grant_Inclusion_Engine.gs, verify $100,000 / $500,000 thresholds & timezone, and bind Form + Daily triggers. | ☐ |
| Phase 5: AI & Acceptance Tests | Validate local PHI redaction prompts and run end-to-end tests across Grant Tiers 1–3 and SLA cases. | ☐ |
| Phase 6: Control Centre Launch | Connect Master_Admin_Tracker to Looker Studio, build WCAG-contrast KPI cards, and train staff. | ☐ |

## 13. Build Your Own System

Capstone Build Challenge — Automated Institutional Review Board (IRB) Ethics Approval Tracking System: Architect a zero-cost IRB ethics workflow assigning risk tiers automatically (Exempt: non-vulnerable + fully anonymised; Expedited: minimal non-invasive clinical measures; Full Board: vulnerable groups, invasive trials, or direct PHI), generating IRB-2027-XXXX tracking codes, dispatching single-click review links to ethics chairs, and archiving signed PDF IRB certificates via AutoCrat inside /04_Generated_Documents/.

## 14. Workbook Exercises

- Exercise 10.1 (Mass Research Funding Audit Crisis): An academic hospital faces an emergency audit of its $8M USD trial portfolio after 35% of active studies miss annual ethics renewals, freezing $1.5M USD in funds. Design a 72-hour recovery plan and write a scheduled Apps Script scanner alerting PIs and Department Heads 30 days ahead of ethics expiry.
- Exercise 10.2 (Inaccessible Workplace Portal Remediation): A university deploys an accommodation portal violating screen-reader navigation and WCAG 2.2 contrast rules, shutting out blind employees and causing a 30-day backlog. Redesign the intake portal and accessible PDF certificate workflow using Universal Design.
- Exercise 10.3 (AI Triage Bias & Sociotechnical Audit): Internal clinical review reveals an uncalibrated commercial AI triage model assigns lower urgency scores to patients whose intake notes contain translated local expressions. Diagnose the sociotechnical failure, mandate Human-in-the-Loop nursing triage sign-off, and rewrite Gemini R.O.C.E. Prompt 2 to prevent linguistic bias.
## 15. Chapter Summary

Specialised administration across healthcare, research, innovation, and inclusion units operates at the intersection of strict regulatory governance and human-centred care. Grounded in Sociotechnical Systems Theory, Principal-Agent Governance, and Universal Design—aligned with ISO 27799:2016, ISO 56002:2019, ISO/IEC 40500:2025 and W3C WCAG 2.2, HIPAA, GDPR, POPIA, and the Nigeria Data Protection Act, 2023—zero-cost Google Workspace automation and PHI-redacted Google Gemini intelligence turn defensive bureaucracy into compassionate operational reliability (Table 10.12).

### Table 10.12: AIT Maturity Scale Progression in Specialised Administration

| Maturity Tier | Operational & Governance Characteristics |
| :--- | :--- |
| Level 1 – Manual Administration | Paper clinic intake forms, physical IRB signature folders, unmonitored inclusion emails. |
| Level 2 – Digitised Administration | Disconnected grant spreadsheets, manual PDF letters, retrospective SLA tallies. |
| Level 3 – Integrated Administration | WCAG-aligned Google Forms intake paired with centralised cloud trackers. |
| Level 4 – Intelligent Administration | LockService + PropertiesService GRT/ACC IDs, weighted risk IRB routing, +2d/+5d SLA timers, AutoCrat PDFs. |
| Level 5 – AI-Powered Administration | PHI-redacted Gemini translation, WCAG 2.2 accessibility auditing, and live Control Centre surveillance. |

> OPERATIONAL EFFICIENCY — Quick Win in 15 Minutes — Run a WCAG 2.2 Accessibility Check on Your Public
> Form
> Open any patient or employee intake form you manage, add an explicit NDPA/ISO 27799 consent checkbox as
> Question 1, verify every input includes plain-English helper text (not ambiguous placeholders), and paste the
> text snippet into Gemini R.O.C.E. Prompt 3. Ten minutes of accessibility tuning removes barriers for every user
> immediately.

## 16. References

- Burgstahler, S. (2021). Universal design in higher education: From principles to practice (3rd ed.). Harvard Education Press.
- Carayon, P., Wooldridge, A., Hoonakker, P., Hundt, A. S., & Kelly, M. M. (2020). SEIPS 3.0: Human-centered design of the patient journey for patient safety. Applied Ergonomics, 84, 103033. https://doi.org/10.1016/j.apergo.2019.103033
- CAST. (2024). Universal Design for Learning guidelines version 3.0. Center for Applied Special Technology. https://udlguidelines.cast.org/
- Eisenhardt, K. M. (1989). Agency theory: An assessment and review. The Academy of Management Review, 14(1), 57–74. https://doi.org/10.5465/amr.1989.4279003
- Federal Republic of Nigeria. (2023). Nigeria Data Protection Act, 2023 (Act No. 37). Official Gazette of the Federal Republic of Nigeria, Vol. 110, No. 119. Federal Government Printer.
- International Organization for Standardization. (2025). Information technology — W3C Web Content Accessibility Guidelines (WCAG) 2.2 (ISO/IEC Standard No. 40500:2025). ISO/IEC.
- International Organization for Standardization. (2016). Health informatics — Information security management in health using ISO/IEC 27002 (ISO Standard No. 27799:2016). https://www.iso.org/standard/62777.html
- International Organization for Standardization. (2019). Innovation management — Innovation management system — Guidance (ISO Standard No. 56002:2019). https://www.iso.org/standard/68221.html
- Jensen, M. C., & Meckling, W. H. (1976). Theory of the firm: Managerial behavior, agency costs and ownership structure. Journal of Financial Economics, 3(4), 305–360. https://doi.org/10.1016/0304-405X(76)90026-X
- Trist, E. L., & Bamforth, K. W. (1951). Some social and psychological consequences of the Longwall method of coal-getting. Human Relations, 4(1), 3–38. https://doi.org/10.1177/001872675100400101
- World Health Organization. (2021). Ethics and governance of artificial intelligence for health: WHO guidance. World Health Organization. https://www.who.int/publications/i/item/9789240029200
- World Wide Web Consortium. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation. https://www.w3.org/TR/WCAG22/
---

# BACK MATTER

### Master Quick-Reference Index

*Cross-Chapter Lookup Directory: Production Apps Script Engines, Prompt Engineering Frameworks, Statutory/ISO Mappings & International Currency Calibration (Chapters 0–10) “Sustainable organisational excellence depends on fast institutional memory: every script, prompt protocol, statutory safeguard, and currency parameter must remain retrievable in seconds.”*

**BACK MATTER At a Glance**

| Chapter Dimension | Operational & Architectural Scope |
| :--- | :--- |
| Index Purpose | Consolidates every production Google Apps Script build, AI prompt governance protocol, statutory/ISO standard, and international currency calibration rule across Chapters 0–10 into four single-page operational lookup matrices. |
| Primary Users | University lecturers, examination boards, internal auditors, ICT directors, operations managers, and international corporate training facilitators. |
| Verification Standard | Maps 1:1 to Chapters 0–10 Section 7 AIT Implementation Labs, Section 8 AI Implementation Labs, and Section 16 APA 7th Edition Reference lists. |

## 1. Index of Production Apps Script Engines & Trigger Schedules (Chapters 0–10)

Table BM.1 indexes all eleven production Google Apps Script automation engines constructed across Chapters 0 through 10, detailing their root directories, exact script filenames and entry-point functions, concurrency and token safeguards, bound spreadsheet triggers, and generated document outputs.

### Table BM.1: Master Index of Production Google Apps Script Engines & Trigger Schedules (Chapters 0–10)

| Chapter & Root Folder | Script Filename & Core Functions | ID Format & Concurrency Guard | Trigger Schedule & Automated Output |
| :--- | :--- | :--- | :--- |
| Chapter 0 /AIT_Registry_Requests_System/ | generateReferenceID.gs generateReferenceID(e) | REF-2027-001 LockService (25s) + SpreadsheetApp.flush() | On form submit → assigns ID, sets NEW, triggers AutoCrat PDF confirmation email. |
| Chapter 1 /AIT_Staff_Onboarding_System/ | ID_Generator_Service.gs generateEmployeeID(e), applyOnboardingFormatting_() | EMP-2027-001 LockService (25s) + SpreadsheetApp.flush() + Conditional Formatting | On form submit → writes Employee ID, resolves Dept Head via XLOOKUP, formats Active/Pending rows, emails Dept Head, triggers PDF. |
| Chapter 2 /AIT_Digital_Archive_System/ | Archive_ID_Generator.gs generateArchiveID(e), check30DayRetentionExpiry() | ARC-2027-001 LockService (25s) + PropertiesService (ARC_SEQ_YYYY) | On form submit + Daily 08:00 timer → assigns atomic Archive ID, computes +3/+7/+10-yr Disposition Date, emails 30-day retention alerts. |
| Chapter 3 /AIT_Operations_Routing_System/ | processNewTaskSubmission.gs processNewTaskSubmission(e) | TSK-2027-001 LockService (25s) + ETL normalisation | On form submit (AppSheet sync) → sets Task ID, fires sub-30s Urgent hazard email alerts. |
| Chapter 4 /AIT_Governance_Action_System/ | AGATS_Console.gs + Sidebar.html onOpen(), showSidebar(), processCurrentRow() | ACT-1001 / DEC-2027-089 LockService (25s) + PropertiesService (AGATS_TASK_SEQ) | Manual sidebar trigger → merges PDF Action Mandate, logs Drive URL, emails action owner. |
| Chapter 5 /AIT_Correspondence_Hub_System/ | Digital_Correspondence_Engine.gs doGet(), processCorrespondence(formData), onGoogleFormSubmit(e) | AIT/MEMO/2027/0101 LockService (30s) + PropertiesService (CORR_REF_SEQ_YYYY) + 4-tier ACL | Track A (AutoCrat Form Trigger) OR Track B (Apps Script Web App / onGoogleFormSubmit) → routes 4-tier classification PDFs. |
| Chapter 6 /AIT_HR_Leave_System/ | Leave_Approval_Engine.gs onFormSubmitTrigger(e), doGet(e), doPost(e), runDaily30DayLeaveCheck() | LV-0001001 LockService (30s) + PropertiesService (HR_LEAVE_SEQ) + one-time TOKEN_ + MailApp quota guard | On form submit + Web App (doGet→doPost) + Daily timer (Midnight to 1:00 AM) → bot-immune leave approval & 30-day alerts. |
| Chapter 7 /AIT_Admissions_Portal_System/ | Admissions_Offer_Engine.gs onFormSubmitTrigger(e), dispatchDecisionEmails() | APP-2027-1000 LockService (30s) + PropertiesService (ADM_APP_SEQ) + MAX_EMAILS_PER_RUN + MailApp quota guard | On form submit + 5-minute batch trigger → evaluates GPA thresholds (≥ 3.00 Approved / ≥ 2.50 Conditional), merges Offer PDF, dispatches quota-safe emails (≤20/run). |
| Chapter 8 /AIT_Service_Desk_System/ | Service_Desk_SLA_Engine.gs processNewServiceSubmission(e), monitorSLABreachesAndAudit() | TCK-2027-0001 LockService (30s) + PropertiesService (TCK_SEQ_YYYY) + MailApp quota guard | On form submit + Hourly timer → computes priority SLA deadline, writes baseline Sentiment tag, flags breaches, alerts department heads. |
| Chapter 9 /AIT_Procurement_Control_System/ | Procurement_Fiscal_Engine.gs onFormSubmitProcess(e), doGet(e), doPost(e), checkPendingApprovalsReminder() | REQ-2027-0001 / PO-2027-00001 LockService (30s) + PropertiesService (REQ_SEQ_YYYY, PO_SEQ_YYYY, PO_TOKEN_) + CONFIG.CURRENCY_SYMBOL | On form submit + Web App (doGet→doPost) + Daily 09:00 timer → guards budget ledger, routes ≤ $5,000 / ≤ $25,000 / > $25,000 USD tiers (adaptable per Table BM.4), issues PO PDF. |
| Chapter 10 /AIT_Specialised_Admin_System/ | Clinical_Grant_Inclusion_Engine.gs onFormSubmitTrigger(e), monitorInclusionSLAs() | GRT-2027-0001 / ACC-2027-0001 LockService (30s) + PropertiesService (GRT_SEQ_YYYY, ACC_SEQ_YYYY) + CONFIG.CURRENCY_SYMBOL + MailApp quota guard | On form submit + Daily 08:00 timer + 5/15-min AutoCrat timer → computes IRB risk tier & +2d/+5d inclusion SLAs. |

> OPERATIONAL EFFICIENCY — Companion Starter Kit Access (Direct Repository Link)
> All eleven tested .gs engines, pre-labelled Google Sheets (A1:Q1), and Google Docs merge templates indexed
> in Table BM.1 can be cloned in one click from the Signed Chapter QR Box in each chapter (Zero Password Required) (Signed Chapter-Locked QR Architecture — scanning Chapter N opens ONLY Chapter N with zero password; never exposes other chapters or full book downloads). Always set CONFIG.ORG_NAME, CONFIG.CURRENCY_SYMBOL, and local
> Folder IDs before authorising triggers.

## 2. Index of Prompt Engineering Frameworks & PII/PHI Redaction Protocols

Table BM.2 maps the standardised Generative AI prompting architectures and mandatory data-scrubbing guardrails applied across Chapters 0–10, ensuring outputs remain deterministic, audit-anchored, and compliant with ISO/IEC 42001:2023, GDPR, HIPAA, FERPA, POPIA, and the Nigeria Data Protection Act, 2023.

### Table BM.2: Prompt Engineering Frameworks & PII/PHI Redaction Reference (Chapters 0–10)

| Framework / Protocol | Chapters Applied | Structural Elements | Mandatory Redaction & HITL Safeguard |
| :--- | :--- | :--- | :--- |
| R-T-C-O Prompt Architecture | Chapters 0, 1, 2, 3, 4 | Role • Task • Context (with Negative Guardrails) • Output Format | Strip names, staff IDs, bank account identifiers, and phone numbers using [REDACTED_NAME] /[ID_TOKEN] prior to input; require officer sign-off. |
| C-P-R-O Executive & Service Protocol | Chapters 5, 7, 8 | Context • Purpose • Raw Inputs • Output Format | Sanitise internal policy drafts, applicant files, and complaint logs; forbid fabricated dates or statutory clauses prior to executive signature. |
| R.O.C.E. Workforce, Fiscal & Clinical Protocol | Chapters 6, 9, 10 | Role • Objective • Constraint (Zero Fabrication) • Evidence | Remove NINs, TINs, patient case numbers, and exact dates of birth; validate vendor anomalies and IRB triage scores via human panels. |
| The AIT 4-Gate Privacy Shield | Figure 0.4 + Domain Targets (Ch. 1–10) | Gate 1: Data Minimisation • Gate 2: Token Redaction • Gate 3: Negative Constraints • Gate 4: Human-in-the-Loop Sign-Off | Enforces deterministic redaction tokens ([NIN_TOKEN], [BANK_ACCOUNT_TOKEN], [PHI_TOKEN]) mapped to chapter-specific sensitive columns before any cloud prompt runs. |
| WCAG 2.2 & Plain-Language Audit Prompt | Chapter 10 | Readability Grade Target • Screen-Reader Alt/Heading Check • Neutral Cultural Framing | Strip all Personal Health Information (PHI) under ISO 27799:2016; confirm nursing or inclusion officer verification prior to patient publication. |

## 3. Index of Statutory & International ISO Compliance Mappings

Table BM.3 provides an audit-ready crosswalk linking every international ISO standard, web accessibility specification, and statutory framework cited across the handbook to its concrete Google Workspace control.

### Table BM.3: Statutory & ISO Compliance Control Crosswalk (Chapters 0–10)

| Standard / Statute | Official Scope & Citation Anchor | Chapters | Concrete AIT Implementation Control |
| :--- | :--- | :--- | :--- |
| Nigeria Data Protection Act, 2023 (NDPA) | Act No. 37; Official Gazette Vol. 110, No. 119 (Federal Republic of Nigeria, 2023) | All (FM, Ch. 0–10) | Mandatory intake consent checkboxes, PII/PHI redaction layers, RBAC folder restrictions, and retention limits. |
| ISO 9001:2015 | Quality management systems — Requirements (Clause 7.5 Documented information) | Ch. 1, 5, 6, 8 | Standardised form validation, controlled Docs templates, deterministic file naming, and version tracking. |
| ISO 10002:2018 | Quality management — Customer satisfaction — Guidelines for complaints handling | Ch. 8 | Multi-tier ticket SLA deadlines, automated hourly escalation alerts, and closed-loop post-resolution surveys. |
| ISO 15489-1:2016 | Information and documentation — Records management — Concepts and principles | Ch. 2, 5, 7 | Centralised archive metadata capture, read-only PDF Archive Certificates, and automated retention schedules. |
| ISO 20400:2017 & ISO 37001:2016 | Sustainable procurement & Anti-bribery management systems | Ch. 9 | Concurrent budget balance checks, value-tiered segregation of duties, and AI split-order anomaly screening. |
| ISO 21001:2018 | Educational organizations — Management systems for educational organizations | Ch. 7 | Transparent weighted admissions scoring formulas, conflict-free applicant queues, and batch offer verification. |
| ISO/IEC 27001:2022 & NIST SP 800-207 | Information security management systems & Zero Trust Architecture | Ch. 1, 2, 4, 5, 6, 7, 8 | Shared Drive ownership, Protected Ranges, disabled download/print/copy, 7-day expiring shares, dynamic PDF watermarks. |
| ISO 27799:2016 | Health informatics — Information security management in health | Ch. 10 | Field-level clinical tracker segregation, IRB tiered ethics routing, and strict PHI scrubbing before AI summarisation. |
| ISO 30405:2023 | Human resource management — Guidelines on recruitment | Ch. 6 | Structured candidate scoring rubrics, anonymised shortlisting criteria, and auditable onboarding records. |
| ISO 31000:2018 | Risk management — Guidelines | Ch. 9, 10 | Supplier contract liability screening, weighted grant risk scoring, and automated SLA breach escalations. |
| ISO 37000:2021 & ISO/IEC Directives, Part 2 | Governance of organizations & Structure/drafting of international documents | Ch. 4, 5 | Formal resolution registers (AGATS), neutral third-person minutes, and structured BLUF executive memo templates. |
| ISO/IEC 40500:2025 & W3C WCAG 2.2 | Information technology — W3C Web Content Accessibility Guidelines (WCAG) 2.2 (Second Edition) | Ch. 10 | Screen-reader-friendly portals, keyboard navigation, high-contrast Looker Studio cards, and accessible PDF templates. |
| ISO/IEC 42001:2023 & NIST AI RMF 1.0 | Artificial intelligence management system & AI Risk Management Framework | Ch. 0–5, 7, 8, 9 | Human-in-the-Loop (HITL) governance gates, negative-constraint prompting, and zero-retention enterprise AI policies. |
| ISO 56002:2019 | Innovation management — Innovation management system — Guidance | Ch. 10 | Structured R&D proposal capture, automated scoring, and milestone accountability workflows. |

## 4. International Currency & Statutory Calibration Guide (2-Minute Global Adaptation)

All worked budgets, monetary approval ceilings, and Apps Script thresholds across this handbook default to US Dollars (USD $)—using Tier 1 <= $5,000 / Tier 2 <= $25,000 in Chapter 9 and Risk Tier 1 > $100,000 / Tier 2 > $500,000 in Chapter 10—paired with GDPR/NDPA/HIPAA governance principles. Every production script externalises currency symbols, number formatting locales, and statutory thresholds into a single CONFIG object at the top of the file (CURRENCY_SYMBOL, CURRENCY_CODE, LOCALE, TIER1_THRESHOLD, TIER2_THRESHOLD). Follow the two-minute calibration matrix below (including the Nigerian Naira ₦1,000,000 / ₦5,000,000 regional example) to adapt Chapters 0–10 to any country or institutional standard.

### Table BM.4: International Currency, Locale & Statutory Calibration Matrix

| Jurisdiction | CONFIG Currency & Locale | Example Ch. 9 Tier Calibration (T1 / T2 / Board) | Primary Data Protection & Governance Anchor | Google Workspace Privacy & Retention Mapping |
| :--- | :--- | :--- | :--- | :--- |
| Nigeria (West Africa Regional Calibration) | CURRENCY_SYMBOL: "₦" CURRENCY_CODE: "NGN" LOCALE: "en-NG" | ≤ ₦1,000,000 / ≤ ₦5,000,000 / > ₦5,000,000 (≈ $645 / $3,226 USD) | Nigeria Data Protection Act, 2023 (NDPA; Act No. 37, Official Gazette Vol. 110, No. 119) | Consent notice in Google Form header; 7-year statutory retention in /04_Generated_Documents/; 4-Gate Privacy Shield before Gemini prompts. |
| United Kingdom | CURRENCY_SYMBOL: "£" CURRENCY_CODE: "GBP" LOCALE: "en-GB" | ≤ £2,500 / ≤ £15,000 / > £15,000 | UK GDPR & Data Protection Act 2018 (ICO guidance); Public Contracts Regulations | UK/EU Google Workspace Data Regions; FOIA-ready read-only PDF archive; explicit lawful basis checkbox at intake. |
| European Union | CURRENCY_SYMBOL: "€" CURRENCY_CODE: "EUR" LOCALE: "en-IE" (or "de-DE") | ≤ €3,000 / ≤ €20,000 / > €20,000 | EU General Data Protection Regulation (GDPR 2016/679); EU AI Act (high-risk HR/admissions HITL) | EU Data Region pinning; mandatory Article 22 human-in-the-loop review on Ch. 6/7/10 scores; automated retention purge schedule. |
| United States (Default International Baseline) | CURRENCY_SYMBOL: "$" CURRENCY_CODE: "USD" LOCALE: "en-US" | ≤ $5,000 / ≤ $25,000 / > $25,000 | HIPAA (Ch. 10 PHI), FERPA (Ch. 7 student records), Sarbanes-Oxley Act / SOX (Ch. 9 procurement controls) | Signed Google Workspace Business Associate Agreement (BAA) for HIPAA; immutable Version History & two-tier PO segregation for SOX. |
| South Africa | CURRENCY_SYMBOL: "R" CURRENCY_CODE: "ZAR" LOCALE: "en-ZA" | ≤ R50,000 / ≤ R250,000 / > R250,000 | Protection of Personal Information Act, 2013 (POPIA, Act No. 4 of 2013) | Information Officer designation in Shared Drive ACLs; Section 18 intake notification on Google Forms; cross-border zero-retention AI rule. |
| Kenya | CURRENCY_SYMBOL: "KES " CURRENCY_CODE: "KES" LOCALE: "en-KE" | ≤ KES 250,000 / ≤ KES 1,500,000 / > KES 1,500,000 | Kenya Data Protection Act, 2019 (ODPC) & Public Procurement and Asset Disposal Act | ODPC purpose-limitation notice on Form submission; Protected Ranges on evaluation rubrics; NITA/institutional audit export. |
| Canada | CURRENCY_SYMBOL: "CAD " CURRENCY_CODE: "CAD" LOCALE: "en-CA" | ≤ CAD 5,000 / ≤ CAD 25,000 / > CAD 25,000 | PIPEDA & Federal/Provincial Access & Privacy Acts (FIPPA) | Canadian Workspace Data Region where licensed; bilingual English/French <<Currency>> & Docs template pairs; strict Role-Based Drive ACLs. |
| Singapore | CURRENCY_SYMBOL: "SGD " CURRENCY_CODE: "SGD" LOCALE: "en-SG" | ≤ SGD 5,000 / ≤ SGD 30,000 / > SGD 30,000 | Personal Data Protection Act 2012 (PDPA) & IMDA Model AI Governance Framework | NRIC/FIN masked via [GOV_ID_TOKEN] prior to Gemini analysis; PDPA consent withdrawal log tab in Master Sheet. |

## 5. Troubleshooting Guide: Eliminating Multi-Account Routing & Deployment Errors

Across university workshops and agency rollouts, the single most frequent blocker encountered by students and administrative officers is not a syntax bug in Google Apps Script, but Google’s multi-session browser URL routing conflict (/u/0/, /u/1/). Apply the four permanent architectural safeguards summarised below alongside the diagnostic callout box.

> GOVERNANCE & COMPLIANCE — Troubleshooting Note: "Sorry, unable to open the file at this time"
> If Google displays "Sorry, unable to open the file at this time" when you click Extensions > Apps Script or open
> a Web App URL, your code is not broken. This is a known Google browser routing issue caused by being signed
> into multiple Google accounts (e.g., personal Gmail + work/school Workspace) in the same browser window.
> Fix: Open a New Incognito/Private Window (or create a separate Chrome/Edge Profile), sign in with only the
> single Google account you are using for the lab, and reload the sheet or Web App URL.
> Enterprise Add-On Restriction Tip: If Workspace Admin disables AutoCrat (Chapters 0–4 or 8), deploy the 15-line native generateNativePdfFallback_() utility documented in Chapter 0, Section 7.M.

### Table BM.5: Four Permanent Safeguards Against Multi-Account & Link-Permission Crashes

| Safeguard | Applied Chapters / Scope | Mandatory Configuration Standard |
| :--- | :--- | :--- |
| 1. Dedicated Browser Profile Rule | Front Matter & All Labs (Step A, Ch. 0–10) | Use a dedicated Chrome/Edge Profile or Incognito window signed into ONLY ONE Google account. Never mix personal @gmail.com and institutional Workspace accounts in the same window. |
| 2. Web App Execution & Access Settings | Chapters 5, 6, 7 & 9 (doGet / doPost Deployments) | Deploy with Execute as: Me and Who has access: Anyone (for external/mixed-account approvers), or Anyone within [Organization] strictly when all approvers use single-login profiles. Single-use PropertiesService tokens protect state mutations. |
| 3. Attach PDFs as Blobs Instead of Links | Document Generation Engines (Ch. 4, 6, 7, 9, 10) | Attach merged PDFs directly in MailApp/GmailApp via attachments: [pdfFile.getAs(MimeType.PDF)] (or AutoCrat Share Doc = Yes as PDF) rather than emailing raw Google Drive URLs that trigger cross-account permission crashes. |
| 4. Clean /copy Links on Companion Kit | Signed Chapter QR Box in each chapter (Zero Password Required) (Ch. 0–10) | Share master Sheet/Doc templates with Anyone with the link → Viewer using the /copy URL suffix (https://docs.google.com/spreadsheets/d/[FILE_ID]/copy) so readers clone directly into their own Drive without opening the shared script editor. |
| 5. Permanent Print-Edition Custom Redirect Domain | Pre-Press Offset / KDP Print & Paperback QR Sheets (Ch. 0–10) | Physical print plates and digital QR cards permanently route chapter-locked URLs (https://ait.com.ng/kit/ch00 through https://ait.com.ng/kit/ch10) to the static GitHub Pages companion portal, ensuring printed QR codes never expire. |

**REFERENCE ARCHITECTURE — ZERO-PASSWORD SIGNED CHAPTER-LOCKED QR FLOW**
```text
  +------------------------------------+      +---------------------------------------+
  | Printed / Digital Chapter          |      | Companion Portal /kit/chXX (No Login) |
  | Sec. 7 QR Access Card              | ---> | Unlocks ONLY Chapter XX Kit Files:    |
  | https://ait.com.ng/kit/chXX        |  - [Script].gs (+ Ch.4 Sidebar.html)  |
  +------------------------------------+      |  - Row-1 CSV Schema (All Separators)  |
                                              |  - Google Docs Merge Template & Prompts |
                                              +---------------------------------------+
```

## 6. Instructor’s Solutions, Diagnostic Answer Key & 100-Point Capstone Grading Rubric

Designed for university lecturers, departmental examiners, and corporate certification assessors, Section 6 provides benchmark solutions for every chapter’s Section 14 Workbook Exercises alongside a standardised 100-point capstone evaluation rubric aligned with ISO/IEC 27001:2022 and ISO/IEC 42001:2023.

### Table BM.6A: Production Google Sheets QUERY() Formulas for Live Administrative Telemetry

| Telemetry Use Case & Chapter | Production Google Sheets QUERY() Formula | Administrative Output & Looker Integration |
| :--- | :--- | :--- |
| Open Registry Queue Filter (Ch. 0 & Ch. 3) | =QUERY('Form Responses 1'!A1:J, "SELECT B, C, D, G, H WHERE H <> 'Closed' ORDER BY A ASC", 1) | Surfaces only active unresolved requests ordered oldest-first for daily morning stand-ups. |
| Departmental Workload & Cycle-Time Rollup (Ch. 1 & Ch. 4) | =QUERY(A1:K, "SELECT E, COUNT(B), AVG(K) WHERE B IS NOT NULL GROUP BY E LABEL COUNT(B) 'Total Cases', AVG(K) 'Mean Hours'", 1) | Produces an auto-refreshing departmental league table feeding Looker Studio scorecards. |
| SLA Breach & Priority Matrix Pivot (Ch. 8) | =QUERY(Service_Desk_Master_Log!A1:L, "SELECT E, COUNT(B) WHERE B IS NOT NULL GROUP BY E PIVOT I", 1) | Cross-tabulates complaint categories against SLA Status (On-Track vs. Breached) with zero manual pivot refreshes. |
| High-Value Procurement Escalation Audit (Ch. 9) | =QUERY(Procurement_Master_Register!A1:M, "SELECT B, D, F, I, K WHERE I > 5000 AND K = 'PENDING_APPROVAL' ORDER BY I DESC", 1) | Isolates pending requisitions above $5,000 USD ranked by highest financial exposure. |
| Admissions Enrolment Yield Summary (Ch. 7 & Ch. 10) | =QUERY(Master_Admissions_Register!A1:N, "SELECT F, COUNT(B) WHERE I = 'Approved' OR I = 'Conditional' GROUP BY F LABEL COUNT(B) 'Offers Issued'", 1) | Tracks departmental offer volume dynamically without touching protected master columns. |

### Table BM.6: Instructor’s Chapter-by-Chapter Workbook Diagnostic Solutions (Chapters 0–10)

| Chapter | Exercise 1 Solution Focus (Architecture Diagnosis) | Exercise 2 Solution Focus (Schema & Script Repair) | Exercise 3 Solution Focus (Privacy Shield & HITL Governance) |
| :--- | :--- | :--- | :--- |
| Chapter 0 | Eliminate email-inbox bottlenecks with structured Form intake + Sheets registry + automated AutoCrat PDF receipts. | Wrap generateReferenceID(e) in LockService, replace brittle row-index IDs with PropertiesService sequence keys, and flush before merge. | Scrub applicant names, emails, and IDs via 4-Gate Privacy Shield tokens before summarising metrics in Gemini. |
| Chapter 1 | Replace isolated HR spreadsheets with a Shared Drive relational hub linking Form Responses 1 to Department_Directory. | Fix XLOOKUP column offsets, migrate EMP_2027_SEQ to ScriptProperties, and guard emails with MailApp.getRemainingDailyQuota(). | Restrict 04_Generated_Documents Viewer access, enforce single-account Chrome profiles, and document vendor-exit CSV exports. |
| Chapter 2 | Migrate ad-hoc local folders onto an ISO 15489-1:2016 taxonomous directory with immutable ARC-YYYY-XXXX IDs. | Enforce LockService + getNextArchiveSeq_(year) and match 30-day retention expiration logic against ISO timezone. | Tokenise national IDs/passport fields prior to Gemini metadata tagging and log final retention disposal under human sign-off. |
| Chapter 3 | Compress 14-day paper field-reporting lags using the Four-Engine pipeline (AppSheet + GAS + Gemini + Looker Studio). | Fix AppSheet schema mismatches by regenerating columns after edits and guarding TSK_2027_SEQ via PropertiesService. | Audit departmental AppSheet builds for Shadow IT custody; migrate production scripts into Shared Drives under institutional service accounts. |
| Chapter 4 | Trace accountability leakage in unindexed committee minutes and map resolutions onto AGATS action-mandate lifecycles. | Escape $ characters via escapeReplacement_() inside body.replaceText() so budget sums ($5,000) never vanish as regex backreferences. | Mandate Friction Gates (transcript diff checks + Secretariat co-sign) to arrest Parasuraman & Manzey (2010) automation complacency. |
| Chapter 5 | Replace physical memo routing slips with 4-tier classification routing (Public, Internal, Official, Confidential). | Enforce Drive folder ID validation, sanitize HTML inputs with escapeHtml(), and escape merge values with escapeReplacement_(). | Keep Confidential outputs stripped of print/download rights and restrict AI drafting strictly to non-classified policy shells. |
| Chapter 6 | Diagnose silent leave overlaps and link-prefetcher corruption caused by state-mutating GET URLs. | Enforce doGet() → doPost() cryptographic token confirmation plus LockService + daily quota check inside runDaily30DayLeaveCheck(). | Require written manager endorsement notes and 10% spot audits to prevent algorithmic triage complacency. |
| Chapter 7 | Identify manual GPA recalculation errors and admissions quota overruns under burst intake. | Pace dispatchDecisionEmails() using MAX_EMAILS_PER_RUN and MailApp.getRemainingDailyQuota() checkpoints under LockService. | Scrub demographic/contact fields from AI admissions summaries to prevent disparate-impact bias; preserve committee override audit trail. |
| Chapter 8 | Map SERVQUAL reliability/responsiveness gaps onto quantifiable SLA breach timers. | Verify hourly SLA breach triggers skip already-escalated tickets idempotently and compute due timestamps in script timezone. | Mask customer PII/telephone numbers before Gemini sentiment escalation; require supervisor review on high-agitation tickets. |
| Chapter 9 | Close budget overrun and split-requisition loopholes via real-time Ledger checks and tiered signing thresholds. | Apply escapeReplacement_() across currency/unit-cost merge fields and use locale-agnostic CONFIG parameters for multi-currency deployment. | Enforce segregation of duties: requisitioners never hold Budget_Ledger Editor access or Web App approval tokens. |
| Chapter 10 | Consolidate clinical grant triage, IRB deadlines, and WCAG 2.2 accessibility accommodations without exposing PHI. | Guard weighted clinical/grant scoring scripts with LockService atomic IDs and validate rubric range bounds (0–100). | Never transmit unredacted patient identifiers (PHI/NDPA sensitive data) to public LLMs; mandate ethics-board HITL verification. |

### Table BM.7: Universal 100-Point Capstone Assessment & Production Code Grading Rubric

| Evaluation Dimension (Weight) | Exemplary (90–100%) | Proficient (75–89%) | Developing (60–74%) | Unacceptable (<60%) |
| :--- | :--- | :--- | :--- | :--- |
| 1. Concurrency & Atomic Persistence (20 Points) | Uses LockService try..finally around all writes, PropertiesService monotonic IDs, and SpreadsheetApp.flush() before downstream merges. | Uses LockService and PropertiesService correctly, with minor flush placement or timeout tuning issues. | Uses partial locking or falls back to targetRow - 1 math vulnerable to row-deletion ID collisions. | No concurrency lock; simultaneous form submits overwrite or duplicate primary tracking IDs. |
| 2. Relational Schema & Code Syntax Integrity (20 Points) | 0.00% syntax errors; exact Row 1 header match; regex-safe escapeReplacement_() on all merge fields; MailApp quota guards enforced inside loops. | Script runs cleanly with clean schema alignment; lacks one inside-loop quota guard or helper docblock. | Minor merge-tag typos or unescaped $ backreference bugs break currency/text template substitution. | Code contains syntax errors, broken triggers, or missing sheet tab mappings preventing execution. |
| 3. Security, RBAC & Endpoint Hardening (25 Points) | Strict Shared Drive institutional ownership, Viewer-only outputs, XSS escapeHtml(), and bot-immune doGet() → doPost() single-use tokens. | RBAC folders and Protected Ranges set accurately; Web App access scope documented without major leaks. | Over-broad Editor rights on Master Sheet or state mutation triggered directly inside doGet() links. | Personal Drive custody, plaintext credentials, or public write-access exposing organisational PII/fiscal ledgers. |
| 4. Privacy Shield, HITL Friction Gates & ISO Alignment (20 Points) | Full 4-Gate Privacy Shield redaction logs, explicit Friction Gates countering Parasuraman & Manzey (2010) bias, and ISO 27001/42001/NDPA audit trace. | Core PII scrubbed before AI prompts and human sign-off present, though formal Friction Gate attestation is brief. | Incomplete PII redaction or blind AI output forwarding without secondary human verification. | Raw PII/PHI or confidential financial figures pasted directly into unredacted LLM prompts. |
| 5. Live Telemetry Dashboard & Operational ROI (15 Points) | Live Looker Studio scorecards calculate SLA compliance, turnaround latency, and verified USD / local currency savings with zero manual copy-paste. | Functional dashboard displays core KPIs from the Master Sheet with minor filter or labelling rough edges. | Static charts or partial spreadsheet pivot tables requiring manual weekly refreshes. | No live metrics visibility or fabricated ROI figures ungrounded in schema timestamps. |

## 7. Instructor & Academic Appendix (Curriculum Pacing, Case Study Methodology & Research Standards)

> ACADEMIC GOVERNANCE & CURRICULUM GUIDE
> This appendix consolidates the 12-week university semester and 5-day corporate intensive Curriculum Pacing Map (Table BM.8), the Author's Note on Composite Institutional Case Studies (Section 7.2), and APA 7th Edition Research Standards (Section 7.3) for faculty and L&D programme directors.

### 7.1 Instructor & Enterprise L&D Curriculum Pacing Map

To support immediate adoption across undergraduate/postgraduate courses and executive boot camps, Table BM.8 maps Chapters 0–10 across a 12-week university semester and a 5-day corporate training intensive.

### Table BM.8: Curriculum & Training Pacing Map (12-Week University Semester vs. 5-Day Executive Boot Camp)

| Chapter & Core Build | 12-Week University Semester Track | 5-Day Corporate / Public-Sector Boot Camp |
| :--- | :--- | :--- |
| Chapter 0: AIT Foundations & Registry Automation | Week 1: Theory, Maturity Scale & generateReferenceID.gs Lab | Day 1 (Morning): AIT Philosophy, Setup & Registry Lab |
| Chapter 1: Core Office Systems & Staff Onboarding | Week 2: Relational XLOOKUP, Conditional Formatting & ID_Generator_Service.gs | Day 1 (Afternoon): Relational Staff Onboarding & Dept Head Routing |
| Chapter 2: Digital Records Custody & Cloud Vaults | Week 3: ISO 15489 Vault, PropertiesService & 30-Day Retention Trigger | Day 2 (Morning): Zero-Trust Drive Vault & Retention Expiry Monitor |
| Chapter 3: Mobile Field Ops & Live ETL Analytics | Week 4: AppSheet, Event-Driven ETL & Looker Studio Lab | Day 2 (Afternoon): AppSheet Inspection App & Incident Dashboard |
| Chapter 4: Governance Secretariats & AGATS | Week 5: ISO 37000 Governance & AGATS Sidebar Mandate Console | Day 3 (Morning): Board Packs, Whisper/Gemini Minutes & AGATS |
| Chapter 5: Executive Writing & 4-Tier Correspondence | Week 6: BLUF Writing, C-P-R-O Prompts & Correspondence Hub | Day 3 (Afternoon): BLUF Memos & Classification Security Router |
| Chapter 6: HR Leave & Workforce Automation | Week 7: Mid-Semester Review + Leave_Approval_Engine.gs Lab | Day 4 (Morning): Inbox Approval Web App & 30-Day Notifier |
| Chapter 7: Academic Admissions & Enrolment Pipelines | Week 8: ISO 21001, Weighted GPA Screener & Offer Letters | Day 4 (Afternoon): High-Volume Intake Scoring & Offer Pipeline |
| Chapter 8: Service Desk SLA & SERVQUAL Quality | Week 9: ISO 10002, SERVQUAL Gaps & Service_Desk_SLA_Engine.gs | Day 4 (Evening Clinic): SLA Breach Monitors & QA Dashboards |
| Chapter 9: Procurement, Ledger & PO Control | Week 10: COSO Controls, Budget Guard & Split-Order AI Audit | Day 5 (Morning): Concurrent USD Budget Guard (Multi-Currency) & One-Click POs |
| Chapter 10: Healthcare, Grants & WCAG 2.2 Inclusion | Week 11: ISO 27799 PHI Security, IRB Risk Scoring & Inclusion | Day 5 (Afternoon): Weighted IRB Risk Engine & WCAG Control Centre |
| Capstone Synthesis & Audit Assessment | Week 12: Cross-Chapter Build Your Own System Defence & Exam | Day 5 (Closing): Live Institutional Deployment Roadmap & Sign-off |

> INSTRUCTOR & ENTERPRISE L&D ADOPTION KIT — THE ZERO-COST DIGITAL OFFICE
> Built for University Faculties, Civil Service Academies & Corporate L&D Teams:
> 1) Ready-Made Assessment Pack (Back Matter Sec. 6): Complete diagnostic answer keys (Table BM.6), live Google Sheets QUERY() audit scripts (Table BM.6A), and a standardised 100-Point Capstone Production Code Grading Rubric (Table BM.7).
> 2) 8-Jurisdiction Multi-Currency & Statutory Matrix (Table BM.4): 2-minute CONFIG localisation across USD ($ Default), GBP (£ / UK GDPR), EUR (€ / EU AI Act), NGN (₦ / NDPA 2023), ZAR (R / POPIA), KES (Kenya DPA), CAD (PIPEDA), and SGD (Singapore PDPA).
> 3) Zero-Password Chapter-Locked QR Architecture (https://ait.com.ng/kit/ch00–ch10): Scanning any chapter's Section 7 QR unlocks ONLY that chapter's files with zero passwords and zero cross-chapter leaks.

### 7.2 Author’s Note on Composite Institutional Case Studies

> GOVERNANCE & COMPLIANCE — Author’s Note on Composite Institutional Case Studies
> Institutional profiles featured across Chapters 0 through 10—including National Institute of Public Administration, Westland University, Capital Regulatory Authority, Apex Infrastructure Board, Crescentia University, Savannah State University, Federal Technical College, St. Jude University College, Meridian Health Authority, Horizon State Polytechnic, and St. Elizabeth Academic Health & Research Centre—are composite institutional benchmarks synthesised from public-sector, higher-education, healthcare, and corporate administrative audits. Realistic staffing ratios, cycle times, error rates, and standardised USD ($) operational budgets (calibrated regionally in Table BM.4) are preserved faithfully while institutional identities are anonymised to protect confidentiality.

### 7.3 Writing Philosophy, Academic Research Standards & Editorial Conventions

- Simple British English Standard: The manuscript adopts clear, formal British English throughout all prose, executive templates, AI system prompts, and workbook rubrics (retaining exact American spelling solely within cited US/ISO bibliographic titles and JavaScript API identifiers such as setBackgroundColor).
- Research & Citation Policy (APA 7th Edition): Prioritises peer-reviewed journals, recognised international standards (ISO/IEC 27001:2022, ISO/IEC 42001:2023, ISO 15489-1:2016, ISO 9001:2015, ISO 30405:2023, ISO 37000:2021, ISO 27799:2016, ISO/IEC 40500:2025 / WCAG 2.2), global statutory frameworks (GDPR, FERPA, HIPAA, POPIA, and the Nigeria Data Protection Act, 2023 [Act No. 37]), and authoritative industry reports published from 2024 onwards while retaining seminal foundational scholarship with 1:1 in-text and reference parity.
- Audit Log Precision: Cloud logs inside Google Sheets are described accurately as tamper-evident operational audit logs enforced via Protected Ranges, timestamps, and Version History.
---

# END MATTER

### Unified Master Glossary (Chapters 0–10)

All technical, governance, ISO, and AI terminology from Chapters 0 through 10 is consolidated alphabetically below for single-lookup reference across the handbook.

### Table EM.1: Unified Master Glossary of Administrative Information Technology Terms (A–Z)

| Term | Practical & Regulatory Definition | Primary Chapter |
| :--- | :--- | :--- |
| Access Control List (ACL) | A granular permission table specifying exactly which named users or roles may view, comment on, edit, or share a digital folder or document. | Ch. 5 |
| Accidental Archive | An unstructured collection of files scattered across personal computer hard drives, USB sticks, email threads, and unlabelled physical cartons without central indexing or retention controls. | Ch. 2 |
| Action Mandate Directive | A formal, system-generated PDF instruction issued by a governance secretariat notifying an assigned officer of a ratified resolution and target deadline. | Ch. 4 |
| Administrative Discretion | The statutory judgement exercised by a human supervisor or committee when approving leave, evaluating staff, or deciding disciplinary matters. | Ch. 6 |
| Administrative Information Technology (AIT) | The applied operational discipline focused on designing, automating, and governing front-line office workflows, digital intake forms, document generation pipelines, and administrative records. | Ch. 0 |
| AGATS (Automated Governance & Action Tracking System) | A zero-cost Google Workspace automation platform combining a custom sidebar console, Google Docs templates, and Apps Script to issue PDF mandates and log timestamps. | Ch. 4 |
| AIT Core Structural Model | The mandatory five-stage architectural sequence—People → Process → Information → Technology → Governance—governing every workplace digital transformation initiative. | Ch. 1 |
| AIT Maturity Scale | The official 5-level diagnostic scale (Level 1 – Manual Administration → Level 2 – Digitised Administration → Level 3 – Integrated Administration → Level 4 – Intelligent Administration → Level 5 – AI-Powered Administration) measuring institutional progression (see Table FM.3). | Ch. 0 |
| AppSheet | A no-code cloud application platform that transforms structured Google Sheets tables into mobile and web forms featuring dropdowns, photo capture, GPS logging, and offline sync. | Ch. 3 |
| Archive Reference Code (ARC ID) | A persistent, sequential tracking identifier (such as ARC-2027-001) automatically generated upon record ingestion to enable instant search and audit traceability. | Ch. 2 |
| Audi Alteram Partem | A core principle of natural justice (“hear the other side”) requiring investigative panels to give every affected party fair opportunity to respond to evidence. | Ch. 5 |
| AutoCrat | A free Google Workspace Marketplace add-on that merges rows from a Google Sheet into a Google Docs template, exports formatted PDF documents, archives them in Google Drive, and emails them automatically. | Ch. 0 |
| Batch Processing | A legacy administrative method in which paper forms or digital records accumulate over days or weeks before being entered and analysed in bulk. | Ch. 3 |
| BLUF (Bottom Line Up Front) | An executive writing protocol that places the core decision, recommendation, orrequired action in the opening lines of a memo, brief, or report. | Ch. 5 |
| Board of Directors | A statutory corporate governance body responsible for strategic direction, capital allocation, and fiduciary oversight under ISO 37000:2021. | Ch. 4 |
| Boundary Microphone | A low-profile omnidirectional table microphone placed centrally in a boardroom or chamber to capture clear, balanced speech for AI transcription. | Ch. 4 |
| Bureaucratic Theory (Weberian) | Classical administrative theory introduced by Max Weber emphasising written rules, clear division of labour, hierarchy, and formal record-keeping—modernised in AIT through secure cloud databases and automated audit logs. | Ch. 1 |
| C-P-R-O Prompt Framework | A four-part prompt engineering structure—Context, Purpose, Raw Inputs, and Output Format—used to generate accurate, compliant administrative drafts in Google Gemini. | Ch. 5 |
| Closed-Loop Feedback System | An administrative workflow capturing post-resolution satisfaction ratings and SLAmetrics to drive continuous process improvements. | Ch. 8 |
| Concurrent Budget Control | Automated programmatic verification of departmental ledger balances at the exact moment a requisition is submitted, blocking overruns prior to commitment. | Ch. 9 |
| COSO Internal Control Framework | Five-pillar governance architecture (Control Environment, Risk Assessment, Control Activities, Information & Communication, Monitoring) embedded inside digital workflows. | Ch. 9 |
| Cost of Poor Quality (COPQ) | Combined direct and indirect financial drain caused by rework, duplicate status inquiries, SLA penalties, and lost stakeholder trust. | Ch. 8 |
| Data Anonymisation Layer | A mandatory pre-processing step stripping legal names, birthdates, phone numbers, and school proxies from student records prior to Generative AI evaluation. | Ch. 7 |
| Data De-Identification Protocol | The mandatory privacy practice of stripping personal names, National Identification Numbers (NIN), bank account details, and exact financial figures before entering text into external AI tools. | Ch. 2 |
| Data Hygiene | The practice of enforcing clean, consistent, and validated data at the point of entry (using required fields, email checks, and dropdown menus) so downstream automated workflows run without error. | Ch. 1 |
| Data Sanitisation Protocol | The security procedure of stripping real names, National Identification Numbers (NIN), bank account details, and salary/compensation figures before pasting text into external AI tools. | Ch. 1 |
| Decision Register | A searchable, range-protected digital ledger backed by a tamper-evident operational audit log recording adopted motions, proposers, seconders, and implementation status. | Ch. 4 |
| Defensive Bureaucracy | Heavy paper-based clearance chains and isolated data silos designed solely to avoid regulatory penalties at the expense of service speed and human care. | Ch. 10 |
| Digital Filing Taxonomy | A standardised, enterprise-wide folder hierarchy and file-naming structure (e.g., ARC-2027-FIN-CON-0042.pdf) that eliminates duplicate filenames and search delays. | Ch. 2 |
| Digital System Architect | An administrative officer or operational coordinator who designs, connects, and manages automated no-code and AI-assisted workflows rather than performing manual data re-entry. | Ch. 1 |
| Digitised Bureaucracy | The inefficient practice of replacing paper forms with static digital files (such as emailing Word documents to be printed, signed by hand, and scanned) without automating the underlying workflow. | Ch. 1 |
| Documented Information (ISO 9001:2015) | Structured operational records, SOPs, and correspondence controlled under ISO 9001:2015 Clause 7.5 to verify process compliance and traceability. | Ch. 5 |
| Draft Inflation | An operational writing failure where unformatted memos or reports bury critical decisions beneath unnecessary background narrative. | Ch. 5 |
| Dynamic Merge Tag | A placeholder enclosed in double angle brackets (such as <<First Name>> or <<Request ID>>) placed inside a document template so automation software can replace it with live spreadsheet data. | Ch. 0 |
| Dynamic Watermarking | An automated security technique that prints a viewer’s email address and access timestamp across document pages to deter unauthorised screen photography. | Ch. 4 |
| Enrolment Yield | The percentage of admitted applicants who formally accept their admission offer and register for classes. | Ch. 7 |
| Event Trigger | An automated rule in Google Apps Script (such as On form submit, On change, or Time-driven) that launches a script automatically without manual clicks. | Ch. 3 |
| Event-Driven Architecture (EDA) | A modern systems design pattern in which software triggers automated actions the instant a specific state change—such as a mobile form submission—occurs. | Ch. 3 |
| Event-Driven Trigger | An automated rule (such as On form submit) that launches a Google Apps Script function or AutoCrat merge job the exact instant a user submits a form. | Ch. 1 |
| Expiring Access Link | A time-bound Google Drive permission setting that automatically revokes a user’s viewing rights after a scheduled date (such as 7 days post-meeting). | Ch. 4 |
| Explicit Knowledge | Organisational knowledge codified into formal, retrievable media—such as indexed registers, Standard Operating Procedures (SOPs), and archived PDF certificates. | Ch. 2 |
| Extract, Transform, Load (ETL) | A three-stage data pipeline that captures raw operational inputs (Extract), cleans and standardises them via scripts (Transform), and feeds live analytics dashboards (Load). | Ch. 3 |
| FERPA & GDPR | Statutory data privacy laws governing educational records (United States) and personal data protection (United Kingdom and European Union), complemented in Nigeria by the NDPA (2023). | Ch. 7 |
| Final Disposition | The fourth stage of the Records Lifecycle involving either permanent historical preservation or certified secure destruction once a record’s legal retention period expires. | Ch. 2 |
| Four-Engine Technological Architecture | The integrated low-code stack combining AppSheet (Front Door), Google Sheets (Database), Google Apps Script (Muscle), Looker Studio (Eyes), and Google Gemini (Brain). | Ch. 3 |
| General Systems Theory | An organisational model viewing administrative workflows as connected Inputs, Processing, Outputs, and Feedback loops. | Ch. 7 |
| Google Apps Script (GAS) | A cloud-based JavaScript automation platform built into Google Workspace that executes custom background rules—such as generating sequential Reference IDs—when triggered by events like form submissions. | Ch. 0 |
| Google Shared Drive | An enterprise Google Workspace repository where files belong to the organisation rather than individual employees, preventing record loss upon staff exit. | Ch. 6 |
| Governing Council | The supreme statutory authority of a public institution or university responsible for legal solvency, property assets, and government policy compliance. | Ch. 4 |
| Human-in-the-Loop (HITL) | An AI governance principle requiring qualified human officers to review, verify, and authorise AI-drafted outputs before any binding decision, payment, or official correspondence is issued. | Ch. 0 |
| Information Hierarchy | The four-tier progression transforming raw data into structured information, fixed operational records, and actionable institutional knowledge. | Ch. 2 |
| Institutional Memory | The collective operational history, compliance records, decisions, and procedural know-how preserved by an organisation across staff transitions. | Ch. 2 |
| Institutional Review Board (IRB) | An ethics oversight committee responsible for evaluating research protocols involving human participants or sensitive personal health data. | Ch. 10 |
| ISO 10002:2018 | The international quality management standard providing guidelines for transparent, responsive complaints and feedback handling. | Ch. 8 |
| ISO 15489-1:2016 | The international standard specifying core concepts and principles for creating, capturing, and managing authentic, reliable, and usable institutional records. | Ch. 0 |
| ISO 20400:2017 | The international guidance standard establishing accountability, transparency, and lifecycle Value-for-Money governance across procurement. | Ch. 9 |
| ISO 21001:2018 | The international management system standard specifically designed for educational organisations and training academies. | Ch. 7 |
| ISO 27799:2016 | The international health informatics standard defining security controls for protecting confidentiality, integrity, and availability of Personal Health Information (PHI). | Ch. 10 |
| ISO 30405:2023 | The international standard providing guidelines on transparent, auditable, and unbiased recruitment governance and workflows. | Ch. 6 |
| ISO 31000:2018 | The international standard providing principles and structured processes for enterprise operational and contractual risk management. | Ch. 9 |
| ISO 37000:2021 | The international standard providing benchmark principles and guidance for effective, ethical, and accountable organisational governance. | Ch. 4 |
| ISO 37001:2016 | The international anti-bribery management standard requiring spending thresholds, segregation of duties, and transaction audit controls. | Ch. 9 |
| ISO 56002:2019 | The international innovation management guidance standard structuring how organisations capture, evaluate, and scale R&D initiatives. | Ch. 10 |
| ISO 8000-61:2016 | The international standard specifying process reference models for enterprise data quality management across capture, transformation, and reporting workflows. | Ch. 3 |
| ISO 9001:2015 | The international standard specifying requirements for a documented, evidence-based Quality Management System (QMS). | Ch. 8 |
| ISO/IEC 27001:2022 | The international standard defining requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS). | Ch. 0 |
| ISO/IEC 40500:2025 & W3C WCAG 2.2 | International digital accessibility specifications (Second Edition adopting WCAG 2.2) ensuring portals, documents, and dashboards are usable by people with visual, auditory, motor, or cognitive differences. | Ch. 10 |
| ISO/IEC 42001:2023 | The international standard specifying requirements for an Artificial Intelligence Management System (AIMS), ensuring responsible, transparent, and human-accountable AI deployment. | Ch. 0 |
| Key-Person Dependency | An acute operational vulnerability occurring when critical institutional records orfiling logic reside solely in one employee’s memory or password-protected device. | Ch. 2 |
| LockService | A Google Apps Script utility (getScriptLock) preventing concurrent form submissions from colliding or generating duplicate Applicant IDs. | Ch. 7 |
| Looker Studio | A cloud business intelligence and visualisation platform that connects directly to live databases to display interactive KPI scorecards, charts, and filters. | Ch. 3 |
| Mail-Merge Engine (AutoCrat) | A free Google Workspace extension that reads rows from a Google Sheet, injects cell values into <<merge tags>> inside a Google Doc template, exports a PDF, and emails it automatically. | Ch. 1 |
| Master Records Index Ledger | A central, structured Google Sheet register serving as the authoritative single source of truth for all ingested documents, metadata, and Archive IDs. | Ch. 2 |
| Maverick Buying | Off-budget purchasing conducted outside approved procurement workflows, generating unrecorded institutional liabilities. | Ch. 9 |
| Merge Tag | A machine-readable placeholder (such as <<Reference_Number>> or <<Subject_Heading>>) inside a template document that automation scripts replace with live record values. | Ch. 5 |
| Nigeria Data Protection Act, 2023 (NDPA) | Nigeria’s primary statutory framework governing lawful processing, consent, security, and cross-border handling of personal and sensitive health data. | Ch. 10 |
| No-Code / Low-Code Automation | Software configuration methods that allow non-programmers to build functional digital workflows using visual menus, spreadsheet logic, and AI-assisted scripts. | Ch. 0 |
| onFormSubmit Trigger | An event-driven Google Apps Script trigger that executes ID generation and eligibility scoring the instant a candidate submits a Google Form. | Ch. 7 |
| PDCA Cycle | W. Edwards Deming’s four-stage continuous quality improvement loop: Plan, Do, Check, and Act. | Ch. 8 |
| Personally Identifiable Information (PII) | Any data that can identify a specific individual—including full names, National Identification Numbers (NIN), staff IDs, private email addresses, bank details, or salary figures—which must be stripped before pasting text into external AI tools. | Ch. 0 |
| PHI / PII Redaction Layer | An automated or procedural gate stripping patient names, hospital numbers, emails, and exact birthdates before sending records to Generative AI models. | Ch. 10 |
| PII Redaction Protocol | Mandatory privacy safeguard stripping personal identifiers (names, emails, phones, NINs) before sending ticket excerpts to Generative AI. | Ch. 8 |
| Primary Key | A unique identifier column (such as Task ID: TSK-2027-001) that distinguishes every single row in a relational database table. | Ch. 3 |
| Principal-Agent Theory | An economic governance model explaining how code-enforced spending controls align departmental spenders (agents) with institutional boards (principals). | Ch. 9 |
| Principle of Least Privilege (PoLP) | An information security rule granting each staff member only the minimum folder and file access rights necessary to perform their assigned duty. | Ch. 5 |
| Prompt Engineering | The structured practice of writing clear instructions—defined by Role, Task, Context, and Output Format—to guide generative AI tools like Google Gemini in producing accurate scripts, formulas, and administrative drafts. | Ch. 0 |
| Quorum | The minimum number of voting members required to be present before a meeting, committee, board, or senate can legally transact business. | Ch. 4 |
| R.O.C.E. Prompt Framework | A four-part Google Gemini prompt structure—Role, Objective, Constraint, and Evidence—designed for disciplined HR drafting and transcript synthesis. | Ch. 6 |
| Records Lifecycle | The four sequential phases every record passes through: Creation (Ingestion), Active Maintenance, Inactive Archiving, and Final Disposition. | Ch. 2 |
| Reporting Lag | The operational delay between an incident occurring in the field and its visual presentation to leadership—reduced from 14 days to 30 seconds by AIT pipelines. | Ch. 3 |
| Retention Schedule | A formal compliance rule specifying how long different categories of records (e.g., 3 years, 7 years, 10 years, or permanent) must be retained before disposition. | Ch. 2 |
| Role-Based Access Control (RBAC) | An access governance architecture that assigns document permissions based on organisational roles (such as Secretariat, Executive Officer, or General Staff). | Ch. 5 |
| Root-Cause Analysis (5 Whys) | A structured investigative technique that drills beneath surface delays to remove underlying systemic bottlenecks. | Ch. 8 |
| Service Level Agreement (SLA) | A measurable commitment defining maximum acknowledgement and resolution timeframes per priority classification. | Ch. 8 |
| SERVQUAL Framework | A five-dimensional service quality model evaluating Tangibles, Reliability, Responsiveness, Assurance, and Empathy. | Ch. 8 |
| Single Source of Truth | A central, authoritative master database (such as a linked Google Sheet register) from which all downstream reports, PDFs, and dashboards pull verified information. | Ch. 1 |
| SLA Breach Escalation | An automated time-driven alert triggered when an open ticket crosses its target resolution window. | Ch. 8 |
| Sociotechnical Systems (STS) Theory | An organisational design framework demonstrating that sustainable operational reliability requires engineering technical controls (software scripts, schemas, and cloud automation) jointly with human oversight, staff training, and ethical judgement. | Ch. 0, 6, 10 |
| Split-Requisition Structuring | A procurement evasion pattern where a single large purchase is divided artificially into multiple smaller requests below senior approval thresholds. | Ch. 9 |
| Spreadsheet Chaos | Data fragmentation caused when staff circulate multiple uncoordinated copies ofan Excel or sheet file, resulting in broken formulas and conflicting records. | Ch. 3 |
| Student Lifecycle Framework | The six-stage administrative model covering Attract, Admit, Enrol, Retain, Graduate, and Alumni operations. | Ch. 7 |
| Tacit Knowledge | Uncodified operational expertise, historical context, and informal routines held inside employees’ minds rather than documented in accessible registers. | Ch. 2 |
| Tamper-Evident Operational Audit Log | A chronological digital record (such as Google Sheets timestamps, Protected Ranges, and Version History) showing who submitted, modified, or approved a record and when the action occurred. | Ch. 0 |
| Tamper-Evident Read-Only Vault | A protected digital storage state (Viewer-only Google Drive folder permissions paired with Google Sheets Version History and Protected Ranges) deterring unauthorised edits or accidental deletion. | Ch. 2 |
| Terms of Reference (ToR) | The formal charter defining a committee or panel’s mandate, membership, authority limits, quorum rules, and reporting obligations. | Ch. 4 |
| Three-Way Matching | Automated verification matching line items, quantities, and prices across the Purchase Requisition, Purchase Order, and Goods Received Note. | Ch. 9 |
| Time-Driven Trigger | An automated Google Apps Script schedule (such as a midnight daily timer) executing compliance scans and 30-day advance email notifications. | Ch. 6 |
| Total Quality Management (TQM) | An enterprise management philosophy embedding continuous quality control and error prevention into every administrative step. | Ch. 8 |
| Trigger (Event-Driven) | An automated rule (such as On form submit) that instructs a script or add-on to execute immediately whenever a specific user action occurs. | Ch. 0 |
| Universal Design | Proactive design of digital intake forms, PDF certificates, and analytics boards so they remain barrier-free without retrospective retrofitting. | Ch. 10 |
| Value-for-Money (VfM) Matrix | Structured procurement scoring evaluating total lifecycle cost, delivery lead time, warranty SLA, hidden fees, and technical compliance. | Ch. 9 |
| Web App Token-Secured Approval | A bot-immune Google Apps Script pattern pairing a read-only doGet confirmation card with a one-time-token validated doPost endpoint. | Ch. 9 |
| Weberian Bureaucracy Theory | An administrative governance model emphasising explicit written rules, impartial evaluation, and permanent institutional records. | Ch. 7 |
| Weighted Risk Scoring | An Apps Script calculation combining USD funding thresholds (> $100,000 USD / > $500,000 USD; localised per Table BM.4) and human-subject flags to assign proposals to Exempt, Expedited, or Full IRB review. | Ch. 10 |
| Zero-Trust Document Distribution | A strict access-control model that eliminates unencrypted email attachments in favour of restricted, Viewer-only cloud links with download, print, and copy disabled. | Ch. 4 |

## Back Cover Copy — The Zero-Cost Digital Office (Administrative Information Technology (AIT))

> BACK COVER COPY — THE ZERO-COST DIGITAL OFFICE · ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT)
> Stop losing institutional hours to paper ledgers, manual mail merges, and brittle spreadsheet row math.
> The Zero-Cost Digital Office: Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI Using Free Cloud Tools (Administrative Information Technology (AIT), 2027 Edition, Complete Chapters 0–10) delivers a complete, $0.00-software-licence blueprint uniting academic rigour (30% scholarly governance & ISO/IEC compliance) with production-hardened implementation (70% copy-paste Google Workspace engines).
> Key Edition Assets for Practitioners, Professors & Enterprise L&D Leaders:
> • 100-Point Capstone Assessment Rubric & Instructor Answer Key (Back Matter Section 6, Tables BM.6–BM.7).
> • 8-Jurisdiction Multi-Currency & Statutory Calibration Matrix (Back Matter Table BM.4): USD ($), GBP (£), EUR (€), NGN (₦ / NDPA 2023), ZAR (R / POPIA), KES, CAD, and SGD in two minutes.
> • Zero-Password Signed Chapter-Locked QR Architecture (https://ait.com.ng/kit/ch00–ch10): Every chapter QR unlocks strictly its own isolated scripts, CSV schemas, and Docs templates without cross-chapter leaks.
