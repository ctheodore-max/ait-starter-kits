#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const BOOK_PATH = path.resolve('src/data/fullPdfBook.json');
const book = JSON.parse(fs.readFileSync(BOOK_PATH, 'utf8'));

// ============================================================================
// 1. GLOBAL STRING CLEANUP & 2027 EDITION NORMALISATION
// ============================================================================
function cleanText2027(str, opts = {}) {
  if (typeof str !== 'string') return str;
  const { isReference = false, isCode = false } = opts;

  let s = str;

  // Remove promotional "Bestseller" wording everywhere
  s = s.replace(/\bGLOBAL BESTSELLER EDITION\b/g, '2027 EDITION');
  s = s.replace(/\bBESTSELLER GOLDEN RULE\b/g, 'AIT GOLDEN RULE');
  s = s.replace(/\bBestseller Golden Rule\b/g, 'AIT Golden Rule');
  s = s.replace(/\bGlobal Bestseller\b/g, 'Practical Handbook');
  s = s.replace(/\bBestseller\b/g, 'Practical Handbook');
  s = s.replace(/\bbestseller\b/g, 'practical handbook');

  // Fix known spacing / punctuation / currency typos
  s = s.replace(/equiv\.\s*\(₦18,600,000\),000/g, 'equiv. (₦18,600,000)');
  s = s.replace(/\(₦1,000,000,\)/g, '(₦1,000,000)');
  s = s.replace(/,\)/g, ')');
  s = s.replace(/formsand/g, 'forms and');
  s = s.replace(/publicforms/g, 'public forms');
  s = s.replace(/Sub-\s+30s/g, 'Sub-30s');
  s = s.replace(/REF-2026-\s*001/g, 'REF-2027-001');
  s = s.replace(/REF-\s+2026-\s*001/g, 'REF-2027-001');
  s = s.replace(/REF-\s+2026-088/g, 'REF-2027-088');
  s = s.replace(/REF-\s+2026-XXX/g, 'REF-2027-XXX');
  s = s.replace(/EMP-2026-\s*001/g, 'EMP-2027-001');
  s = s.replace(/ARC-\s*2026-\s*/g, 'ARC-2027-');
  s = s.replace(/TSK-\s*2026-\s*/g, 'TSK-2027-');
  s = s.replace(/DEC-\s*2026-\s*/g, 'DEC-2027-');
  s = s.replace(/APP-2026/g, 'APP-2027');
  s = s.replace(/GRT-2026/g, 'GRT-2027');
  s = s.replace(/ACC-2026/g, 'ACC-2027');
  s = s.replace(/offerand/g, 'offer and');
  s = s.replace(/&&existingNotes/g, '&& existingNotes');

  // Neutralise regional-only acronyms in core text/templates
  s = s.replace(/FIRS Tax Identification Numbers \(TIN\)/g, 'Tax Identification Numbers (TIN)');
  s = s.replace(/Tax_ID \(FIRS TIN\)/g, 'Tax_ID (TIN)');
  s = s.replace(/\(FIRS TIN\)/g, '(Tax ID / TIN)');
  s = s.replace(/FIRS TIN/g, 'Tax Identification Number (TIN)');
  s = s.replace(/JAMB Registration Numbers/g, 'National Entrance Exam IDs');
  s = s.replace(/\bJAMB\b/g, 'National Entrance Exam ID');
  s = s.replace(/\[NUBAN_TOKEN\]/g, '[BANK_ACCOUNT_TOKEN]');
  s = s.replace(/Account_Number \(NUBAN\)/g, 'Account_Number (Bank Account Identifier)');
  s = s.replace(/NUBAN Bank Account Details/g, 'Bank Account Identifiers');
  s = s.replace(/bank NUBANs/g, 'bank account identifiers');
  s = s.replace(/Bank NUBANs/g, 'Bank Account Identifiers');
  s = s.replace(/\bNUBANs\b/g, 'Bank Account Identifiers');
  s = s.replace(/\bNUBAN\b/g, 'Bank Account Identifier');

  // Roll 2026 tracking IDs, dates, copyright & edition metadata -> 2027
  // Preserve genuine external 2026 academic reference (EDUCAUSE 2026)
  if ((isReference && /EDUCAUSE/i.test(s)) || /EDUCAUSE,\s*2025,\s*2026/i.test(s)) {
    return s;
  }

  s = s.replace(/Copyright © 2026/g, 'Copyright © 2027');
  s = s.replace(/© 2026/g, '© 2027');
  s = s.replace(/&copy; 2026/g, '&copy; 2027');
  s = s.replace(/\(2026\)/g, '(2027)');
  s = s.replace(/2024–2026/g, '2024–2027');
  s = s.replace(/V2026/g, 'V2027');
  s = s.replace(/FY\s*2026/g, 'FY 2027');
  s = s.replace(/FY2026/g, 'FY2027');
  s = s.replace(/_2026_/g, '_2027_');
  s = s.replace(/_2026\b/g, '_2027');
  s = s.replace(/-2026-/g, '-2027-');
  s = s.replace(/\/2026\//g, '/2027/');
  s = s.replace(/30\/11\/2026/g, '30/11/2027');
  s = s.replace(/14\/10\/2026/g, '14/10/2027');
  s = s.replace(/04\/05\/2026/g, '04/05/2027');
  s = s.replace(/20261011/g, '20271011');
  s = s.replace(/20260415/g, '20270415');
  s = s.replace(/2026 Q3/g, '2027 Q3');
  s = s.replace(/Admissions Portal 2026/g, 'Admissions Portal 2027');
  s = s.replace(/2026-(0[1-9]|1[0-2])-/g, '2027-$1-');
  s = s.replace(/2026 Edition/g, '2027 Edition');
  s = s.replace(/2026 ACADEMIC SESSION/g, '2027 ACADEMIC SESSION');
  s = s.replace(/indexed in 2026/g, 'indexed in 2027');
  s = s.replace(/Edeyoe, C\. O\. \(2026\)/g, 'Edeyoe, C. O. (2027)');
  s = s.replace(/(January|February|March|April|May|June|July|August|September|October|November|December|Dec)\s+2026\b/g, '$1 2027');
  s = s.replace(/(October|November|December) 15, 2026/g, '$1 15, 2027');

  // In code blocks, also ensure year-literal examples update
  if (isCode) {
    s = s.replace(/2026-/g, '2027-');
    s = s.replace(/_2026/g, '_2027');
  }

  return s;
}

function walkAndClean(blocks) {
  let inRefs = false;
  for (const blk of blocks) {
    if (blk.type === 'heading' && /References$/i.test(blk.text || '')) inRefs = true;
    else if (blk.type === 'heading' && blk.level <= 2 && !/References/i.test(blk.text || '')) inRefs = false;

    if (typeof blk.text === 'string') {
      blk.text = cleanText2027(blk.text, { isReference: inRefs });
    }
    if (typeof blk.title === 'string') {
      blk.title = cleanText2027(blk.title, { isCode: blk.type === 'code' });
    }
    if (Array.isArray(blk.lines)) {
      blk.lines = blk.lines.map((ln) => cleanText2027(ln, { isCode: blk.type === 'code' }));
    }
    if (Array.isArray(blk.rows)) {
      blk.rows = blk.rows.map((row) => row.map((cell) => cleanText2027(cell, { isReference: inRefs })));
    }
  }
}

walkAndClean(book.frontMatter);
walkAndClean(book.backMatter);
for (const k of Object.keys(book.chapters)) {
  walkAndClean(book.chapters[k]);
}

// ============================================================================
// 2. FRONT MATTER: 2027 METADATA, 2-PAGE CHEAT SHEET & REGIONAL COMPLIANCE BOX
// ============================================================================
if (book.frontMatter[0]?.type === 'paragraph') {
  book.frontMatter[0].text =
    'Administrative Information Technology (AIT): Zero-Cost Cloud Workflows, No-Code Automation, and Responsible AI for Modern Organisations (2027 Edition) — Copyright © 2027 Christopher O. Edeyoe. All rights reserved.';
}
if (book.frontMatter[3]?.type === 'table') {
  book.frontMatter[3].rows = book.frontMatter[3].rows.map((r) => {
    if (r[0] === 'Edition') return ['Edition', '2027 Complete Edition (Chapters 0–10, Turnkey Companion Starter Kits & Unified Index)'];
    if (r[0] === 'Editorial Standard') return ['Editorial Standard', 'Formal British English • APA 7th Edition (2024–2027 Priority) • ISO 8000 / 15489 / 27001 / 42001'];
    return r;
  });
}

// Upgrade FM[8..14] Executive ROI & Architecture Cheat Sheet + Regional Callout
book.frontMatter[8].text = 'EXECUTIVE CHEAT SHEET • PAGE 1 OF 2: ENTERPRISE BUSINESS CASE & PORTFOLIO ROI';
book.frontMatter[9].text = 'Executive ROI & Architecture Cheat Sheet (Chapters 0–10)';
book.frontMatter[10].text =
  'Briefing for Vice-Chancellors, Permanent Secretaries, Registrars, and Chief Financial Officers: Every system in this handbook operates on existing Google Workspace or zero-cost personal Google Accounts ($0.00 software licence fee). All financial valuations below default to US Dollars (USD $), with parameterised CONFIG calibration across GBP (£), EUR (€), NGN (₦), ZAR (R), KES, CAD, and SGD in Table BM.4.';

// Clean FM[11] ROI table savings phrasing & FM[12] callout
if (book.frontMatter[11]?.type === 'table') {
  book.frontMatter[11].rows = book.frontMatter[11].rows.map((row) =>
    row.map((cell) =>
      cell
        .replace(/\$0\.00 USD \(₦0\.00\)/g, '$0.00 software licence')
        .replace(/\bUSD equiv\.\s*\(₦[^)]+\)/g, 'USD')
        .replace(/\(₦[^)]+\)/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim()
    )
  );
}
if (book.frontMatter[12]?.type === 'callout') {
  book.frontMatter[12].lines = [
    'PORTFOLIO TOTALS ($0.00 SOFTWARE LICENCE): 86.7%–99.9% cycle-time compression • 0% misplaced dossiers • $200,000 USD maverick spend',
    'eliminated • Over $485,000+ USD documented annual savings and avoided losses across Chapters 0–10 (regional equivalents calibrated in Table BM.4).'
  ];
}

// Inject Regional Compliance & Currency Cheat Sheet Callout into Front Matter after 90-Day Roadmap (FM[14])
const fmRegionalCheatIdx = book.frontMatter.findIndex((b) => b.type === 'callout' && /REGIONAL COMPLIANCE/i.test((b.lines || [])[0] || ''));
if (fmRegionalCheatIdx === -1) {
  book.frontMatter.splice(15, 0, {
    type: 'callout',
    lines: [
      'REGIONAL COMPLIANCE & CURRENCY CALIBRATION — Global Defaults with 2-Minute Localisation (Table BM.4)',
      '• Default Primary Standard (USD / $): US HIPAA (Ch. 10 PHI BAA), FERPA (Ch. 7 student records), and SOX Section 404 (Ch. 9 dual-tier PO controls).',
      '• United Kingdom (GBP / £): UK GDPR & Data Protection Act 2018 (ICO lawful basis); Google Workspace UK/EU data region pinning; Procurement Act 2023.',
      '• Nigeria / West Africa (NGN / ₦): Nigeria Data Protection Act 2023 (NDPA, 7-year Drive retention, consent header); Public Procurement Act 2007.',
      '• South Africa (ZAR / R): POPIA Act 4 of 2013 (Information Officer Shared Drive ACL custody & Section 18 intake notice).'
    ]
  });
}

// Re-find FM section blueprint & Quick-Start table dynamically
for (let i = 0; i < book.frontMatter.length; i++) {
  const b = book.frontMatter[i];
  if (b.type === 'table' && b.rows?.[0]?.[0] === 'Your Immediate Administrative Bottleneck') {
    b.rows = b.rows.map((row) =>
      row.map((cell) =>
        cell.replace('Concurrent Naira Budget Guard', 'Concurrent USD Budget Guard (Multi-Currency Parameterised)')
      )
    );
  }
  if (b.type === 'paragraph' && /identical 17-section/i.test(b.text || '')) {
    b.text = b.text
      .replace('identical 17-section', 'identical 16-section')
      .replace('plus a Glossary of Key Terms', 'feeding one Unified Master Glossary in the Back Matter')
      .replace('Section 8 of every chapter', 'Section 7 (AIT Implementation Lab) of every chapter');
  }
  if (b.type === 'heading' && /Table FM\.4:/i.test(b.text || '')) {
    b.text = 'Table FM.4: Standardised Build Lab Section Blueprint (Section 7: Subsections A–R)';
  }
  if (b.type === 'heading' && /Table FM\.5:/i.test(b.text || '')) {
    b.text = 'Table FM.5: Master Companion Repository Index Across All Eleven Chapters ($0.00 Software Builds)';
  }
  if (b.type === 'table' && b.rows?.[0]?.[1] === 'Domain Build & Standardised Root Folder') {
    b.rows = b.rows.map((r) => {
      if (r[0] === 'Chapter 4') {
        r[2] = 'AGATS_Console.gs + Sidebar.html';
      }
      return r;
    });
  }
  if (b.type === 'callout' && /Turnkey Companion Starter Kit/i.test((b.lines || [])[0] || '')) {
    b.lines = [
      'OPERATIONAL EFFICIENCY — Turnkey Companion Starter Kit — Zero-Password Chapter QR Architecture (Chapters 0–10)',
      'Rather than manually re-typing 250-line Google Apps Scripts from printed pages, readers scan the isolated QR Access Card',
      'at the start of Section 7 (AIT Implementation Lab) in any chapter (/kit/ch00 through /kit/ch10). Each QR unlocks ONLY that',
      'chapter’s turnkey Drive folder with zero password: (a) complete debugged .gs script (+ Sidebar.html in Ch. 4), (b) pre-built',
      'Google Sheet ready for "Make a Copy", and (c) pre-tagged Google Docs merge template.'
    ];
  }
  if (b.type === 'paragraph' && /15\. Turnkey Companion Starter Kit/i.test(b.text || '')) {
    b.text = b.text;
  }
}

// Fix FM[15] heading index note in Ch0–Ch10 ("Front Matter Section 15") -> keep accurate
// Fix Ch. 0 Opening global breadth
if (book.chapters['0']) {
  for (const b of book.chapters['0']) {
    if (b.type === 'paragraph' && b.text && b.text.includes('across Nigeria')) {
      b.text = b.text.replace('across Nigeria', 'across North America, Europe, Asia, and Africa');
    }
  }
}

// ============================================================================
// 3. HARDEN & STANDARDISE ALL GOOGLE APPS SCRIPTS + CH. 4 SIDEBAR.HTML
// ============================================================================
const CH3_PROMPT_FIX = [
  'ROLE: You are an expert Google Apps Script engineer building zero-error facilities automation.',
  'TASK: Write processNewTaskSubmission(e) for Task_Database (Master_Tasks tab).',
  'CONSTRAINTS:',
  '1. Wrap all spreadsheet reads and writes inside LockService.getScriptLock() with waitLock(25000) and a try...finally block.',
  '2. Generate sequential IDs formatted TSK-2027-001 using atomic PropertiesService.getScriptProperties() (never targetRow - 1) and flush changes.',
  '3. Trim whitespace from Task Description, normalise Category/Location to Title Case, and check MailApp.getRemainingDailyQuota() < 1 before alerting.',
  'OUTPUT: Return clean commented JavaScript ready to copy directly into Extensions -> Apps Script.'
];

const CH3_PROCESS_NEW_TASK_GS = [
  '/**',
  ' * ============================================================================',
  ' * CHAPTER 3: MOBILE FIELD OPERATIONS & LIVE ETL TASK ROUTING',
  ' * File: processNewTaskSubmission.gs',
  ' * Author: Christopher O. Edeyoe (2027 Edition)',
  ' * Description: Normalises AppSheet/Form intake, assigns atomic TSK-2027-XXX IDs',
  ' *              via LockService + PropertiesService, and sends quota-safe Urgent alerts.',
  ' * ============================================================================',
  ' */',
  'const OPS_CONFIG = {',
  '  SHEET_NAME: "Master_Tasks",',
  '  ENGINEER_DISPATCH_EMAIL: "facilities-dispatch@institution.org",',
  '  URGENT_PRIORITY: "Urgent",',
  '  CRITICAL_PRIORITY: "Critical"',
  '};',
  '',
  'function getNextTaskId_() {',
  '  const props = PropertiesService.getScriptProperties();',
  '  const current = parseInt(props.getProperty("TSK_SEQ_2027") || "0", 10);',
  '  const next = current + 1;',
  '  props.setProperty("TSK_SEQ_2027", String(next));',
  '  return "TSK-2027-" + Utilities.formatString("%03d", next);',
  '}',
  '',
  'function toTitleCase_(val) {',
  '  return String(val || "")',
  '    .trim()',
  '    .toLowerCase()',
  '    .replace(/\\b\\w/g, function(ch) { return ch.toUpperCase(); });',
  '}',
  '',
  'function processNewTaskSubmission(e) {',
  '  const lock = LockService.getScriptLock();',
  '  try {',
  '    lock.waitLock(25000);',
  '  } catch (lockErr) {',
  '    Logger.log("Lock acquisition failed in processNewTaskSubmission: " + lockErr.toString());',
  '    return;',
  '  }',
  '',
  '  try {',
  '    const ss = SpreadsheetApp.getActiveSpreadsheet();',
  '    const sheet = (e && e.range) ? e.range.getSheet() : (ss.getSheetByName(OPS_CONFIG.SHEET_NAME) || ss.getSheets()[0]);',
  '    const targetRow = (e && e.range) ? e.range.getRow() : sheet.getLastRow();',
  '    if (targetRow < 2) return;',
  '',
  '    const existingId = String(sheet.getRange(targetRow, 2).getValue() || "").trim();',
  '    const taskId = existingId || getNextTaskId_();',
  '    const reporter = toTitleCase_(sheet.getRange(targetRow, 3).getValue());',
  '    const location = toTitleCase_(sheet.getRange(targetRow, 4).getValue());',
  '    const category = toTitleCase_(sheet.getRange(targetRow, 5).getValue());',
  '    const priority = String(sheet.getRange(targetRow, 6).getValue() || "Normal").trim();',
  '    const description = String(sheet.getRange(targetRow, 7).getValue() || "").trim();',
  '',
  '    sheet.getRange(targetRow, 2).setValue(taskId);',
  '    sheet.getRange(targetRow, 3).setValue(reporter);',
  '    sheet.getRange(targetRow, 4).setValue(location);',
  '    sheet.getRange(targetRow, 5).setValue(category);',
  '    sheet.getRange(targetRow, 7).setValue(description);',
  '    if (!sheet.getRange(targetRow, 8).getValue()) {',
  '      sheet.getRange(targetRow, 8).setValue("OPEN");',
  '    }',
  '',
  '    const isUrgent = priority.toLowerCase().includes("urgent") || priority.toLowerCase().includes("critical");',
  '    if (isUrgent) {',
  '      sheet.getRange(targetRow, 1, 1, 9).setBackground("#FEE2E2");',
  '    }',
  '    SpreadsheetApp.flush();',
  '',
  '    if (isUrgent) {',
  '      // Gmail daily quota safeguard: 100/day free @gmail.com; 1,500/day Google Workspace',
  '      if (MailApp.getRemainingDailyQuota() < 1) {',
  '        Logger.log("Daily MailApp quota exhausted; Urgent alert deferred for " + taskId);',
  '        return;',
  '      }',
  '      const subject = "[URGENT FIELD HAZARD] " + taskId + " — " + location;',
  '      const body = "Priority Alert (" + priority + ")\\n" +',
  '                   "Task ID: " + taskId + "\\n" +',
  '                   "Location: " + location + "\\n" +',
  '                   "Category: " + category + "\\n" +',
  '                   "Reported By: " + reporter + "\\n" +',
  '                   "Fault Summary: " + description + "\\n\\n" +',
  '                   "Dispatch an engineering officer immediately via Task_Database.";',
  '      MailApp.sendEmail(OPS_CONFIG.ENGINEER_DISPATCH_EMAIL, subject, body);',
  '    }',
  '  } finally {',
  '    lock.releaseLock();',
  '  }',
  '}'
];

const CH3_SIMPLE_ALERT_GS = [
  '/**',
  ' * Snippet 11.4: Quota-Guarded Installable Hazard Alert (sendSimpleEmailAlert)',
  ' * Note: Bind via Triggers -> On form submit (never simple onEdit).',
  ' */',
  'function sendSimpleEmailAlert(e) {',
  '  const lock = LockService.getScriptLock();',
  '  try {',
  '    lock.waitLock(25000);',
  '  } catch (err) {',
  '    Logger.log("Lock failed: " + err.toString());',
  '    return;',
  '  }',
  '  try {',
  '    const sheet = (e && e.range) ? e.range.getSheet() : SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();',
  '    const row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();',
  '    if (row < 2) return;',
  '    const priority = String(sheet.getRange(row, 6).getValue() || "").trim();',
  '    if (!/urgent|critical/i.test(priority)) return;',
  '    if (MailApp.getRemainingDailyQuota() < 1) {',
  '      Logger.log("MailApp daily quota exhausted (100/day free Gmail; 1,500/day Workspace).");',
  '      return;',
  '    }',
  '    const props = PropertiesService.getScriptProperties();',
  '    const seq = parseInt(props.getProperty("TSK_SEQ_2027") || "0", 10) + 1;',
  '    props.setProperty("TSK_SEQ_2027", String(seq));',
  '    const taskId = "TSK-2027-" + Utilities.formatString("%03d", seq);',
  '    sheet.getRange(row, 2).setValue(taskId);',
  '    SpreadsheetApp.flush();',
  '    MailApp.sendEmail("facilities-dispatch@institution.org", "URGENT: " + taskId, "Inspect row " + row + " immediately.");',
  '  } finally {',
  '    lock.releaseLock();',
  '  }',
  '}'
];

const CH4_AGATS_CONSOLE_GS = [
  '/**',
  ' * ============================================================================',
  ' * CHAPTER 4: AGATS GOVERNANCE ACTION CONSOLE (BACKEND ENGINE)',
  ' * File: AGATS_Console.gs (Paired with standalone Sidebar.html)',
  ' * Author: Christopher O. Edeyoe (2027 Edition)',
  ' * ============================================================================',
  ' */',
  'const TEMPLATE_DOC_ID = "YOUR_ACTION_TEMPLATE_DOC_ID_HERE";',
  'const GENERATED_FOLDER_ID = "YOUR_04_GENERATED_DOCUMENTS_ID_HERE";',
  '',
  '/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */',
  'function escapeReplacement_(val) {',
  '  return String(val == null ? "" : val).replace(/\\$/g, "$$$$");',
  '}',
  '',
  'function onOpen() {',
  '  SpreadsheetApp.getUi()',
  '    .createMenu("AGATS Governance")',
  '    .addItem("Open Action Console", "showSidebar")',
  '    .addSeparator()',
  '    .addItem("Process Selected Row Direct", "processCurrentRow")',
  '    .addToUi();',
  '}',
  '',
  '/** Loads standalone Sidebar.html via HtmlService (Full-Stack Apps Script Bridge). */',
  'function showSidebar() {',
  '  const htmlOutput = HtmlService.createHtmlOutputFromFile("Sidebar")',
  '    .setTitle("AGATS Control Console")',
  '    .setWidth(350);',
  '  SpreadsheetApp.getUi().showSidebar(htmlOutput);',
  '}',
  '',
  'function getNextSequence_(key, startAt) {',
  '  const props = PropertiesService.getScriptProperties();',
  '  const current = parseInt(props.getProperty(key) || String(startAt - 1), 10);',
  '  const next = current + 1;',
  '  props.setProperty(key, String(next));',
  '  return next;',
  '}',
  '',
  'function processCurrentRow() {',
  '  const lock = LockService.getScriptLock();',
  '  try {',
  '    lock.waitLock(25000);',
  '  } catch (e) {',
  '    return { success: false, message: "Another dispatch is currently running. Please retry shortly." };',
  '  }',
  '  try {',
  '    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Action_Tracker");',
  '    if (!sheet) return { success: false, message: "Sheet \'Action_Tracker\' not found." };',
  '    const activeRow = sheet.getActiveCell().getRow();',
  '    if (activeRow < 2) return { success: false, message: "Select a valid data row (Row 2 or higher)." };',
  '',
  '    const existingId = String(sheet.getRange(activeRow, 1).getValue() || "").trim();',
  '    const taskId = existingId || ("ACT-" + getNextSequence_("AGATS_TASK_SEQ_2027", 1001));',
  '    const committee = String(sheet.getRange(activeRow, 2).getValue() || "").trim();',
  '    const decision = String(sheet.getRange(activeRow, 3).getValue() || "").trim();',
  '    const officer = String(sheet.getRange(activeRow, 4).getValue() || "").trim();',
  '    const email = String(sheet.getRange(activeRow, 5).getValue() || "").trim();',
  '    const rawDeadline = sheet.getRange(activeRow, 6).getValue();',
  '    const deadline = rawDeadline instanceof Date',
  '      ? Utilities.formatDate(rawDeadline, Session.getScriptTimeZone(), "yyyy-MM-dd")',
  '      : String(rawDeadline || "").trim();',
  '    const status = String(sheet.getRange(activeRow, 7).getValue() || "Pending").trim();',
  '',
  '    if (!email || !committee || !decision) {',
  '      return { success: false, message: "Missing Committee Name, Decision, or Officer Email in selected row." };',
  '    }',
  '    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {',
  '      return { success: false, message: "Invalid Officer Email address format: " + email };',
  '    }',
  '    if (MailApp.getRemainingDailyQuota() < 1) {',
  '      return { success: false, message: "Daily email quota exhausted (100/day free Gmail; 1,500/day Workspace)." };',
  '    }',
  '',
  '    sheet.getRange(activeRow, 1).setValue(taskId);',
  '    const templateFile = DriveApp.getFileById(TEMPLATE_DOC_ID);',
  '    const outputFolder = GENERATED_FOLDER_ID',
  '      ? DriveApp.getFolderById(GENERATED_FOLDER_ID)',
  '      : DriveApp.getRootFolder();',
  '    const copiedFile = templateFile.makeCopy("Action Mandate - " + taskId + " - " + officer, outputFolder);',
  '    const doc = DocumentApp.openById(copiedFile.getId());',
  '    const body = doc.getBody();',
  '    const dispatchDate = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");',
  '',
  '    body.replaceText("<<Dispatch_Date>>", escapeReplacement_(dispatchDate));',
  '    body.replaceText("<<Task_ID>>", escapeReplacement_(taskId));',
  '    body.replaceText("<<Assigned_Officer>>", escapeReplacement_(officer));',
  '    body.replaceText("<<Officer_Email>>", escapeReplacement_(email));',
  '    body.replaceText("<<Committee_Name>>", escapeReplacement_(committee));',
  '    body.replaceText("<<Decision_Motion>>", escapeReplacement_(decision));',
  '    body.replaceText("<<Target_Deadline>>", escapeReplacement_(deadline));',
  '    body.replaceText("<<Action_Status>>", escapeReplacement_(status));',
  '    doc.saveAndClose();',
  '',
  '    const pdfBlob = copiedFile.getAs("application/pdf");',
  '    const pdfFile = outputFolder.createFile(pdfBlob).setName("Action Mandate - " + taskId + ".pdf");',
  '    copiedFile.setTrashed(true);',
  '',
  '    const pdfUrl = pdfFile.getUrl();',
  '    const timeStamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");',
  '    sheet.getRange(activeRow, 8).setValue(pdfUrl);',
  '    sheet.getRange(activeRow, 9).setValue(timeStamp);',
  '    SpreadsheetApp.flush();',
  '',
  '    const emailSubject = "OFFICIAL DIRECTIVE: Action Mandate [" + taskId + "] - " + committee;',
  '    const emailBody = "Dear " + officer + ",\\n\\n" +',
  '      "Please find attached your official Action Mandate Directive (PDF) adopted by " + committee + ".\\n\\n" +',
  '      "Summary Details:\\n- Task Reference: " + taskId + "\\n- Target Deadline: " + deadline + "\\n\\n" +',
  '      "Yours sincerely,\\nGovernance Secretariat";',
  '    GmailApp.sendEmail(email, emailSubject, emailBody, {',
  '      attachments: [pdfFile.getAs(MimeType.PDF)],',
  '      name: "Governance Secretariat Automation"',
  '    });',
  '    return { success: true, message: "Successfully dispatched " + taskId + " to " + email };',
  '  } catch (error) {',
  '    return { success: false, message: "Execution Error: " + error.toString() };',
  '  } finally {',
  '    lock.releaseLock();',
  '  }',
  '}'
];

const CH4_SIDEBAR_HTML = [
  '<!DOCTYPE html>',
  '<html>',
  '  <head>',
  '    <base target="_top">',
  '    <style>',
  '      :root { --primary: #0F2942; --hover: #1a3d5c; --bg: #f8f9fa; --text: #1c1917; --border: #dadce0; }',
  '      body { font-family: Arial, sans-serif; background-color: var(--bg); color: var(--text); margin: 0; padding: 16px; }',
  '      .brand-header { display: flex; align-items: center; padding-bottom: 12px; border-bottom: 2px solid var(--primary); margin-bottom: 16px; }',
  '      .brand-title { font-size: 14px; font-weight: 700; color: var(--primary); letter-spacing: 0.04em; }',
  '      .card { background: #ffffff; border: 1px solid var(--border); border-radius: 6px; padding: 14px; margin-bottom: 14px; }',
  '      label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 8px; color: #334155; }',
  '      button { width: 100%; padding: 11px; background-color: var(--primary); color: #ffffff; font-weight: 600; border: none; border-radius: 4px; cursor: pointer; }',
  '      button:hover { background-color: var(--hover); }',
  '      #status { font-size: 12px; padding: 10px; border-radius: 4px; display: none; margin-top: 10px; }',
  '      .success { background-color: #e6f4ea; color: #137333; border: 1px solid #ceedd5; }',
  '      .error { background-color: #fce8e6; color: #c5221f; border: 1px solid #f5c2c7; }',
  '    </style>',
  '  </head>',
  '  <body>',
  '    <div class="brand-header"><div class="brand-title">AGATS GOVERNANCE CONSOLE (2027)</div></div>',
  '    <div class="card">',
  '      <p style="font-size: 12.5px; margin-top: 0;">Select an action row in <strong>Action_Tracker</strong>, verify the officer email, and confirm before dispatching.</p>',
  '      <label><input type="checkbox" id="frictionGate"> Friction Gate: I have verified owner email and deadline accuracy.</label>',
  '      <button onclick="dispatchSelected()">Dispatch Selected Mandate (PDF)</button>',
  '    </div>',
  '    <div id="status"></div>',
  '    <script>',
  '      function dispatchSelected() {',
  '        const gate = document.getElementById("frictionGate");',
  '        const statusDiv = document.getElementById("status");',
  '        statusDiv.style.display = "block";',
  '        if (!gate.checked) {',
  '          statusDiv.className = "error";',
  '          statusDiv.textContent = "Friction Gate Check: Tick the verification box before dispatching.";',
  '          return;',
  '        }',
  '        statusDiv.className = "";',
  '        statusDiv.textContent = "Processing document merge and dispatch...";',
  '        google.script.run',
  '          .withSuccessHandler(function(res) {',
  '            statusDiv.className = res.success ? "success" : "error";',
  '            statusDiv.textContent = res.message;',
  '          })',
  '          .withFailureHandler(function(err) {',
  '            statusDiv.className = "error";',
  '            statusDiv.textContent = "Error: " + (err.message || err);',
  '          })',
  '          .processCurrentRow();',
  '      }',
  '    </script>',
  '  </body>',
  '</html>'
];

function findBlockByTitle(chArr, type, regex) {
  return chArr.find((b) => b.type === type && regex.test(b.title || ''));
}

// Apply Ch3 & Ch4 fixes dynamically
const ch3Prompt = findBlockByTitle(book.chapters['3'], 'code', /MASTER GEMINI PROMPT:\s*TASK ROUTING/i);
if (ch3Prompt) ch3Prompt.lines = CH3_PROMPT_FIX;

const ch3TaskGs = findBlockByTitle(book.chapters['3'], 'code', /processNewTaskSubmission\.gs/i);
if (ch3TaskGs) ch3TaskGs.lines = CH3_PROCESS_NEW_TASK_GS;

const ch3SimpleGs = findBlockByTitle(book.chapters['3'], 'code', /sendSimpleEmailAlert/i);
if (ch3SimpleGs) ch3SimpleGs.lines = CH3_SIMPLE_ALERT_GS;

const ch4ConsoleIdx = book.chapters['4'].findIndex((b) => b.type === 'code' && /AGATS_Console\.gs/i.test(b.title || ''));
if (ch4ConsoleIdx !== -1) {
  book.chapters['4'][ch4ConsoleIdx].lines = CH4_AGATS_CONSOLE_GS;
}

// Insert Sidebar.html block right after AGATS_Console.gs if not already present
const existingSidebar = findBlockByTitle(book.chapters['4'], 'code', /Sidebar\.html/i);
if (!existingSidebar && ch4ConsoleIdx !== -1) {
  book.chapters['4'].splice(ch4ConsoleIdx + 1, 0, {
    type: 'code',
    title: 'HTML FILE (Sidebar.html) — Standalone 350px Custom Governance Sidebar Interface (Save as Sidebar.html in Apps Script)',
    lines: CH4_SIDEBAR_HTML
  });
} else if (existingSidebar) {
  existingSidebar.lines = CH4_SIDEBAR_HTML;
}

// Upgrade Bridge callout in Ch4
const bridgeIdx = book.chapters['4'].findIndex((b) => b.type === 'callout' && /Bridge to/i.test((b.lines || [])[0] || ''));
if (bridgeIdx !== -1) {
  book.chapters['4'][bridgeIdx].lines = [
    'AIT STRATEGIC INSIGHT — Bridge to Full-Stack Apps Script (Sheets Backend <-> Sidebar.html)',
    'In Part I (Chapters 0–3), you mastered visual no-code automation using Google Forms, AppSheet, and AutoCrat plus short',
    'ID generators. Here in Chapter 4, you cross the bridge to full-stack Google Apps Script: HtmlService.createHtmlOutputFromFile("Sidebar")',
    'renders a standalone Sidebar.html interface inside Sheets, while google.script.run invokes backend JavaScript (processCurrentRow)',
    'with a mandatory human verification checkbox (Friction Gate). Copy BOTH AGATS_Console.gs and Sidebar.html from /kit/ch04!',
    'Note: Google enforces a 6-minute execution limit per script run and daily email quotas (100/day free @gmail.com; 1,500/day Workspace).'
  ];
}

// Fix concatenated CONFIG lines + USD defaults in Ch6, Ch7, Ch8, Ch9, Ch10
function splitConcatConfig(lines, replacerFn) {
  const joined = lines.join('\n');
  return replacerFn(joined).split('\n');
}

// Ch. 6 Leave_Approval_Engine.gs
const ch6LeaveGs = findBlockByTitle(book.chapters['6'], 'code', /Leave_Approval_Engine\.gs/i);
if (ch6LeaveGs) {
  ch6LeaveGs.lines = splitConcatConfig(ch6LeaveGs.lines, (txt) =>
    txt
      .replace(
        /Note: Confirm Project Settings timezone[^\n]*/g,
        () => ' * Note: Confirm Project Settings timezone matches your institution (e.g., America/New_York, Europe/London, or Africa/Lagos).'
      )
      .replace(
        /const CONFIG = \{[\s\S]*?\n\};/,
        () => `const CONFIG = {
  SHEET_NAME: "Leave_Requests",
  DOC_TEMPLATE_ID: "YOUR_GOOGLE_DOC_TEMPLATE_ID_HERE", // Replace with Template Doc ID
  ARCHIVE_FOLDER_ID: "YOUR_04_GENERATED_DOCUMENTS_ID", // Replace with Drive Folder ID
  INSTITUTION_NAME: "Federal Technical College",
  HR_EMAIL: "hr-registry@institution.edu",
  CURRENCY_SYMBOL: "$", // Default USD; adapt per Back Matter Table BM.4
  CURRENCY_CODE: "USD",
  LOCALE: "en-US",
  DAYS_ADVANCE_NOTICE: 30,
  STARTING_SEQUENCE: 1001
};`
      )
  );
}

// Ch. 7 Admissions_Offer_Engine.gs
const ch7AdmGs = findBlockByTitle(book.chapters['7'], 'code', /Admissions_Offer_Engine\.gs/i);
if (ch7AdmGs) {
  ch7AdmGs.lines = splitConcatConfig(ch7AdmGs.lines, (txt) => {
    let out = txt.replace(
      /const CONFIG = \{[\s\S]*?\n\};/,
      () => `const CONFIG = {
  SHEET_NAME: 'Form_Responses',
  ID_PREFIX: 'APP-2027-',
  STARTING_SEQUENCE: 1000,
  GPA_APPROVED: 3.00,
  GPA_CONDITIONAL: 2.50,
  MAX_EMAILS_PER_RUN: 20, // Prevents 6-minute timeouts during peak surges
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US',
  COLUMNS: {
    TIMESTAMP: 1,         // Col A
    APPLICANT_ID: 2,      // Col B
    FIRST_NAME: 3,        // Col C
    LAST_NAME: 4,         // Col D
    EMAIL: 5,             // Col E
    PROGRAMME: 8,         // Col H
    GPA: 10,              // Col J
    ADMISSION_STATUS: 13, // Col M
    DECISION_DATE: 14,    // Col N
    PDF_LINK: 16,         // Col P
    EMAIL_STATUS: 17      // Col Q
  },
  SENDER_NAME: 'St. Jude Admissions Office',
  REPLY_TO: 'admissions@stjude.edu.sju'
};`
    );
    if (!/MailApp\.getRemainingDailyQuota\(\) < 1/.test(out)) {
      out = out.replace(
        /for \(let i = 1; i < values\.length; i\+\+\) \{/,
        () =>
          `for (let i = 1; i < values.length; i++) {\n      if (MailApp.getRemainingDailyQuota() < 1) {\n        Logger.log('Daily MailApp quota exhausted mid-batch; remaining offers deferred.');\n        break;\n      }`
      );
    }
    return out;
  });
}

// Ch. 8 Service_Desk_SLA_Engine.gs
const ch8SlaGs = findBlockByTitle(book.chapters['8'], 'code', /Service_Desk_SLA_Engine\.gs/i);
if (ch8SlaGs) {
  ch8SlaGs.lines = splitConcatConfig(ch8SlaGs.lines, (txt) =>
    txt
      .replace(/CURRENCY_SYMBOL:\s*"[^"]*"/, () => 'CURRENCY_SYMBOL: "$"')
      .replace(/CURRENCY_CODE:\s*"[^"]*"/, () => 'CURRENCY_CODE: "USD"')
      .replace(/LOCALE:\s*"[^"]*"/, () => 'LOCALE: "en-US"')
  );
}

// Ch. 9 Procurement_Fiscal_Engine.gs
const ch9ProcGs = findBlockByTitle(book.chapters['9'], 'code', /Procurement_Fiscal_Engine\.gs/i);
if (ch9ProcGs) {
  ch9ProcGs.lines = splitConcatConfig(ch9ProcGs.lines, (txt) =>
    txt.replace(
      /const CONFIG = \{[\s\S]*?\n\};/,
      () => `const CONFIG = {
  SHEET_REQ: "Requisitions",
  SHEET_BUDGET: "Budget_Ledger",
  SHEET_VENDOR: "Vendor_Master",
  PO_TEMPLATE_DOC_ID: "YOUR_PO_TEMPLATE_DOC_ID",
  ARCHIVE_FOLDER_ID: "YOUR_ARCHIVE_FOLDER_ID",
  CURRENCY_SYMBOL: "$",      // Default USD ($); adapt per Back Matter Table BM.4 (£, €, ₦, R)
  CURRENCY_CODE: "USD",
  LOCALE: "en-US",
  TIER1_THRESHOLD: 5000.00,  // Tier 0 Auto-Approval Ceiling ($5,000 USD)
  TIER2_THRESHOLD: 25000.00, // Tier 1 Department Head Ceiling ($25,000 USD)
  TIER1_APPROVER: "dept-head@institution.org",
  TIER2_APPROVER: "finance-director@institution.org"
};`
    )
  );
}

// Ch. 10 Clinical_Grant_Inclusion_Engine.gs & Template 2 snippet
const ch10GrantGs = findBlockByTitle(book.chapters['10'], 'code', /Clinical_Grant_Inclusion_Engine\.gs/i);
if (ch10GrantGs) {
  ch10GrantGs.lines = splitConcatConfig(ch10GrantGs.lines, (txt) =>
    txt
      .replace(
        /Note: Ensure Apps Script Project Settings timezone[^\n]*/g,
        () => ' * Note: Ensure Apps Script Project Settings timezone matches your institution (e.g., America/New_York, Europe/London, or Africa/Lagos).'
      )
      .replace(
        /const CONFIG = \{[\s\S]*?\n\};/,
        () => `const CONFIG = {
  GRANT_SHEET: "Grant_Research_Log",
  INCLUSION_SHEET: "Clinical_Inclusion_Tracker",
  CURRENCY_SYMBOL: "$",      // Default USD ($); adapt per Back Matter Table BM.4
  CURRENCY_CODE: "USD",
  LOCALE: "en-US",
  RISK_THRESHOLD_1: 100000,  // >$100,000 USD adds +30 risk points
  RISK_THRESHOLD_2: 500000   // >$500,000 USD adds +20 risk points
};`
      )
      .replace(/&&existingNotes/g, () => '&& existingNotes')
  );
}

const ch10MiniGs = findBlockByTitle(book.chapters['10'], 'code', /DOCUMENT TEMPLATE 2.*Apps Script/i);
if (ch10MiniGs) {
  ch10MiniGs.lines = [
    'function generateGrantRecord(sheet, row) {',
    '  const lock = LockService.getScriptLock();',
    '  try {',
    '    lock.waitLock(25000);',
    '  } catch (err) {',
    '    Logger.log("Lock unavailable: " + err.toString());',
    '    return;',
    '  }',
    '  try {',
    '    const props = PropertiesService.getScriptProperties();',
    '    const next = parseInt(props.getProperty("GRT_SEQ_2027") || "0", 10) + 1;',
    '    props.setProperty("GRT_SEQ_2027", String(next));',
    '    const grantID = "GRT-2027-" + Utilities.formatString("%04d", next);',
    '    const amount = parseFloat(sheet.getRange(row, 7).getValue()) || 0;',
    '    const humanSubjects = String(sheet.getRange(row, 8).getValue() || "").trim().toLowerCase();',
    '    let risk = 10;',
    '    if (amount > CONFIG.RISK_THRESHOLD_1) risk += 30;',
    '    if (amount > CONFIG.RISK_THRESHOLD_2) risk += 20;',
    '    if (humanSubjects === "yes") risk += 40;',
    '    let tier = "Tier 1: Administrative Exempt Approval";',
    '    if (risk >= 70) tier = "Tier 3: Full IRB Committee Review";',
    '    else if (risk >= 40) tier = "Tier 2: Expedited Departmental Review";',
    '    sheet.getRange(row, 2).setValue(grantID);',
    '    sheet.getRange(row, 10).setValue(risk);',
    '    sheet.getRange(row, 11).setValue(tier);',
    '    sheet.getRange(row, 14).setValue(CONFIG.CURRENCY_SYMBOL);',
    '    SpreadsheetApp.flush();',
    '  } finally {',
    '    lock.releaseLock();',
    '  }',
    '}'
  ];
}

// ============================================================================
// 4. GLOBAL USD-PRIMARY NORMALISATION FOR FRONT MATTER, CH. 0, CH. 9 & CH. 10
// ============================================================================
for (const b of book.frontMatter) {
  if (b.type === 'paragraph' && b.text && b.text.includes('Nigerian Naira (₦) and the Nigeria Data')) {
    b.text = b.text.replace(
      /While worked budgets and statutory anchors in this handbook use Nigerian Naira \(₦\) and the Nigeria Data Protection Act 2023[^.]*\./,
      'Worked budgets and system templates default to US Dollars (USD $) with parameterised CONFIG calibration across UK GDPR (GBP £), EU GDPR (EUR €), NDPA 2023 (NGN ₦), and POPIA (ZAR R) documented in Back Matter Table BM.4.'
    );
  }
}

for (const b of book.chapters['0']) {
  if (b.type === 'paragraph' && b.text && b.text.includes('Nigerian Naira (₦) serves as the primary operational currency')) {
    b.text = b.text.replace(
      'Nigerian Naira (₦) serves as the primary operational currency throughout institutional budget ledgers in Chapters 9 and 10, while multi-currency calibration in the Back Matter enables two-minute localisation to US Dollars ($), British Pounds (£), Euros (€), and South African Rand (R).',
      'US Dollars (USD $) serves as the default primary operational currency across all worked examples and script CONFIG objects (Chapters 6–10), while two-minute parameterised calibration in Back Matter Table BM.4 adapts thresholds to British Pounds (£), Euros (€), Nigerian Naira (₦), South African Rand (R), and institutional peers.'
    );
  }
  if (b.type === 'bullet' && b.text && b.text.includes('Estimated Unit Cost in Naira')) {
    b.text = b.text.replace('Estimated Unit Cost in Naira (₦)', 'Estimated Unit Cost (USD $ Default / CONFIG.CURRENCY_SYMBOL)');
  }
}

for (const b of book.chapters['9']) {
  if (b.type === 'heading' && /Table 9\.\d+: Budget_Ledger/i.test(b.text || '')) {
    b.text = 'Table 9.5: Budget_Ledger Initial Departmental Allocations (Default: USD $ / Adaptable per Table BM.4)';
  }
  if (b.type === 'table' && b.rows?.[0]?.[0] === 'Department (Col A)') {
    b.rows = [
      ['Department (Col A)', 'Annual_Allocation ($)', 'Committed_Spend ($)', 'Actual_Disbursed ($)', 'Remaining_Balance (Formula)'],
      ['Human Resources', '50,000.00', '4,200.00', '1,800.00', '=B2-C2-D2'],
      ['Facilities & Engineering', '120,000.00', '18,500.00', '12,000.00', '=B3-C3-D3'],
      ['Information Technology', '95,000.00', '14,000.00', '9,500.00', '=B4-C4-D4'],
      ['Academic Registry', '65,000.00', '7,500.00', '3,200.00', '=B5-C5-D5']
    ];
  }
  if (b.type === 'table' && b.rows?.[0]?.[1] === 'Automated Action & Governance Scope') {
    b.rows = b.rows.map((r) => r.map((c) => c.replace('unit price (₦)', 'unit price (CONFIG.CURRENCY_SYMBOL)')));
  }
  if (b.type === 'table' && b.rows?.[0]?.[1] === 'Requisitions Header') {
    b.rows = b.rows.map((r) => r.map((c) => c.replace('(default ₦)', '(default $)')));
  }
  if (b.type === 'bullet' && b.text && b.text.includes('auto-approval ≤')) {
    b.text =
      'Configure dynamic USD-default routing: auto-approval ≤ $5,000 (Tier 1), Department Head $5,001–$25,000 (Tier 2), and Finance Director / Tender Board > $25,000 (adaptable globally via CONFIG and Table BM.4).';
  }
}

for (const b of book.chapters['10']) {
  if (b.type === 'paragraph' && b.text && b.text.includes('weighted Naira amounts')) {
    b.text = b.text.replace('weighted Naira amounts', 'weighted USD grant amounts');
  }
  if (b.type === 'bullet' && b.text && b.text.includes('requested Naira amounts')) {
    b.text = b.text.replace(
      /requested Naira amounts \([^)]+\)/,
      'requested grant amounts (> $100,000 USD [+30 pts] and > $500,000 USD [+20 pts])'
    );
  }
}

// Inject Regional Compliance & Currency Callout Boxes into Chapters 2, 6, 7, 9, 10
const REGIONAL_BOXES = {
  '2': [
    'REGIONAL COMPLIANCE & RETENTION CALIBRATION — ISO 15489 Across Jurisdictions (Table BM.4)',
    '• Nigeria (NDPA 2023): Enforce 7-year financial/HR retention in /04_Generated_Documents/ and log lawful basis on intake.',
    '• UK & EU (UK GDPR / EU GDPR): Pin Google Workspace Data Regions to UK/EU and enforce automated scheduled disposition purges.',
    '• South Africa (POPIA Act 4 of 2013): Designate the Information Officer inside Shared Drive ACLs with Section 18 intake disclosure.'
  ],
  '6': [
    'REGIONAL COMPLIANCE & FRICTION CALIBRATION — Workforce Privacy & Bot Immunity (Table BM.4)',
    '• Automation Complacency & Friction Gates (Parasuraman & Manzey, 2010): High-volume managers frequently rubber-stamp leave queues.',
    '  Our two-step doGet -> doPost portal enforces a mandatory human justification checkbox and displays active unit coverage before commit.',
    '• UK GDPR / NDPA 2023 / POPIA: Keep medical leave certificates exclusively inside restricted HR subfolders; never forward over open email.'
  ],
  '7': [
    'REGIONAL COMPLIANCE & QUOTA GUARD — Global Student Privacy & MailApp Limits (Table BM.4)',
    '• US FERPA & EU/UK GDPR: Strip secondary school proxies, National Entrance Exam IDs, and DOBs into [APP-2027-XXXX] prior to Gemini prompts.',
    '• Beginner Mail Quota Alert: Free @gmail.com accounts cap at 100 emails/day; institutional Google Workspace caps at 1,500/day. Keep MAX_EMAILS_PER_RUN = 20.'
  ],
  '9': [
    'REGIONAL COMPLIANCE & CURRENCY CALIBRATION — Default USD ($) with Multi-Currency CONFIG',
    '• International Baseline (USD $): Tier 0 Auto-Approve ≤ $5,000; Tier 1 Dept Head ≤ $25,000; Tier 2 Finance Director / Board > $25,000 (SOX Section 404).',
    '• Instant Regional Switching (Table BM.4): Swap 3 CONFIG lines for UK (£2,500 / £15,000), EU (€3,000 / €20,000), Nigeria (₦1M / ₦5M), or South Africa (R50k / R250k).'
  ],
  '10': [
    'REGIONAL COMPLIANCE & CLINICAL PRIVACY — HIPAA, NDPA 2023 & ISO 27799',
    '• United States (HIPAA): Execute a Google Workspace Business Associate Agreement (BAA) before logging clinical accommodation notes.',
    '• Nigeria (NDPA 2023) & UK/EU GDPR: Treat patient disability & medical disclosures as Special Category Data—transmit only ACC-2027-XXXX IDs in email.'
  ]
};

// ============================================================================
// 5. MERGE SECTION 4 (INDUSTRY PERSPECTIVE) + SECTION 5 (WORKPLACE REALITY),
//    RENUMBER SECTIONS 6..17 -> 5..16, EXTRACT GLOSSARIES & ADD POST-MORTEMS
// ============================================================================
const AI_POST_MORTEMS = {
  '0': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 0: Registry Intake)',
    '• Failure Mode Observed: An administrative clerk pasted a vague 2-line citizen email into Gemini without negative constraints; the model fabricated a bogus statutory deadline and non-existent tracking reference (REF-2027-999).',
    '• Root Cause & Guardrail Fix: Zero grounding context and missing Gate-3 negative rules. Enforce the R-T-C-O prompt rule: "Quote ONLY dates and Reference IDs explicitly supplied in the redacted input; output [INSUFFICIENT_DATA] otherwise."'
  ],
  '1': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 1: HR Onboarding)',
    '• Failure Mode Observed: An unredacted onboarding draft fed to an external LLM leaked a lecturer’s Bank Account Identifier and substituted incorrect probation terms copied from another jurisdiction.',
    '• Root Cause & Guardrail Fix: Bypassed Gate-2 PII redaction and Clause grounding. Always mask salaries/bank details into [BANK_ACCOUNT_TOKEN] and supply exact institutional contract clauses inside Context.'
  ],
  '2': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 2: Records Archive)',
    '• Failure Mode Observed: Gemini was asked to assign ISO 15489 retention horizons without a statutory schedule and hallucinated a "2-year destruction rule" for 7-year tax contracts.',
    '• Root Cause & Guardrail Fix: Never delegate legal retention math to probabilistic text prediction. Compute Disposition_Date deterministically inside Archive_ID_Generator.gs (+3/+7/+10 yrs) and restrict AI strictly to metadata tagging.'
  ],
  '3': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 3: Field Operations)',
    '• Failure Mode Observed: Summarising 40 technician notes without JSON schema constraints caused an LLM to merge two different substation fault codes into one phantom breaker alert.',
    '• Root Cause & Guardrail Fix: Require strict JSON key binding keyed to TSK-2027-XXX IDs and pair every AI summary with the raw AppSheet photo URL for human engineering verification before dispatch.'
  ],
  '4': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 4: Governance AGATS)',
    '• Failure Mode Observed: Generating Senate minutes from sparse bullet notes induced "fluency bias" (Parasuraman & Manzey, 2010): the AI invented an unpassed budget motion that two hurried editors missed during skim-reading.',
    '• Root Cause & Guardrail Fix: Enforce verbatim transcript anchoring plus the mandatory Friction Gate checkbox inside Sidebar.html verifying every ACT-1001 resolution against raw meeting recordings before PDF dispatch.'
  ],
  '5': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 5: Correspondence)',
    '• Failure Mode Observed: A C-P-R-O brief drafted without explicit classification tagging accidentally echoed confidential disciplinary findings inside a department-wide circular summary.',
    '• Root Cause & Guardrail Fix: Run 4-Gate Gate-1 Classification BEFORE prompting and isolate Folder 04 PDFs programmatically inside resolveDestinationFolder() in Digital_Correspondence_Engine.gs.'
  ],
  '6': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 6: HR Leave)',
    '• Failure Mode Observed: Summarising medical leave notes without [CLINICAL_NOTE_REDACTED] masking exposed sensitive employee health diagnoses and misstated annual leave balance carry-over rules.',
    '• Root Cause & Guardrail Fix: Compute leave entitlement days deterministically inside Sheets/Apps Script, strip medical terms prior to AI drafting, and enforce human doPost confirmation.'
  ],
  '7': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 7: Admissions)',
    '• Failure Mode Observed: Uncalibrated essay screening prompts penalised applicants from rural secondary schools due to subtle geographic proxies inside unredacted personal statements.',
    '• Root Cause & Guardrail Fix: Strip institution names, postcodes, and demographic markers into [SCHOOL_REDACTED] and [APP-2027-XXXX], use structured JSON rubrics, and audit cohort score distributions quarterly.'
  ],
  '8': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 8: Service Desk SLA)',
    '• Failure Mode Observed: An empathetic de-escalation draft invented an unauthorised "$500 service fee waiver" to pacify an agitated complainant.',
    '• Root Cause & Guardrail Fix: Add an explicit Negative Constraint in C-P-R-O Prompt 3: "NEVER offer refunds, fee waivers, or legal admissions; restrict remedies strictly to approved SLA timelines."'
  ],
  '9': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 9: Procurement)',
    '• Failure Mode Observed: Comparing vendor PDF quotes via naive text summary missed a hidden indemnities clause and fabricated a "10% early-payment discount" absent from Vendor B’s bid.',
    '• Root Cause & Guardrail Fix: Anonymise vendor names ([VENDOR_A]), demand verbatim quote citations per R.O.C.E. line item, and enforce atomic LockService budget ledger checks in code.'
  ],
  '10': [
    'GOVERNANCE & COMPLIANCE — AI Failure Mode & Hallucination Post-Mortem (Chapter 10: Clinical & IRB)',
    '• Failure Mode Observed: Translating a clinical study consent sheet into lay language altered a statistical complication rate from "1.5%" to "15%", failing IRB accuracy inspection.',
    '• Root Cause & Guardrail Fix: Keep clinical statistics frozen verbatim, enforce [PHI_TOKEN] masking under ISO 27799 / HIPAA, and require sign-off by a qualified clinical research nurse before release.'
  ]
};

const masterGlossaryMap = new Map();
// Seed from existing Table BM.8 if already consolidated so script remains 100% idempotent
const bm8Idx = book.backMatter.findIndex((b) => b.type === 'heading' && /Table BM\.8:/i.test(b.text || ''));
if (bm8Idx !== -1 && book.backMatter[bm8Idx + 1]?.type === 'table') {
  for (const r of (book.backMatter[bm8Idx + 1].rows || []).slice(1)) {
    const term = String(r[0] || '').trim();
    const def = String(r[1] || '').trim();
    const chapter = String(r[2] || '').trim();
    if (term && def) {
      masterGlossaryMap.set(term.toLowerCase(), { term, def, chapter });
    }
  }
}

for (const chKey of Object.keys(book.chapters).sort((a, b) => Number(a) - Number(b))) {
  const ch = book.chapters[chKey];

  // 1. Extract and remove per-chapter Glossary of Key Terms
  const gIdx = ch.findIndex((b) => b.type === 'heading' && /^Glossary of Key Terms$/i.test((b.text || '').trim()));
  if (gIdx !== -1) {
    for (let j = gIdx + 1; j < ch.length; j++) {
      if (ch[j].type === 'table' && Array.isArray(ch[j].rows)) {
        for (const r of ch[j].rows.slice(1)) {
          const term = String(r[0] || '').trim();
          const def = String(r[1] || '').trim();
          if (term && def && !masterGlossaryMap.has(term.toLowerCase())) {
            masterGlossaryMap.set(term.toLowerCase(), {
              term,
              def,
              chapter: `Ch. ${chKey}`
            });
          }
        }
      }
    }
    ch.splice(gIdx);
  }

  // 2. Merge Section 4 (Industry Perspective) + Section 5 (Workplace Reality) into Section 4
  const h4Idx = ch.findIndex((b) => b.type === 'heading' && /^4\.\s+Industry Perspective/i.test((b.text || '').trim()));
  const h5Idx = ch.findIndex((b) => b.type === 'heading' && /^5\.\s+Workplace Reality/i.test((b.text || '').trim()));
  if (h4Idx !== -1 && h5Idx !== -1) {
    ch[h4Idx].text = '4. Industry Perspective & Workplace Reality';
    // Convert old Section 5 heading to a subsection heading (level 3) so its narrative/tables remain cohesive inside Section 4!
    ch[h5Idx].level = 3;
    ch[h5Idx].text = ch[h5Idx].text.replace(/^5\.\s+/, '4.1 ');
  }

  // 3. Deterministically re-index all level-2 sections (1..16) and child level-3 subsections (M.S)
  let currentMajor = 0;
  for (const b of ch) {
    if (b.type === 'heading' && b.level === 2) {
      const m = /^(\d+)\.\s+(.+)$/.exec(b.text || '');
      if (m) {
        currentMajor += 1;
        b.text = `${currentMajor}. ${m[2]}`;
      }
    } else if (b.type === 'heading' && b.level === 3) {
      const mSub = /^(\d+)\.(\d+)\s+(.+)$/.exec(b.text || '');
      if (mSub && currentMajor > 0) {
        b.text = `${currentMajor}.${mSub[2]} ${mSub[3]}`;
      }
    }
  }

  // 4. Add Chapter-specific Regional Compliance Box inside Section 7 (AIT Implementation Lab)
  if (REGIONAL_BOXES[chKey]) {
    const hasReg = ch.some((b) => b.type === 'callout' && /REGIONAL COMPLIANCE/i.test((b.lines || [])[0] || ''));
    if (!hasReg) {
      const sec7Idx = ch.findIndex((b) => b.type === 'heading' && /^7\.\s+AIT Implementation Lab/i.test(b.text || ''));
      const insertAt = sec7Idx !== -1 ? sec7Idx + 2 : ch.length - 1;
      ch.splice(insertAt, 0, {
        type: 'callout',
        lines: REGIONAL_BOXES[chKey]
      });
    }
  }

  // 5. Add AI Failure Mode & Hallucination Post-Mortem inside Section 8 (AI Implementation Lab)
  const hasPostMortem = ch.some((b) => b.type === 'callout' && /Post-Mortem/i.test((b.lines || [])[0] || ''));
  if (!hasPostMortem && AI_POST_MORTEMS[chKey]) {
    const sec9Idx = ch.findIndex((b) => b.type === 'heading' && /^9\.\s+Digital Toolkit/i.test(b.text || ''));
    const insertAt = sec9Idx !== -1 ? sec9Idx : ch.length - 1;
    ch.splice(insertAt, 0, {
      type: 'callout',
      lines: AI_POST_MORTEMS[chKey]
    });
  }

  // 6. Verify & renumber all Table X.Y headings sequentially (1..N) inside chapter
  let tableSeq = 0;
  const renameMap = new Map();
  for (const b of ch) {
    if (b.type === 'heading') {
      const tm = /^Table\s+(\d+\.\d+):\s*(.+)$/.exec((b.text || '').trim());
      if (tm) {
        tableSeq += 1;
        const oldId = tm[1];
        const newId = `${chKey}.${tableSeq}`;
        if (oldId !== newId) {
          renameMap.set(oldId, newId);
        }
        b.text = `Table ${newId}: ${tm[2]}`;
      }
    }
  }
  if (renameMap.size > 0) {
    for (const b of ch) {
      for (const [oldId, newId] of renameMap.entries()) {
        const reTbl = new RegExp(`Table\\s+${oldId.replace('.', '\\.')}\\b`, 'g');
        if (typeof b.text === 'string' && !/^Table\s+\d+\.\d+:/.test(b.text)) {
          b.text = b.text.replace(reTbl, `Table ${newId}`);
        }
      }
    }
  }
}

// Re-verify Ch. 1 & Ch. 3 execution limits / account custody phrasing
if (book.chapters['1']) {
  for (const b of book.chapters['1']) {
    if (b.type === 'paragraph' && /Vendor Lock-In|Shadow IT/i.test(b.text || '')) {
      if (!/6-minute/i.test(b.text)) {
        b.text +=
          ' Operational custody must always reside inside an institutional Shared Drive or role-based service account (/u/0/) while respecting Google Apps Script 6-minute execution quotas.';
      }
    }
  }
}
if (book.chapters['3']) {
  for (const b of book.chapters['3']) {
    if (b.type === 'paragraph' && /Shadow IT|Runtime Quotas/i.test(b.text || '')) {
      if (!/6-minute/i.test(b.text)) {
        b.text +=
          ' Always enforce time-batched processing (< 6 minutes per execution) and clear script custody transfer protocols when staff rotate roles.';
      }
    }
  }
}

// ============================================================================
// 6. RECONCILE BACK MATTER (TABLES BM.1, BM.2, BM.4 & UNIFIED MASTER GLOSSARY)
// ============================================================================
for (const b of book.backMatter) {
  if (b.type === 'table' && b.rows?.[0]?.[0] === 'Chapter & Root Folder') {
    b.rows = b.rows.map((r) => {
      if (r[0].startsWith('Chapter 4')) {
        r[1] = 'AGATS_Console.gs + Sidebar.html onOpen(), showSidebar(), processCurrentRow()';
      }
      if (r[0].startsWith('Chapter 9')) {
        r[3] =
          'On form submit + Web App (doGet→doPost) + Daily 09:00 timer → guards budget ledger, routes ≤ $5,000 / ≤ $25,000 / > $25,000 USD tiers (adaptable per Table BM.4), issues PO PDF.';
      }
      if (r[0].startsWith('Chapter 7')) {
        r[3] =
          'On form submit + 5-minute batch trigger → evaluates GPA thresholds (≥ 3.00 Approved / ≥ 2.50 Conditional), merges Offer PDF, dispatches quota-safe emails (≤20/run).';
      }
      return r;
    });
  }
  if (b.type === 'table' && b.rows?.[0]?.[0] === 'Jurisdiction') {
    b.rows = b.rows.map((r) => {
      if (r[0].startsWith('United States')) {
        r[0] = 'United States (Default International Baseline)';
      }
      if (r[0].startsWith('Nigeria')) {
        r[0] = 'Nigeria (West Africa Regional Calibration)';
        r[2] = '≤ ₦1,000,000 / ≤ ₦5,000,000 / > ₦5,000,000 (≈ $645 / $3,226 USD)';
      }
      return r;
    });
  }
}

// Append Unified Master Glossary (Section 7 in Back Matter)
const existingMasterGlossIdx = book.backMatter.findIndex(
  (b) => b.type === 'heading' && /Unified Master Glossary/i.test(b.text || '')
);
if (existingMasterGlossIdx !== -1) {
  book.backMatter.splice(existingMasterGlossIdx);
}
const sortedGlossary = Array.from(masterGlossaryMap.values()).sort((a, b) =>
  a.term.localeCompare(b.term, 'en-GB', { sensitivity: 'base' })
);
book.backMatter.push(
  {
    type: 'heading',
    level: 2,
    text: '7. Unified Master Glossary (Chapters 0–10 Consolidated Reference)'
  },
  {
    type: 'paragraph',
    text: 'All technical, governance, ISO, and AI terminology from Chapters 0 through 10 is consolidated alphabetically below for single-lookup reference across the handbook.',
    bold: false,
    italic: false
  },
  {
    type: 'heading',
    level: 3,
    text: 'Table BM.8: Unified Master Glossary of Administrative Information Technology Terms'
  },
  {
    type: 'table',
    rows: [
      ['Term', 'Practical & Regulatory Definition', 'Primary Chapter'],
      ...sortedGlossary.map((g) => [g.term, g.def, g.chapter])
    ]
  }
);

// ============================================================================
// 7. VALIDATE ALL .GS BLOCKS VIA VM.SCRIPT & WRITE UPDATED JSON
// ============================================================================
let syntaxErrors = 0;
for (const k of Object.keys(book.chapters).sort((a, b) => Number(a) - Number(b))) {
  book.chapters[k].forEach((b, idx) => {
    if (b.type === 'code' && (/\.gs\b/i.test(b.title || '') || /^DOCUMENT TEMPLATE.*Apps Script/i.test(b.title || ''))) {
      const code = b.lines.join('\n');
      try {
        new vm.Script(code);
      } catch (err) {
        syntaxErrors += 1;
        console.error(`SYNTAX ERROR Ch${k}[${idx}] ${b.title}: ${err.message}`);
      }
    }
  });
}

if (syntaxErrors > 0) {
  throw new Error(`Aborted write: ${syntaxErrors} Apps Script syntax errors found.`);
}

fs.writeFileSync(BOOK_PATH, JSON.stringify(book, null, 2) + '\n', 'utf8');
console.log(`Updated ${BOOK_PATH} cleanly! Master Glossary entries: ${sortedGlossary.length}. Syntax errors: 0.`);
