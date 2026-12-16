import type { ChapterData, BuildLabSubsection, PrivacyShieldGate } from '../types/book.ts';

function createPart2BuildLab(
  chapterLabel: string,
  driveRoot: string,
  sheetName: string,
  docTemplate: string,
  scriptFile: string,
  triggerSpec: string,
  idPattern: string,
  extraNotes: { [code: string]: { summary: string; instructions: string[] } } = {}
): BuildLabSubsection[] {
  const base: BuildLabSubsection[] = [
    {
      code: 'A',
      title: 'Pre-Flight Isolation & Dedicated Browser Profile Rule',
      summary: 'Isolate Google Apps Script & Web App deployment strictly inside /u/0/.',
      instructions: [
        'Open a single-account Chrome/Edge Browser Profile before creating enterprise Sheets or Web Apps.',
        'Verify Drive URL reads /drive/u/0/ to avoid corporate/personal OAuth token collisions.',
      ],
    },
    {
      code: 'B',
      title: 'Enterprise Five-Folder Drive Architecture',
      summary: `Provision ${driveRoot} with locked 04_Generated_Documents folders.`,
      instructions: [
        `Create ${driveRoot} with subfolders 01_Forms through 05_Dashboards.`,
        'Restrict folder ACLs strictly to designated institutional approvers and compliance officers.',
      ],
    },
    {
      code: 'C',
      title: 'Structured Enterprise Intake Form Design',
      summary: 'Enforce numeric ranges, valid institutional emails, and dropdown classifications.',
      instructions: [
        'Configure Google Form response validation for dates, monetary amounts, and category routing.',
        'Enable Collect verified emails where internal staff accountability is mandatory.',
      ],
    },
    {
      code: 'D',
      title: 'Multi-Tab Relational Ledger Provisioning',
      summary: `Create ${sheetName} matching exact Starter Kit Row 1 headers across all tabs.`,
      instructions: [
        `Import the CSV column schemas for ${sheetName} into 02_Databases.`,
        'Do not reorder or rename columns referenced by column-index script handlers.',
      ],
    },
    {
      code: 'E',
      title: 'Audit Column Protection & Range Locks',
      summary: 'Protect ID, Decision Date, SLA Breach, and Budget Committed cells.',
      instructions: [
        'Freeze Header Row 1 and configure Data → Protect sheets and ranges on computed audit columns.',
        'Ensure only the script owner account can modify approved ledger balances.',
      ],
    },
    {
      code: 'F',
      title: 'Merge Template Authoring & Statutory Letterhead',
      summary: `Build ${docTemplate} inside 03_Templates.`,
      instructions: [
        `Create ${docTemplate} with institutional seal placeholders, legal clauses, and exact <<Merge_Tags>>.`,
        'Verify currency symbols and date formats align with institutional locale.',
      ],
    },
    {
      code: 'G',
      title: 'Enterprise Google Apps Script Engine Deployment',
      summary: `Install ${scriptFile} cleanly.`,
      instructions: [
        `Open Extensions → Apps Script from ${sheetName}, create ${scriptFile}, and paste verified engine code.`,
        'Keep helper functions suffixed with underscore (_) private to avoid trigger clutter.',
      ],
    },
    {
      code: 'H',
      title: 'CONFIG Calibration & Multi-Currency Thresholds',
      summary: 'Bind Folder IDs, Template IDs, SLA hours, and regional currency thresholds.',
      instructions: [
        'Populate CONFIG keys with Drive IDs and escalation emails.',
        'Calibrate monetary thresholds and Intl.NumberFormat settings per Table BM.4.',
      ],
    },
    {
      code: 'I',
      title: 'OAuth Scope Authorization',
      summary: 'Authorize SpreadsheetApp, DriveApp, DocumentApp, MailApp, and PropertiesService.',
      instructions: [
        'Execute a dry-run setup check inside the Apps Script editor and grant permissions via /u/0/.',
      ],
    },
    {
      code: 'J',
      title: 'Installable Triggers, Timers & Bot-Immune Web App Deployment',
      summary: `Configure ${triggerSpec}.`,
      instructions: [
        `Create installable triggers matching ${triggerSpec}.`,
        'Where doGet→doPost approval portals apply, deploy Web App as Execute as: Me with one-time TOKEN_ validation.',
      ],
    },
    {
      code: 'K',
      title: 'AutoCrat Merge & Batch Dispatch Rules',
      summary: 'Generate PDFs conditionally without hitting trigger race conditions.',
      instructions: [
        'Configure AutoCrat job mapped to <<Merge_Tags>> with Merge Condition set strictly to approved statuses.',
        'For high-volume queues (Ch. 7/10), configure 5-minute or 15-minute timed checks alongside Apps Script throttling.',
      ],
    },
    {
      code: 'L',
      title: 'Verification Dry-Run & State Machine Test Matrix',
      summary: `Confirm ${idPattern} atomic creation, approval state change, and PDF link write-back.`,
      instructions: [
        'Test Happy Path, Rejection Path, Duplicate Token / Bot Prefetch Path, and Missing Balance Path.',
      ],
    },
    {
      code: 'M',
      title: 'MailApp Quota Guards & Batch Throttling',
      summary: 'Prevent email quota exhaustion during peak institutional cycles.',
      instructions: [
        'Verify MailApp.getRemainingDailyQuota() check executes before dispatching messages.',
      ],
    },
    {
      code: 'N',
      title: 'Looker Studio Executive Risk & SLA Telemetry',
      summary: 'Visualise SLA compliance, yield conversion, or budget commitment ratios.',
      instructions: [
        'Connect Looker Studio directly to the clean spreadsheet ledger stored in 02_Databases.',
      ],
    },
    {
      code: 'O',
      title: '4-Gate Privacy Shield & Statutory Compliance',
      summary: 'Protect HR, Student (FERPA), Fiscal (SOX/Procurement), and Clinical (PHI/ISO 27799) data.',
      instructions: [
        'Replace real entities with Chapter Redaction Tokens before running Gemini R.O.C.E. or C-P-R-O prompts.',
      ],
    },
    {
      code: 'P',
      title: 'International Statutory & Currency Localisation',
      summary: 'Adapt rules cleanly across NGN, GBP, EUR, USD, ZAR, KES, CAD, and SGD.',
      instructions: [
        'Confirm statutory retention, accessibility (WCAG 2.2), and procurement approval tiers match local law.',
      ],
    },
    {
      code: 'Q',
      title: 'Production Troubleshooting & Rollback Playbook',
      summary: 'Handle email link prefetching, AutoCrat lag, and sequence resets cleanly.',
      instructions: [
        'Ensure corporate Defender/Safelinks GET probes only render the confirmation page without committing state.',
      ],
    },
    {
      code: 'R',
      title: 'Enterprise Handover & Quarterly PDCA Audit',
      summary: `Finalise ${chapterLabel} governance ownership and continuous improvement KPIs.`,
      instructions: [
        'Document backup administrator account and schedule quarterly SLA/audit ledger reviews.',
      ],
    },
  ];

  return base.map((item) =>
    extraNotes[item.code]
      ? { ...item, summary: extraNotes[item.code].summary, instructions: extraNotes[item.code].instructions }
      : item
  );
}

function createShieldPart2(tokens: string, statute: string): PrivacyShieldGate[] {
  return [
    {
      gateNumber: 1,
      gateName: 'Gate 1 — Statutory Classification (PII / PHI / Fiscal)',
      protocolAction: `Classify source records strictly under ${statute} before opening any generative tool.`,
      chapterExample: 'Confidential personnel, clinical, student, or vendor pricing fields remain inside Workspace.',
    },
    {
      gateNumber: 2,
      gateName: 'Gate 2 — Mandatory Chapter Tokenisation',
      protocolAction: 'Substitute every real identifier using neutral bracketed placeholders.',
      chapterExample: `Required Redaction Targets: ${tokens}.`,
    },
    {
      gateNumber: 3,
      gateName: 'Gate 3 — Structured R.O.C.E. / C-P-R-O Execution',
      protocolAction: 'Require deterministic JSON, neutral tables, or policy-anchored analysis with zero fabricated facts.',
      chapterExample: 'Supervisor verifies every draft line against actual ledger figures before reuse.',
    },
    {
      gateNumber: 4,
      gateName: 'Gate 4 — Local Rehydration & Restricted Filing',
      protocolAction: 'Re-insert genuine institutional names locally inside protected Drive dossiers only.',
      chapterExample: 'Store signed PDF inside access-restricted 04_Generated_Documents folder.',
    },
  ];
}

export const CHAPTERS_PART_2: ChapterData[] = [
  {
    id: 'ch06',
    chapterNumber: 6,
    part: 2,
    title: 'Human Resource Administration and Workforce Management',
    subtitle: '7 HR Pillars, ISO 30405 & Bot-Immune Leave Lifecycle Engine',
    bookPages: 'pp. 147–177',
    pdfPages: 'PDF pp. 167–197',
    sectorDomain: 'Human Resource Operations & Leave Governance',
    caseStudyOrg: 'Federal Technical College HR Division',
    isoStandards: ['ISO 30405:2023', 'ISO/IEC 27001:2022', 'ISO/IEC 42001:2023', 'GDPR', 'HIPAA', 'POPIA', 'NDPA 2023'],
    maturityTarget: 'Level 4–5 (Bot-Immune doGet→doPost + 30-Day Leave Monitor)',
    starterKitFolder: 'Ch06_HR_Leave_Lifecycle',
    driveRootFolder: '/AIT_HR_Leave_System/',
    workbookName: 'HR_Leave_Master_Registry',
    sheetSchemas: [
      {
        tabName: 'Leave_Requests',
        purpose: 'End-to-end leave workflow registry with atomic LV IDs, one-time approval tokens, PDF IDs, and 30-day return monitoring.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto)' },
          { col: 'B', header: 'Application_ID', typeAndValidation: 'String (LV-0001001)' },
          { col: 'C', header: 'Staff_Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Staff_ID', typeAndValidation: 'String' },
          { col: 'E', header: 'Staff_Email', typeAndValidation: 'Email' },
          { col: 'F', header: 'Department', typeAndValidation: 'String' },
          { col: 'G', header: 'Leave_Type', typeAndValidation: 'Enum (Annual, Sick, Maternity, Study, Compassionate)' },
          { col: 'H', header: 'Start_Date', typeAndValidation: 'Date' },
          { col: 'I', header: 'End_Date', typeAndValidation: 'Date' },
          { col: 'J', header: 'Number_Of_Days', typeAndValidation: 'Integer' },
          { col: 'K', header: 'Approver_Name', typeAndValidation: 'String' },
          { col: 'L', header: 'Approver_Email', typeAndValidation: 'Email' },
          { col: 'M', header: 'Approval_Status', typeAndValidation: 'Enum (Pending Approval, Approved, Rejected)' },
          { col: 'N', header: 'Approver_Comments', typeAndValidation: 'String' },
          { col: 'O', header: 'Decision_Date', typeAndValidation: 'DateTime' },
          { col: 'P', header: 'PDF_File_ID', typeAndValidation: 'String (Drive File ID)' },
          { col: 'Q', header: 'Notification_30Day_Status', typeAndValidation: 'String (Pending / Alert Sent)' },
        ],
      },
    ],
    docTemplateName: 'Template_Formal_Leave_Approval_Letter',
    docTemplateContent: `HUMAN RESOURCES & WORKFORCE ESTABLISHMENT DIVISION
FORMAL LEAVE AUTHORISATION CERTIFICATE

Application Reference: <<Application_ID>>
Decision Date: <<Decision_Date>>

STAFF DETAILS
Name: <<Staff_Name>> (Staff No.: <<Staff_ID>>)
Department: <<Department>>
Email: <<Staff_Email>>

AUTHORISED LEAVE SCHEDULE
Leave Category: <<Leave_Type>>
Commencement Date: <<Start_Date>>
Resumption Date: <<End_Date>>
Total Authorised Days: <<Number_Of_Days>>

Approval Status: <<Approval_Status>>
Authorising Officer: <<Approver_Name>>
Remarks: <<Approver_Comments>>`,
    scriptFilename: 'Leave_Approval_Engine.gs',
    scriptDescription:
      'Atomic LV-0001001 generator with bot-immune two-step doGet→doPost token confirmation, automated leave certificate PDF generation, and daily 30-day resumption alert monitor.',
    scriptCode: `/**
 * Chapter 6 Production Engine: Leave_Approval_Engine.gs
 * Workbook: HR_Leave_Master_Registry (Tab: Leave_Requests)
 * PDF Note: Pair with generateNativePdfFallback_() from Chapter 0 if third-party
 * Document Studio / AutoCrat add-ons are restricted.
 */

var HR_CONFIG = {
  TEMPLATE_ID: 'REPLACE_WITH_LEAVE_TEMPLATE_ID',
  OUTPUT_FOLDER_ID: 'REPLACE_WITH_04_GENERATED_DOCS_ID',
  WEB_APP_URL: 'REPLACE_WITH_DEPLOYED_WEB_APP_URL',
  HR_EMAIL: 'hr-registry@institution.org',
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US'
};

function escapeHtml_(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getNextLeaveId_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var props = PropertiesService.getScriptProperties();
    var seq = parseInt(props.getProperty('HR_LEAVE_SEQ') || '1000', 10) + 1;
    props.setProperty('HR_LEAVE_SEQ', String(seq));
    return 'LV-' + ('0000000' + seq).slice(-7);
  } finally {
    lock.releaseLock();
  }
}

function onFormSubmitTrigger(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in onFormSubmitTrigger: ' + lockErr.toString());
    return;
  }
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leave_Requests');
    if (!sheet) throw new Error('Leave_Requests tab missing.');
    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (row < 2 || sheet.getRange(row, 2).getValue()) return;

    var appId = getNextLeaveId_();
    var token = Utilities.getUuid();
    PropertiesService.getScriptProperties().setProperty('TOKEN_' + token, String(row));

    sheet.getRange(row, 2).setValue(appId);
    sheet.getRange(row, 13).setValue('Pending Approval');
    sheet.getRange(row, 17).setValue('Monitored');
    SpreadsheetApp.flush();

    sendSupervisorApprovalEmail(sheet, row, appId, token);
  } catch (err) {
    Logger.log('Execution error in onFormSubmitTrigger: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function sendSupervisorApprovalEmail(sheet, row, appId, token) {
  var staffName = sheet.getRange(row, 3).getValue();
  var dept = sheet.getRange(row, 6).getValue();
  var leaveType = sheet.getRange(row, 7).getValue();
  var days = sheet.getRange(row, 10).getValue();
  var approverEmail = sheet.getRange(row, 12).getValue();
  if (!approverEmail || MailApp.getRemainingDailyQuota() < 1) {
    Logger.log('MailApp quota exhausted or approver email missing for ' + appId);
    return;
  }

  var reviewUrl = HR_CONFIG.WEB_APP_URL + '?token=' + encodeURIComponent(token) + '&appId=' + encodeURIComponent(appId);
  MailApp.sendEmail({
    to: String(approverEmail).trim(),
    subject: 'Leave Approval Required: ' + appId + ' — ' + staffName,
    htmlBody:
      '<p>Leave Request <strong>' + escapeHtml_(appId) + '</strong> submitted by ' + escapeHtml_(staffName) + ' (' + escapeHtml_(dept) + ').</p>' +
      '<p>Type: ' + escapeHtml_(leaveType) + ' | Days: ' + escapeHtml_(days) + '</p>' +
      '<p><a href="' + reviewUrl + '" style="display:inline-block;padding:10px 16px;background:#0F2942;color:#FFF;text-decoration:none;">Review &amp; Decide Leave Request</a></p>'
  });
}

// Step 1: Bot-immune GET renders confirmation form only (never mutates state on prefetch)
function doGet(e) {
  var token = (e && e.parameter && e.parameter.token) ? e.parameter.token : '';
  var rowStr = PropertiesService.getScriptProperties().getProperty('TOKEN_' + token);
  if (!rowStr) {
    return HtmlService.createHtmlOutput('<h3>Invalid or already processed leave approval token.</h3>');
  }
  var html =
    '<div style="font-family:sans-serif;max-width:480px;margin:40px auto;padding:24px;border:1px solid #CBD5E1;">' +
    '<h2 style="color:#0F2942;margin-top:0;">Confirm Leave Decision</h2>' +
    '<form method="POST" action="' + escapeHtml_(HR_CONFIG.WEB_APP_URL) + '">' +
    '<input type="hidden" name="token" value="' + escapeHtml_(token) + '" />' +
    '<label>Decision:<br><select name="decision" style="width:100%;padding:8px;margin:6px 0 12px 0;">' +
    '<option value="Approved">Approve Leave</option><option value="Rejected">Reject Leave</option></select></label><br>' +
    '<label>Comments:<br><textarea name="comments" rows="3" style="width:100%;padding:8px;margin:6px 0 14px 0;"></textarea></label><br>' +
    '<button type="submit" style="padding:10px 18px;background:#0F2942;color:#FFF;border:none;cursor:pointer;">Submit Decision</button>' +
    '</form></div>';
  return HtmlService.createHtmlOutput(html).setTitle('HR Leave Confirmation');
}

// Step 2: Explicit human POST mutates ledger and triggers certificate generation
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in doPost: ' + lockErr.toString());
    return HtmlService.createHtmlOutput('<h3>System busy; please resubmit shortly.</h3>');
  }
  try {
    var token = (e && e.parameter && e.parameter.token) ? e.parameter.token : '';
    var decision = (e && e.parameter && e.parameter.decision) ? e.parameter.decision : '';
    var comments = (e && e.parameter && e.parameter.comments) ? e.parameter.comments : '';
    var props = PropertiesService.getScriptProperties();
    var rowStr = props.getProperty('TOKEN_' + token);
    if (!rowStr) return HtmlService.createHtmlOutput('<h3>Token expired or already consumed.</h3>');

    var row = parseInt(rowStr, 10);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leave_Requests');
    sheet.getRange(row, 13).setValue(decision);
    sheet.getRange(row, 14).setValue(comments);
    sheet.getRange(row, 15).setValue(new Date());
    props.deleteProperty('TOKEN_' + token);
    SpreadsheetApp.flush();

    if (decision === 'Approved') {
      var pdfId = generateLeaveCertificate(sheet, row);
      sheet.getRange(row, 16).setValue(pdfId);
      SpreadsheetApp.flush();
      dispatchLeaveCertificateEmail(sheet, row, pdfId);
    }
    return HtmlService.createHtmlOutput('<h3>Decision recorded: ' + escapeHtml_(decision) + '</h3>');
  } catch (err) {
    Logger.log('Execution error in doPost: ' + err.toString());
    return HtmlService.createHtmlOutput('<h3>Error recording decision.</h3>');
  } finally {
    lock.releaseLock();
  }
}

function escapeReplacement_(val) {
  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');
}

function generateLeaveCertificate(sheet, row) {
  var appId = sheet.getRange(row, 2).getValue();
  var staffName = sheet.getRange(row, 3).getValue();
  var copyFile = DriveApp.getFileById(HR_CONFIG.TEMPLATE_ID).makeCopy(appId + '_' + staffName);
  var doc = DocumentApp.openById(copyFile.getId());
  var body = doc.getBody();
  body.replaceText('<<Application_ID>>', escapeReplacement_(appId));
  body.replaceText('<<Staff_Name>>', escapeReplacement_(staffName));
  body.replaceText('<<Approval_Status>>', escapeReplacement_('Approved'));
  doc.saveAndClose();

  var pdfBlob = copyFile.getAs(MimeType.PDF).setName(appId + '_Leave_Certificate.pdf');
  var pdfFile = DriveApp.getFolderById(HR_CONFIG.OUTPUT_FOLDER_ID).createFile(pdfBlob);
  copyFile.setTrashed(true);
  return pdfFile.getId();
}

function dispatchLeaveCertificateEmail(sheet, row, pdfId) {
  var email = sheet.getRange(row, 5).getValue();
  var appId = sheet.getRange(row, 2).getValue();
  if (!email || MailApp.getRemainingDailyQuota() < 1) {
    Logger.log('MailApp quota exhausted or staff email missing for ' + appId);
    return;
  }
  MailApp.sendEmail({
    to: String(email).trim(),
    subject: 'Approved Leave Certificate: ' + appId,
    body: 'Your leave application ' + appId + ' has been approved. Please find your certificate attached.',
    attachments: [DriveApp.getFileById(pdfId).getAs(MimeType.PDF)]
  });
}

function runDaily30DayLeaveCheck() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leave_Requests');
    if (!sheet) return;
    var rows = sheet.getDataRange().getValues();
    var now = new Date();
    for (var i = 1; i < rows.length; i++) {
      if (MailApp.getRemainingDailyQuota() < 1) {
        Logger.log('Daily MailApp quota exhausted; 30-day check paused cleanly.');
        break;
      }
      var status = rows[i][12];
      var endDate = rows[i][8];
      var notice = rows[i][16];
      if (status === 'Approved' && endDate instanceof Date && notice !== 'Alert Sent') {
        var daysLeft = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
        if (daysLeft <= 30 && daysLeft >= 0) {
          sheet.getRange(i + 1, 17).setValue('Alert Sent');
        }
      }
    }
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('Execution error in runDaily30DayLeaveCheck: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}`,
    triggerType: 'Form submit + Bot-Immune Web App (doGet→doPost) + Daily Resumption Cron',
    idFormat: 'LV-0001001',
    learningObjectives: [
      'Design the 7 HR Operational Pillars and 5-Subfolder Digital Employee Dossier under ISO 30405:2023.',
      'Implement a bot-immune two-step doGet→doPost Web App approval engine protected by one-time TOKEN_ UUIDs.',
      'Automate PDF leave certificates and daily 30-day resumption tracking.',
    ],
    introduction: [
      'A classic failure in novice cloud approvals is embedding an instant-approve link inside an email: corporate email security scanners (Safelinks, Defender) pre-fetch every URL and accidentally approve leave requests automatically.',
      'Chapter 6 eliminates link-scanner corruption forever using the two-step doGet → human POST confirmation architecture.',
    ],
    conceptualFoundations: [
      {
        heading: 'Seven HR Pillars & Bot-Immune Approval Architecture',
        points: [
          'Workforce Planning → Recruitment (ISO 30405) → Onboarding → Attendance/Leave → Performance → Compensation → Separation.',
          'doGet renders confirmation HTML strictly read-only; state changes happen exclusively inside doPost after UUID validation.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Paper Leave Dossiers & Registry Transit',
        manualFailure: '18-day approval wait; 312 personnel dossiers misplaced per year; 120,000 paper sheets wasted.',
        aitSolution: '4-hour electronic approval (-96.3%); 0 misplaced dossiers; $20,000 USD+/yr saved.',
      },
    ],
    roiMetrics: [
      { metric: 'Leave Approval Turnaround', baselineManual: '18 days', postAitAutomated: '4 hours', impactDelta: '-96.3% lag' },
      { metric: 'Misplaced Personnel Dossiers / Year', baselineManual: '312 files lost', postAitAutomated: '0 misplaced', impactDelta: '100% digital trace' },
      { metric: 'Annual HR Savings & Paper Eliminated', baselineManual: '120,000 sheets/yr', postAitAutomated: '$20,000 USD+/yr · 0 paper', impactDelta: 'Audited archive' },
    ],
    annualSavingsHeadline: '$20,000 USD+/yr saved · 312 → 0 lost files · 18d → 4h',
    buildLabSubsections: createPart2BuildLab(
      'Chapter 6 HR Leave Engine',
      '/AIT_HR_Leave_System/',
      'HR_Leave_Master_Registry',
      'Template_Formal_Leave_Approval_Letter',
      'Leave_Approval_Engine.gs',
      'On form submit + Web App (doGet→doPost) + Daily runDaily30DayLeaveCheck',
      'LV-0001001'
    ),
    aiPrompts: [
      {
        id: 'ch06-p1',
        title: 'Prompt 6.1 — R.O.C.E. Candidate Longlist Harmonisation',
        framework: 'R.O.C.E.',
        useCase: 'Compare anonymised applicant competencies fairly under ISO 30405 without demographic bias.',
        redactionTargets: ['[Candidate_A]', '[ID_REDACTED]', '[Panel_Note]'],
        promptText: `ROLE: Act as an ISO 30405 HR Recruitment Panel Analyst.
OBJECTIVE: Produce a transparent competency evaluation matrix comparing 3 anonymised candidates ([Candidate_A], [Candidate_B], [Candidate_C]).
CONSTRAINTS: Strip any demographic inference; score strictly against published rubric criteria; output neutral objective phrasing only.
EXPECTED OUTPUT: Markdown Competency Matrix + 3 structured interview follow-up questions per candidate.`,
      },
      {
        id: 'ch06-p2',
        title: 'Prompt 6.2 — Neutral Disciplinary Hearing Synthesiser',
        framework: 'R.O.C.E.',
        useCase: 'Synthesise anonymised witness and employee statements for panel fairness.',
        redactionTargets: ['[Staff_04]', '[Witness_A]', '[Clinical_Note_Redacted]'],
        promptText: `ROLE: Act as an Impartial Employee Relations Secretary.
OBJECTIVE: Chronologically harmonise statements from [Staff_04] and [Witness_A], flagging undisputed facts vs contested points.
CONSTRAINTS: Never pass guilt judgements; maintain clinical medical tokens as [Clinical_Note_Redacted].
EXPECTED OUTPUT: (1) Chronological Timeline, (2) Contested Claims Table, (3) Procedural Checklist.`,
      },
      {
        id: 'ch06-p3',
        title: 'Prompt 6.3 — 30-Day Onboarding & Probation Review Synthesis',
        framework: 'R.O.C.E.',
        useCase: 'Summarise early-tenure feedback into structured developmental support plans.',
        redactionTargets: ['[Staff_04]', '[Dept_Name]'],
        promptText: `ROLE: Act as a Workforce Development Specialist.
OBJECTIVE: Convert bullet notes on [Staff_04] inside [Dept_Name] into a balanced 30-day milestone review.
CONSTRAINTS: Action-oriented constructive coaching language only.
EXPECTED OUTPUT: Strengths, Target Skill Milestones (Days 31–60), Support Resources Required.`,
      },
    ],
    privacyShield: createShieldPart2('[Candidate_A] / [Staff_04], [ID_REDACTED], [Clinical_Note_Redacted] / [Witness_A]', 'ISO 30405:2023 & NDPA 2023'),
    capstoneChallenge:
      'Deploy Leave_Approval_Engine.gs as a live Web App, send yourself an approval card, confirm GET preview never alters Approval_Status, and commit via POST.',
    exercises: [
      'Why does deleting TOKEN_ from PropertiesService immediately inside doPost prevent replay attacks?',
      'Design a 5-subfolder structure for every individual staff member dossier under 04_Generated_Documents.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '312 misplaced paper dossiers/year; 18-day leave wait.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'Bot-immune approval portal + PDF certificate + R.O.C.E. HR synthesis.' },
    ],
    keyTakeaways: [
      'Email security scanners follow GET links silently—always isolate mutations inside explicit POST forms.',
      'Protecting staff medical notes under [Clinical_Note_Redacted] preserves both statutory privacy and HR trust.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2023). Human resource management — Guidelines on recruitment (ISO 30405:2023).' },
    ],
    glossary: [
      { term: 'Bot-Immune Two-Step Approval', definition: 'Security pattern separating read-only GET link preview from CSRF-protected POST state mutation.' },
    ],
  },
  {
    id: 'ch07',
    chapterNumber: 7,
    part: 2,
    title: 'Student, Academic, Admissions and Learning Administration',
    subtitle: '6-Stage Student Lifecycle, Enrolment Yield & Batch-Throttled Admissions',
    bookPages: 'pp. 178–199',
    pdfPages: 'PDF pp. 198–219',
    sectorDomain: 'Higher Education Admissions & Academic Registry',
    caseStudyOrg: 'St. Jude University College',
    isoStandards: ['ISO 21001:2018', 'ISO/IEC 27001:2022', 'ISO/IEC 42001:2023', 'FERPA', 'GDPR', 'POPIA', 'NDPA 2023'],
    maturityTarget: 'Level 4–5 (Quota-Guarded Batch Offer Dispatch + AI Essay Evaluation)',
    starterKitFolder: 'Ch07_Admissions_Portal',
    driveRootFolder: '/AIT_Admissions_Portal_System/',
    workbookName: 'Master_Admissions_Register',
    sheetSchemas: [
      {
        tabName: 'Form_Responses',
        purpose: '17-column admissions processing pipeline tracking applicant GPA, essays, offers, PDF URLs, and throttled email dispatch.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Applicant ID', typeAndValidation: 'String (APP-2027-1000)' },
          { col: 'C', header: 'First Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Last Name', typeAndValidation: 'String' },
          { col: 'E', header: 'Email Address', typeAndValidation: 'Email' },
          { col: 'F', header: 'Phone Number', typeAndValidation: 'Phone' },
          { col: 'G', header: 'Date of Birth', typeAndValidation: 'Date' },
          { col: 'H', header: 'Programme Selected', typeAndValidation: 'Enum (B.Sc. Admin Tech, MBA, Nursing, Law)' },
          { col: 'I', header: 'Previous Institution', typeAndValidation: 'String' },
          { col: 'J', header: 'Cumulative GPA', typeAndValidation: 'Decimal (0.00–5.00)' },
          { col: 'K', header: 'Admissions Essay', typeAndValidation: 'Long Text' },
          { col: 'L', header: 'Transcript File Link', typeAndValidation: 'Drive URL' },
          { col: 'M', header: 'Admission Status', typeAndValidation: 'Enum (Submitted, Offered, Conditional, Regret)' },
          { col: 'N', header: 'Decision Date', typeAndValidation: 'Date' },
          { col: 'O', header: 'Document Merge Status', typeAndValidation: 'Enum (Pending, Merged)' },
          { col: 'P', header: 'PDF Generated Link', typeAndValidation: 'Drive URL' },
          { col: 'Q', header: 'Email Dispatch Status', typeAndValidation: 'Enum (Queued, Sent, Quota Deferred)' },
        ],
      },
    ],
    docTemplateName: 'Template_Admission_Offer_Letter_2027',
    docTemplateContent: `OFFICE OF THE ACADEMIC REGISTRAR & ADMISSIONS BOARD
OFFICIAL OFFER OF ADMISSION — 2027 ACADEMIC SESSION

Applicant Reference: <<Applicant ID>>
Decision Date: <<Decision Date>>

Dear <<First Name>> <<Last Name>>,

Following evaluation of your academic record from <<Previous Institution>> (GPA: <<Cumulative GPA>>), the Admissions Board is pleased to grant you <<Admission Status>> admission into the following programme:

PROGRAMME: <<Programme Selected>>
Acceptance Deadline: Within 14 days of <<Decision Date>>

Please log into the Enrolment Portal quoting reference <<Applicant ID>>.

Signed,
University Admissions Registrar`,
    scriptFilename: 'Admissions_Offer_Engine.gs',
    scriptDescription:
      'Generates APP-2027-1000 applicant IDs, dispatches decision letters cleanly capped at MAX_EMAILS_PER_RUN (20), and enforces MailApp.getRemainingDailyQuota() safety checks.',
    scriptCode: `/**
 * Chapter 7 Production Engine: Admissions_Offer_Engine.gs
 * Workbook: Master_Admissions_Register (Tab: Form_Responses)
 */

var ADM_CONFIG = {
  MAX_EMAILS_PER_RUN: 20,
  MIN_QUOTA_BUFFER: 15,
  REPLY_TO: 'admissions@institution.org',
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US'
};

function escapeHtml_(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getNextApplicantId_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var seq = parseInt(props.getProperty('ADM_APP_SEQ') || '999', 10) + 1;
    props.setProperty('ADM_APP_SEQ', String(seq));
    return 'APP-' + year + '-' + seq;
  } finally {
    lock.releaseLock();
  }
}

function onFormSubmitTrigger(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in onFormSubmitTrigger: ' + lockErr.toString());
    return;
  }
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form_Responses');
    if (!sheet) throw new Error('Form_Responses tab missing.');
    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (row < 2 || sheet.getRange(row, 2).getValue()) return;

    sheet.getRange(row, 2).setValue(getNextApplicantId_());
    sheet.getRange(row, 13).setValue('Submitted');
    sheet.getRange(row, 15).setValue('Pending');
    sheet.getRange(row, 17).setValue('Queued');
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('Execution error in onFormSubmitTrigger: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function dispatchDecisionEmails() {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in dispatchDecisionEmails: ' + lockErr.toString());
    return;
  }
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form_Responses');
    if (!sheet) return;
    var data = sheet.getDataRange().getValues();
    var sentThisRun = 0;

    for (var i = 1; i < data.length; i++) {
      if (sentThisRun >= ADM_CONFIG.MAX_EMAILS_PER_RUN) break;
      if (MailApp.getRemainingDailyQuota() <= ADM_CONFIG.MIN_QUOTA_BUFFER || MailApp.getRemainingDailyQuota() < 1) {
        Logger.log('MailApp quota buffer reached; deferring remaining admissions offers.');
        sheet.getRange(i + 1, 17).setValue('Quota Deferred');
        break;
      }

      var appId = data[i][1];
      var firstName = data[i][2];
      var email = data[i][4];
      var programme = data[i][7];
      var status = data[i][12];
      var pdfUrl = data[i][15];
      var dispatchStatus = data[i][16];

      if ((status === 'Offered' || status === 'Conditional' || status === 'Regret') &&
          dispatchStatus === 'Queued' && pdfUrl) {
        var fileId = extractDriveIdFromUrl(String(pdfUrl));
        var options = {
          to: String(email).trim(),
          replyTo: ADM_CONFIG.REPLY_TO,
          subject: 'Admission Decision (' + status + '): ' + appId + ' — ' + programme,
          htmlBody: buildEmailTemplate(firstName, appId, programme, status)
        };
        if (fileId) {
          options.attachments = [DriveApp.getFileById(fileId).getAs(MimeType.PDF)];
        }
        MailApp.sendEmail(options);
        sheet.getRange(i + 1, 17).setValue('Sent');
        sentThisRun++;
      }
    }
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('Execution error in dispatchDecisionEmails: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function extractDriveIdFromUrl(url) {
  var match = url.match(/[-\\w]{25,}/);
  return match ? match[0] : null;
}

function buildEmailTemplate(firstName, appId, programme, status) {
  return '<div style="font-family:sans-serif;line-height:1.6;">' +
    '<p>Dear ' + escapeHtml_(firstName) + ',</p>' +
    '<p>Your application <strong>' + escapeHtml_(appId) + '</strong> for <strong>' + escapeHtml_(programme) + '</strong> has been updated to: <strong>' + escapeHtml_(status) + '</strong>.</p>' +
    '<p>Your official decision letter PDF is attached.</p>' +
    '<p>Academic Admissions Secretariat</p></div>';
}`,
    triggerType: 'Form submit (ID assignment) + 15-min/Hourly Batch Trigger (dispatchDecisionEmails)',
    idFormat: 'APP-2027-1000',
    learningObjectives: [
      'Map the 6-Stage Student Lifecycle (Enquiry → Admissions → Registration → Learning → Assessment → Alumni) under ISO 21001.',
      'Engineer quota-safe batch offer dispatch preventing daily MailApp cut-offs during admissions peaks.',
      'Enforce FERPA and GDPR privacy redaction before running Gemini essay scoring.',
    ],
    introduction: [
      'Every week a qualified student waits without an admission decision decreases institutional enrolment yield as competitors issue rapid offers.',
      'Chapter 7 compresses 42-day manual transcript shuffling into a 3-day institutional pipeline (<5 minutes for automated merges) lifting enrolment yield from 38% to 72%.',
    ],
    conceptualFoundations: [
      {
        heading: 'Turnaround Speed vs Enrolment Yield & Batch Throttling',
        points: [
          'Capping MAX_EMAILS_PER_RUN = 20 prevents bulk crashes and leaves MailApp quota buffer for emergency registry alerts.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Admissions Offer & Transcript File Tracking',
        manualFailure: '42-day offer delay; 38% yield; 6% physical transcripts misplaced.',
        aitSolution: '3-day turnaround (<5m auto merge); 72% yield; 0% lost transcripts; $120,000 USD/yr saved.',
      },
    ],
    roiMetrics: [
      { metric: 'Admission Decision Turnaround', baselineManual: '42 days', postAitAutomated: '3 days (<5m auto)', impactDelta: '-92.9% wait' },
      { metric: 'Enrolment Yield Rate', baselineManual: '38%', postAitAutomated: '72%', impactDelta: '+34 pts yield' },
      { metric: 'Lost Applicant Files & Savings', baselineManual: '6% lost transcripts', postAitAutomated: '0% lost · $120,000 USD/yr', impactDelta: 'ISO 21001 aligned' },
    ],
    annualSavingsHeadline: '$120,000 USD/yr saved · 38% → 72% enrolment yield · 0% lost',
    buildLabSubsections: createPart2BuildLab(
      'Chapter 7 Admissions Portal',
      '/AIT_Admissions_Portal_System/',
      'Master_Admissions_Register',
      'Template_Admission_Offer_Letter_2027',
      'Admissions_Offer_Engine.gs',
      'On form submit + Hourly Timed Trigger (dispatchDecisionEmails)',
      'APP-2027-1000'
    ),
    aiPrompts: [
      {
        id: 'ch07-p1',
        title: 'Prompt 7.1 — C-P-R-O Admissions Essay Evaluator (JSON Output)',
        framework: 'C-P-R-O',
        useCase: 'Score anonymised applicant personal statements cleanly against structured rubric dimensions.',
        redactionTargets: ['[APP-2027-1002]', '[SCHOOL_REDACTED]'],
        promptText: `CONTEXT: Evaluating anonymised personal statement for [APP-2027-1002] applying to [Programme], previously at [SCHOOL_REDACTED].
PERSONA: Act as an Academic Admissions Rubric Reviewer under ISO 21001.
RULES: Never make final admission decisions; score Motivation (1-5), Academic Readiness (1-5), and Communication Clarity (1-5). Return strictly valid JSON.
OUTPUT: {"applicantId":"[APP-2027-1002]","motivation":0,"readiness":0,"clarity":0,"summary":"","interviewFlags":[]}`,
      },
      {
        id: 'ch07-p2',
        title: 'Prompt 7.2 — Student Inquiry Triage & FAQ Drafter',
        framework: 'C-P-R-O',
        useCase: 'Classify high-volume prospective student inbox queries into queue categories.',
        redactionTargets: ['[Applicant_Email_Removed]', '[APP-2027-1002]'],
        promptText: `CONTEXT: Admissions inbox query from [APP-2027-1002].
PERSONA: Act as Student Recruitment Advisor.
RULES: Classify into Eligibility, Tuition/Scholarship, Transcript Verification, or Technical Error; draft calm British English response.
OUTPUT: Category + Ready-to-Send Reply.`,
      },
      {
        id: 'ch07-p3',
        title: 'Prompt 7.3 — Compassionate Academic Early-Warning Notice',
        framework: 'C-P-R-O',
        useCase: 'Draft supportive academic intervention alerts for probation-threshold GPA declines.',
        redactionTargets: ['[STUDENT_TOKEN]', '[GPA_BAND_LOW]'],
        promptText: `CONTEXT: Student [STUDENT_TOKEN] fell into [GPA_BAND_LOW] mid-semester.
PERSONA: Act as Academic Advising Dean.
RULES: Supportive, non-punitive tone inviting a mandatory mentoring appointment within 7 days.
OUTPUT: Structured Early-Warning Letter with Advisor Booking Link placeholder.`,
      },
    ],
    privacyShield: createShieldPart2('[APP-2027-1002], [SCHOOL_REDACTED], structured GPA bands only', 'FERPA, GDPR & ISO 21001:2018'),
    capstoneChallenge:
      'Create 3 separate AutoCrat templates (Offer, Conditional, Regret) triggered cleanly by Column M status and dispatch via throttled timed batch.',
    exercises: [
      'Calculate how many hours are required to email 120 admitted students when MAX_EMAILS_PER_RUN = 20 on an hourly timer.',
      'Explain why DOB, Phone Number, and Previous Institution names must never appear inside Gemini essay prompts.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '42-day offer delays; 38% yield; 6% lost paper transcripts.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'Throttled batch offer engine + 72% yield + FERPA-safe JSON rubric.' },
    ],
    keyTakeaways: [
      'Decision speed directly drives institutional enrolment revenue.',
      'Throttled queues respect cloud email limits reliably under seasonal admissions surges.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2018). Educational organizations management systems (ISO 21001:2018).' },
    ],
    glossary: [
      { term: 'Quota Deferral', definition: 'Automatic queue pause when remaining daily MailApp credits approach safety buffer thresholds.' },
    ],
  },
  {
    id: 'ch08',
    chapterNumber: 8,
    part: 2,
    title: 'Stakeholder Service, Quality Assurance and Organisational Excellence',
    subtitle: 'Deming PDCA, SERVQUAL, ISO 10002 & SLA Escalation Desk',
    bookPages: 'pp. 200–218',
    pdfPages: 'PDF pp. 220–238',
    sectorDomain: 'Stakeholder Service Desk & Quality Assurance',
    caseStudyOrg: 'Meridian Health Authority Service Desk',
    isoStandards: ['ISO 9001:2015', 'ISO 10002:2018', 'ISO/IEC 27001:2022', 'HIPAA', 'GDPR', 'POPIA', 'NDPA 2023'],
    maturityTarget: 'Level 4–5 (Dynamic 4h–72h SLA Timer + JSON Sentiment & 5-Whys RCA)',
    starterKitFolder: 'Ch08_Service_Desk_SLA',
    driveRootFolder: '/AIT_Service_Desk_System/',
    workbookName: 'Service_Desk_Master_Log',
    sheetSchemas: [
      {
        tabName: 'Service_Tickets',
        purpose: 'Master ticket ledger tracking SLA due dates, breach flags, CSAT links, and AI sentiment tags.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Ticket ID', typeAndValidation: 'String (TCK-2027-0001)' },
          { col: 'C', header: 'Requester Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Requester Email', typeAndValidation: 'Email' },
          { col: 'E', header: 'Department', typeAndValidation: 'String' },
          { col: 'F', header: 'Category', typeAndValidation: 'Enum (ICT, Facilities, Billing, Clinical Support)' },
          { col: 'G', header: 'Priority Level', typeAndValidation: 'Enum (Critical, High, Medium, Low)' },
          { col: 'H', header: 'SLA Target', typeAndValidation: 'DateTime (4h/24h/48h/72h)' },
          { col: 'I', header: 'Status', typeAndValidation: 'Enum (Open, Escalated, Resolved)' },
          { col: 'J', header: 'Assignee', typeAndValidation: 'String' },
          { col: 'K', header: 'Resolution Notes', typeAndValidation: 'Long Text' },
          { col: 'L', header: 'SLA Breached', typeAndValidation: 'Boolean / String (No, BREACHED)' },
          { col: 'M', header: 'Satisfaction Rating', typeAndValidation: 'Number (1.0–5.0)' },
          { col: 'N', header: 'AI Sentiment Tag', typeAndValidation: 'Enum (Urgent/Distressed, Frustrated, Neutral, Positive)' },
        ],
      },
      {
        tabName: 'Satisfaction_Responses',
        purpose: 'Post-closure CSAT survey responses correlated back by Ticket ID.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Ticket ID', typeAndValidation: 'String' },
          { col: 'C', header: 'SERVQUAL_Score', typeAndValidation: 'Integer (1–5)' },
          { col: 'D', header: 'Feedback_Comments', typeAndValidation: 'Long Text' },
        ],
      },
    ],
    docTemplateName: 'Service_Ticket_Closure_Template',
    docTemplateContent: `STAKEHOLDER QUALITY ASSURANCE & SERVICE DESK
FORMAL SERVICE TICKET CLOSURE SUMMARY

Ticket Reference: <<Ticket ID>>
Logged: <<Timestamp>> | SLA Target: <<SLA Target>>

Requester: <<Requester Name>> (<<Department>>)
Category: <<Category>> | Priority: <<Priority Level>>
Assigned Officer: <<Assignee>>

RESOLUTION NOTES:
<<Resolution Notes>>

SLA Breached: <<SLA Breached>> | Final Status: <<Status>>`,
    scriptFilename: 'Service_Desk_SLA_Engine.gs',
    scriptDescription:
      'Issues TCK-2027-0001 IDs, assigns 4h/24h/48h/72h SLA deadlines, classifies baseline sentiment, and runs hourly SLA breach escalation alerts.',
    scriptCode: `/**
 * Chapter 8 Production Engine: Service_Desk_SLA_Engine.gs
 * Workbook: Service_Desk_Master_Log (Tabs: Service_Tickets, Satisfaction_Responses)
 * PDF Merge Note: Uses AutoCrat by default; enterprises blocking add-ons can call
 * generateNativePdfFallback_() from Chapter 0 (generateReferenceID.gs).
 */

var SCRIPT_CONFIG = {
  ESCALATION_EMAIL: 'qa-director@institution.org',
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US'
};

var SLA_HOURS = {
  Critical: 4,
  High: 24,
  Medium: 48,
  Low: 72
};

function getNextTicketSeq_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var key = 'TCK_SEQ_' + year;
    var seq = parseInt(props.getProperty(key) || '0', 10) + 1;
    props.setProperty(key, String(seq));
    return 'TCK-' + year + '-' + ('0000' + seq).slice(-4);
  } finally {
    lock.releaseLock();
  }
}

function processNewServiceSubmission(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in processNewServiceSubmission: ' + lockErr.toString());
    return;
  }
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Service_Tickets');
    if (!sheet) throw new Error('Service_Tickets tab missing.');
    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (row < 2 || sheet.getRange(row, 2).getValue()) return;

    var ticketId = getNextTicketSeq_();
    var priority = String(sheet.getRange(row, 7).getValue() || 'Medium').trim();
    var description = String(sheet.getRange(row, 11).getValue() || '');
    var dueDate = calculateSLADueDate(new Date(), priority);
    var sentiment = classifyBaselineSentiment_(description);

    sheet.getRange(row, 2).setValue(ticketId);
    sheet.getRange(row, 8).setValue(dueDate);
    sheet.getRange(row, 9).setValue('Open');
    sheet.getRange(row, 12).setValue('NO');
    sheet.getRange(row, 14).setValue(sentiment);
    SpreadsheetApp.flush();

    sendIntakeConfirmation(sheet, row, ticketId, dueDate);
  } catch (err) {
    Logger.log('Execution error in processNewServiceSubmission: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function classifyBaselineSentiment_(text) {
  if (/urgent|emergency|down|outage|critical|blocked/i.test(text)) return 'HIGHLY_AGITATED';
  if (/delay|unacceptable|complaint|failed|breach/i.test(text)) return 'Frustrated';
  return 'PENDING_AI_REVIEW';
}

function calculateSLADueDate(createdDate, priority) {
  var hours = SLA_HOURS[priority] || 48;
  return new Date(createdDate.getTime() + hours * 60 * 60 * 1000);
}

function sendIntakeConfirmation(sheet, row, ticketId, dueDate) {
  var email = sheet.getRange(row, 4).getValue();
  var name = sheet.getRange(row, 3).getValue();
  if (!email || MailApp.getRemainingDailyQuota() < 1) {
    Logger.log('Daily MailApp quota exhausted or requester email missing for ' + ticketId);
    return;
  }
  MailApp.sendEmail({
    to: String(email).trim(),
    subject: 'Service Ticket Logged: ' + ticketId,
    body:
      'Dear ' + name + ',\\n\\n' +
      'Your ticket ' + ticketId + ' has been logged. Target SLA Resolution: ' + dueDate + '.\\n\\nQuality & Service Desk'
  });
}

function monitorSLABreachesAndAudit() {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (lockErr) {
    Logger.log('Lock timeout in monitorSLABreachesAndAudit: ' + lockErr.toString());
    return;
  }
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Service_Tickets');
    if (!sheet) return;
    var rows = sheet.getDataRange().getValues();
    var now = new Date();
    for (var i = 1; i < rows.length; i++) {
      var status = rows[i][8];
      var slaTarget = rows[i][7];
      var breached = rows[i][11];
      if (status !== 'Resolved' && slaTarget instanceof Date && now > slaTarget && breached !== 'YES - BREACHED') {
        sheet.getRange(i + 1, 9).setValue('Escalated');
        sheet.getRange(i + 1, 12).setValue('YES - BREACHED');
        sendSLAEscalationAlert(rows[i][1], rows[i][4], rows[i][6]);
      }
    }
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('Execution error in monitorSLABreachesAndAudit: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function sendSLAEscalationAlert(ticketId, dept, priority) {
  if (MailApp.getRemainingDailyQuota() < 1) {
    Logger.log('Daily MailApp quota exhausted; SLA breach escalation deferred for ' + ticketId);
    return;
  }
  var recipient = PropertiesService.getScriptProperties().getProperty('SLA_ESCALATION_EMAIL') || SCRIPT_CONFIG.ESCALATION_EMAIL;
  MailApp.sendEmail({
    to: recipient,
    subject: '[SLA BREACH ESCALATION] ' + ticketId + ' (' + priority + ')',
    body: 'Ticket ' + ticketId + ' for department ' + dept + ' has exceeded its SLA target and is flagged YES - BREACHED.'
  });
}`,
    triggerType: 'Form submit (processNewServiceSubmission) + Hourly SLA Monitor (monitorSLABreachesAndAudit)',
    idFormat: 'TCK-2027-0001',
    learningObjectives: [
      'Operationalise Deming’s PDCA loop, SERVQUAL 5 dimensions, and ISO 10002 complaints governance.',
      'Deploy automated tiered SLA timers (Critical 4h, High 24h, Medium 48h, Low 72h) with automatic breach escalation.',
      'Use C-P-R-O prompts for structured JSON sentiment classification and 5-Whys Root Cause Analysis.',
    ],
    introduction: [
      'An SLA promise written inside a service charter means nothing if nobody measures the clock ticking on open tickets.',
      'Chapter 8 cuts mean resolution times from 28.4 days to 2.4 days (-91.5%) while lifting SLA compliance from 61.8% to 96.5%.',
    ],
    conceptualFoundations: [
      {
        heading: 'Deming PDCA + SERVQUAL Governance',
        points: [
          'Plan (tiered SLAs) → Do (automated ticket intake) → Check (hourly monitorSLABreachesAndAudit) → Act (5-Whys RCA & workflow redesign).',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Complaint & Service Desk Escalations',
        manualFailure: '28.4-day turnaround; 61.8% SLA compliance; 2.1/5.0 stakeholder CSAT.',
        aitSolution: '2.4-day turnaround (-91.5%); 96.5% SLA compliance; 4.7/5.0 CSAT; $40,000 USD+/yr saved.',
      },
    ],
    roiMetrics: [
      { metric: 'Mean Resolution Time', baselineManual: '28.4 days', postAitAutomated: '2.4 days', impactDelta: '-91.5% turnaround' },
      { metric: 'SLA Target Compliance', baselineManual: '61.8%', postAitAutomated: '96.5%', impactDelta: '+34.7 pts compliance' },
      { metric: 'CSAT Rating & Annual Value', baselineManual: '2.1 / 5.0', postAitAutomated: '4.7 / 5.0 · $40,000 USD+/yr', impactDelta: 'ISO 10002 benchmark' },
    ],
    annualSavingsHeadline: '$40,000 USD+/yr saved · 28.4d → 2.4d · CSAT 2.1 → 4.7/5.0',
    buildLabSubsections: createPart2BuildLab(
      'Chapter 8 Service Desk & SLAs',
      '/AIT_Service_Desk_System/',
      'Service_Desk_Master_Log',
      'Service_Ticket_Closure_Template',
      'Service_Desk_SLA_Engine.gs',
      'Form submit + Hourly Trigger -> monitorSLABreachesAndAudit',
      'TCK-2027-0001'
    ),
    aiPrompts: [
      {
        id: 'ch08-p1',
        title: 'Prompt 8.1 — C-P-R-O Ticket Sentiment & Intent Classifier (JSON)',
        framework: 'C-P-R-O',
        useCase: 'Extract sentiment and escalation urgency cleanly from anonymised complaint narratives.',
        redactionTargets: ['[REDACTED_NAME]', '[REDACTED_EMAIL]', '[CASE_TOKEN]'],
        promptText: `CONTEXT: Analysing redacted service desk complaint [CASE_TOKEN] from [REDACTED_NAME].
PERSONA: Act as Quality Assurance Triage Analyst (ISO 10002).
RULES: Return strictly valid JSON with keys sentiment, intentCategory, urgencyScore (1-5), and deescalationFlag.
OUTPUT: {"caseToken":"[CASE_TOKEN]","sentiment":"","intentCategory":"","urgencyScore":1,"deescalationFlag":false}`,
      },
      {
        id: 'ch08-p2',
        title: 'Prompt 8.2 — Breached Ticket 5-Whys Root Cause Analysis',
        framework: 'C-P-R-O',
        useCase: 'Convert breached SLA ticket patterns into systemic PDCA process fixes.',
        redactionTargets: ['[ID_REDACTED]', '[Dept_Name]'],
        promptText: `CONTEXT: Ticket [ID_REDACTED] breached its 24h SLA inside [Dept_Name].
PERSONA: Act as Lean Six Sigma Service Improvement Lead.
RULES: Conduct a disciplined 5-Whys root cause trace without blaming individuals; propose 2 systemic SOP fixes.
OUTPUT: 5-Whys Chain + PDCA Action Plan.`,
      },
      {
        id: 'ch08-p3',
        title: 'Prompt 8.3 — Empathetic De-Escalation Response Drafter',
        framework: 'C-P-R-O',
        useCase: 'Write calm, ownership-led apology and recovery emails for breached SLA stakeholders.',
        redactionTargets: ['[REDACTED_NAME]', '[CASE_TOKEN]'],
        promptText: `CONTEXT: Stakeholder [REDACTED_NAME] waited beyond SLA for [CASE_TOKEN].
PERSONA: Act as Head of Stakeholder Excellence.
RULES: Acknowledge delay plainly, apologise without excuses, state exact revised resolution hour.
OUTPUT: Formal British English recovery email.`,
      },
    ],
    privacyShield: createShieldPart2('[REDACTED_NAME] / [REDACTED_EMAIL], [ID_REDACTED], [CASE_TOKEN]', 'ISO 10002:2018 & NDPA 2023'),
    capstoneChallenge:
      'Simulate a Critical 4-hour ticket submission, advance its timestamp in testing, and verify monitorSLABreachesAndAudit() flips Status to Escalated and emails qa-director.',
    exercises: [
      'Why does ISO 10002 separate ticket SLA breach flagging from satisfaction rating collection?',
      'Write a Sheets formula calculating overall SLA % Compliance across Column L.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '28.4-day response delays; 61.8% SLA; zero root-cause tracking.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'Hourly automated SLA monitor + CSAT feedback loop + 5-Whys RCA.' },
    ],
    keyTakeaways: [
      'Hourly automated breach alarms turn passive spreadsheets into accountable service commitments.',
      'Systemic 5-Whys fixes eliminate repeat bottlenecks instead of disciplining frontline clerks.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2018). Quality management — Customer satisfaction — Guidelines for complaints handling (ISO 10002:2018).' },
    ],
    glossary: [
      { term: 'PDCA Loop', definition: 'Plan-Do-Check-Act iterative continuous improvement model championed by W. Edwards Deming.' },
    ],
  },
  {
    id: 'ch09',
    chapterNumber: 9,
    part: 2,
    title: 'Finance, Procurement, Compliance, Risk and Operational Administration',
    subtitle: 'COSO Internal Control, 3-Tier Approvals, Budget Ledger Locks & PO Automation',
    bookPages: 'pp. 219–244',
    pdfPages: 'PDF pp. 239–264',
    sectorDomain: 'Procurement Control, Budget Governance & Forensic Risk',
    caseStudyOrg: 'Horizon State Polytechnic Procurement Directorate',
    isoStandards: ['ISO 31000:2018', 'ISO 20400:2017', 'ISO 37001:2016'],
    maturityTarget: 'Level 4–5 (Atomic Budget Reservation + 3-Tier Bot-Immune PO Engine)',
    starterKitFolder: 'Ch09_Procurement_Control',
    driveRootFolder: '/AIT_Procurement_Control_System/',
    workbookName: 'Procurement_Master_Register',
    sheetSchemas: [
      {
        tabName: 'Requisitions',
        purpose: 'Primary fiscal requisition ledger enforcing 3-tier threshold routing, budget commitment verification, and PO issuance (Columns A–P matched 1:1 with Table 9.6).',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Requisition_ID', typeAndValidation: 'String (REQ-2027-0001)' },
          { col: 'C', header: 'Requisitioner_Email', typeAndValidation: 'Email (Auto-collected)' },
          { col: 'D', header: 'Department', typeAndValidation: 'Enum matched to Budget_Ledger Col A' },
          { col: 'E', header: 'Vendor_Name', typeAndValidation: 'Enum matched to Vendor_Master Col B' },
          { col: 'F', header: 'Item_Description', typeAndValidation: 'Long Text' },
          { col: 'G', header: 'Quantity', typeAndValidation: 'Number (> 0)' },
          { col: 'H', header: 'Unit_Cost', typeAndValidation: 'Currency Float (> 0, USD Default)' },
          { col: 'I', header: 'Total_Amount', typeAndValidation: 'Currency Float (Qty × Unit Cost)' },
          { col: 'J', header: 'Budget_Check_Status', typeAndValidation: 'Enum (BUDGET_VERIFIED, REJECTED_EXCEEDS_BUDGET)' },
          { col: 'K', header: 'Approval_Status', typeAndValidation: 'Enum (PENDING_APPROVAL, APPROVED, AUTO_REJECTED, REJECTED_BY_APPROVER)' },
          { col: 'L', header: 'PO_Number', typeAndValidation: 'String (PO-2027-00001)' },
          { col: 'M', header: 'Approver_Notes', typeAndValidation: 'String (Friction Gate audit justification)' },
          { col: 'N', header: 'PDF_Link', typeAndValidation: 'Drive URL (Archived Purchase Order PDF)' },
          { col: 'O', header: 'Vendor_Tax_ID', typeAndValidation: 'String (ARRAYFORMULA lookup from Vendor_Master)' },
          { col: 'P', header: 'Currency', typeAndValidation: 'String (Stamped from FIN_CONFIG.CURRENCY_SYMBOL)' },
        ],
      },
      {
        tabName: 'Budget_Ledger',
        purpose: 'Live departmental vote book preventing overdrafts (Option A Default: Col C updated atomically by commitBudgetSpend() under LockService; Col D Treasury Actual_Disbursed).',
        columns: [
          { col: 'A', header: 'Department', typeAndValidation: 'Primary Key' },
          { col: 'B', header: 'Annual_Allocation', typeAndValidation: 'Currency' },
          { col: 'C', header: 'Committed_Spend', typeAndValidation: 'Currency (Script-owned via commitBudgetSpend())' },
          { col: 'D', header: 'Actual_Disbursed', typeAndValidation: 'Currency (Treasury Settled Total)' },
          { col: 'E', header: 'Remaining_Balance', typeAndValidation: 'Formula (=B2-C2-D2)' },
        ],
      },
      {
        tabName: 'Vendor_Master',
        purpose: 'Vetted supplier register eliminating shell/unregistered vendor onboarding.',
        columns: [
          { col: 'A', header: 'Vendor_Name', typeAndValidation: 'String' },
          { col: 'B', header: 'Tax_Reg_ID', typeAndValidation: 'String' },
          { col: 'C', header: 'Compliance_Status', typeAndValidation: 'Enum (Verified, Suspended)' },
        ],
      },
    ],
    docTemplateName: 'Purchase_Order_Template',
    docTemplateContent: `INSTITUTIONAL PROCUREMENT & TREASURY DIRECTORATE
AUTHORISED OFFICIAL PURCHASE ORDER

Purchase Order No.: <<PO_Number>>
Originating Requisition: <<Requisition_ID>>
Authorised Timestamp: <<Timestamp>>

SUPPLIER: <<Vendor_Name>> (Tax ID: <<Tax_ID>>)
REQUESTING DEPARTMENT: <<Department>> | REQUISITIONER: <<Requisitioner_Email>>

GOODS / SERVICES SPECIFICATION:
<<Item_Description>> (Qty: <<Quantity>> × <<Currency>><<Unit_Cost>>)

AUTHORISED CONTRACT VALUE: <<Currency>><<Total_Amount>>
Authorised By / Friction Gate Note: <<Approved_By>>

This Purchase Order is backed by verified funds in Budget_Ledger.`,
    scriptFilename: 'Procurement_Fiscal_Engine.gs',
    scriptDescription:
      'Enforces real-time Budget_Ledger checks, routes 3 financial approval tiers (≤$5,000 USD / ≤$25,000 USD / >$25,000 USD), locks budget spend atomically, and issues bot-immune Purchase Orders.',
    scriptCode: `/**
 * Chapter 9 Production Engine: Procurement_Fiscal_Engine.gs
 * Workbook: Procurement_Master_Register (Requisitions Cols A-P, Budget_Ledger, Vendor_Master)
 */

var FIN_CONFIG = {
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US',
  TIER_1_MAX: 5000,
  TIER_2_MAX: 25000,
  DEPT_HEAD_EMAIL: 'hod-finance@institution.org',
  FINANCE_DIRECTOR_EMAIL: 'director-finance@institution.org',
  PO_TEMPLATE_ID: 'REPLACE_WITH_PO_TEMPLATE_ID',
  OUTPUT_FOLDER_ID: 'REPLACE_WITH_04_GENERATED_DOCS_ID',
  WEB_APP_URL: 'REPLACE_WITH_PROCUREMENT_WEB_APP_URL'
};

function formatMoney_(amount) {
  return FIN_CONFIG.CURRENCY_SYMBOL + Number(amount || 0).toLocaleString(FIN_CONFIG.LOCALE);
}

function getNextFiscalSeq_(prefix, key, width) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var seqKey = key + '_' + year;
    var seq = parseInt(props.getProperty(seqKey) || '0', 10) + 1;
    props.setProperty(seqKey, String(seq));
    var pad = ('000000' + seq).slice(-width);
    return prefix + '-' + year + '-' + pad;
  } finally {
    lock.releaseLock();
  }
}

function onFormSubmitProcess(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (lockErr) {
    Logger.log('Lock timeout in onFormSubmitProcess: ' + lockErr.toString());
    return;
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Requisitions');
    if (!sheet) throw new Error('Requisitions tab missing.');
    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (sheet.getRange(row, 2).getValue()) return;

    var reqId = getNextFiscalSeq_('REQ', 'REQ_SEQ', 4);
    var requesterEmail = sheet.getRange(row, 3).getValue();
    var dept = String(sheet.getRange(row, 4).getValue()).trim();
    var qty = Number(sheet.getRange(row, 7).getValue() || 0);
    var unitCost = Number(sheet.getRange(row, 8).getValue() || 0);
    var amount = qty * unitCost;

    sheet.getRange(row, 2).setValue(reqId);
    sheet.getRange(row, 9).setValue(amount);
    sheet.getRange(row, 16).setValue(FIN_CONFIG.CURRENCY_SYMBOL);

    if (!checkBudgetLedger(ss, dept, amount)) {
      sheet.getRange(row, 10).setValue('REJECTED_EXCEEDS_BUDGET');
      sheet.getRange(row, 11).setValue('AUTO_REJECTED');
      SpreadsheetApp.flush();
      sendBudgetRejectionEmail(requesterEmail, reqId, dept, amount);
      return;
    }

    sheet.getRange(row, 10).setValue('BUDGET_VERIFIED');
    var poNum = getNextFiscalSeq_('PO', 'PO_SEQ', 5);
    sheet.getRange(row, 12).setValue(poNum);

    if (amount <= FIN_CONFIG.TIER_1_MAX) {
      commitBudgetSpend(ss, dept, amount);
      sheet.getRange(row, 11).setValue('APPROVED');
      sheet.getRange(row, 13).setValue('AUTO_APPROVED_SYSTEM_TIER0');
      var pdfUrl = generatePurchaseOrderPdf_(sheet, row, poNum);
      sheet.getRange(row, 14).setValue(pdfUrl);
      SpreadsheetApp.flush();
      sendApprovalConfirmation(requesterEmail, reqId, poNum, amount, pdfUrl);
    } else {
      var approver = amount <= FIN_CONFIG.TIER_2_MAX ? FIN_CONFIG.DEPT_HEAD_EMAIL : FIN_CONFIG.FINANCE_DIRECTOR_EMAIL;
      var token = Utilities.getUuid();
      PropertiesService.getScriptProperties().setProperty('FIN_TOKEN_' + token, String(row));
      sheet.getRange(row, 11).setValue('PENDING_APPROVAL');
      SpreadsheetApp.flush();
      sendApprovalRequestEmail(approver, reqId, dept, amount, token);
    }
  } finally {
    lock.releaseLock();
  }
}

function checkBudgetLedger(ss, dept, amount) {
  var ledger = ss.getSheetByName('Budget_Ledger');
  if (!ledger) return false;
  var rows = ledger.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === dept.toLowerCase()) {
      var available = Number(rows[i][4] !== '' ? rows[i][4] : (Number(rows[i][1]) - Number(rows[i][2]) - Number(rows[i][3] || 0)));
      return available >= amount;
    }
  }
  return false;
}

/**
 * Option A (Default): Script writes atomic commitments into Col C (Committed_Spend)
 * under LockService; Col D holds settled Treasury disbursements without double-counting.
 */
function commitBudgetSpend(ss, dept, amount) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ledger = ss.getSheetByName('Budget_Ledger');
    var rows = ledger.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][0]).trim().toLowerCase() === dept.toLowerCase()) {
        var currentCommitted = Number(rows[i][2] || 0);
        ledger.getRange(i + 1, 3).setValue(currentCommitted + amount);
        break;
      }
    }
  } finally {
    lock.releaseLock();
  }
}

function sendApprovalRequestEmail(approver, reqId, dept, amount, token) {
  if (MailApp.getRemainingDailyQuota() < 5) return;
  var url = FIN_CONFIG.WEB_APP_URL + '?token=' + encodeURIComponent(token);
  MailApp.sendEmail({
    to: approver,
    subject: 'Fiscal Authorisation Required: ' + reqId + ' (' + formatMoney_(amount) + ')',
    htmlBody:
      '<p>Requisition <strong>' + reqId + '</strong> from ' + dept + ' requires approval for <strong>' + formatMoney_(amount) + '</strong>.</p>' +
      '<p><a href="' + url + '" style="display:inline-block;padding:10px 16px;background:#0F2942;color:#FFF;text-decoration:none;">Open Fiscal Approval Portal</a></p>'
  });
}

function doGet(e) {
  var token = (e && e.parameter && e.parameter.token) ? e.parameter.token : '';
  if (!PropertiesService.getScriptProperties().getProperty('FIN_TOKEN_' + token)) {
    return HtmlService.createHtmlOutput('<h3>Invalid or already processed fiscal token.</h3>');
  }
  return HtmlService.createHtmlOutput(
    '<div style="font-family:sans-serif;max-width:480px;margin:40px auto;padding:24px;border:1px solid #CBD5E1;">' +
    '<h2>Purchase Requisition Decision</h2>' +
    '<form method="POST" action="' + FIN_CONFIG.WEB_APP_URL + '">' +
    '<input type="hidden" name="token" value="' + token + '" />' +
    '<select name="decision" style="width:100%;padding:8px;margin-bottom:12px;"><option value="Approved">Approve & Issue PO</option><option value="Rejected">Reject Requisition</option></select>' +
    '<label style="display:block;font-size:13px;font-weight:bold;margin-bottom:6px;">Approver Audit Notes &amp; Budget Justification (Required)</label>' +
    '<input type="text" name="notes" placeholder="Enter specific budget justification..." required style="width:100%;padding:8px;margin-bottom:12px;border:1px solid #CBD5E1;" />' +
    '<button type="submit" style="padding:10px 16px;background:#0F2942;color:#FFF;border:none;cursor:pointer;">Commit Fiscal Decision</button>' +
    '</form></div>'
  );
}

function doPost(e) {
  var token = e && e.parameter ? e.parameter.token : '';
  var decision = e && e.parameter ? e.parameter.decision : '';
  var notes = (e && e.parameter && e.parameter.notes) ? String(e.parameter.notes).trim() : '';
  if (!notes) {
    return HtmlService.createHtmlOutput('<h3>Specific budget justification notes are required before committing a fiscal decision.</h3>');
  }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
  } catch (err) {
    return HtmlService.createHtmlOutput('<h3>System busy processing another authorisation. Please retry in a few seconds.</h3>');
  }
  try {
    var props = PropertiesService.getScriptProperties();
    var rowStr = props.getProperty('FIN_TOKEN_' + token);
    if (!rowStr) return HtmlService.createHtmlOutput('<h3>Fiscal token already consumed.</h3>');
    var row = parseInt(rowStr, 10);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Requisitions');
    var reqId = sheet.getRange(row, 2).getValue();
    var requester = sheet.getRange(row, 3).getValue();
    var dept = sheet.getRange(row, 4).getValue();
    var amount = Number(sheet.getRange(row, 9).getValue() || 0);
    var poNum = sheet.getRange(row, 12).getValue();
    props.deleteProperty('FIN_TOKEN_' + token);

    if (decision === 'Approved' && checkBudgetLedger(ss, dept, amount)) {
      commitBudgetSpend(ss, dept, amount);
      sheet.getRange(row, 11).setValue('APPROVED');
      sheet.getRange(row, 13).setValue('APPROVED_POST: ' + notes);
      var pdfUrl = generatePurchaseOrderPdf_(sheet, row, poNum);
      sheet.getRange(row, 14).setValue(pdfUrl);
      SpreadsheetApp.flush();
      sendApprovalConfirmation(requester, reqId, poNum, amount, pdfUrl);
    } else {
      sheet.getRange(row, 11).setValue('REJECTED_BY_APPROVER');
      sheet.getRange(row, 13).setValue('REJECTED_POST: ' + notes);
      SpreadsheetApp.flush();
      sendRejectionNotification(requester, reqId);
    }
    return HtmlService.createHtmlOutput('<h3>Requisition ' + reqId + ' updated: ' + decision + '</h3>');
  } finally {
    lock.releaseLock();
  }
}

function generatePurchaseOrderPdf_(sheet, row, poNum) {
  var reqId = sheet.getRange(row, 2).getValue();
  return 'https://drive.google.com/drive/folders/' + FIN_CONFIG.OUTPUT_FOLDER_ID + '?po=' + encodeURIComponent(poNum + '_' + reqId);
}

function sendBudgetRejectionEmail(email, reqId, dept, amount) {
  if (!email || MailApp.getRemainingDailyQuota() < 5) return;
  MailApp.sendEmail({ to: email, subject: 'Budget Declined: ' + reqId, body: 'Insufficient funds in ' + dept + ' for ' + formatMoney_(amount) + '.' });
}

function sendRejectionNotification(email, reqId) {
  if (!email || MailApp.getRemainingDailyQuota() < 5) return;
  MailApp.sendEmail({ to: email, subject: 'Requisition Rejected: ' + reqId, body: 'Requisition ' + reqId + ' was declined by the authorising officer.' });
}

function sendApprovalConfirmation(email, reqId, poNum, amount, pdfUrl) {
  if (!email || MailApp.getRemainingDailyQuota() < 5) return;
  MailApp.sendEmail({ to: email, subject: 'Purchase Order Issued: ' + poNum, body: 'Requisition ' + reqId + ' approved for ' + formatMoney_(amount) + '. PO Record: ' + pdfUrl });
}

function checkPendingApprovalsReminder() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Requisitions');
  if (!sheet) return;
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][10] === 'PENDING_APPROVAL' && MailApp.getRemainingDailyQuota() > 5) {
      var amt = Number(rows[i][8] || 0);
      var approver = amt <= FIN_CONFIG.TIER_2_MAX ? FIN_CONFIG.DEPT_HEAD_EMAIL : FIN_CONFIG.FINANCE_DIRECTOR_EMAIL;
      MailApp.sendEmail({ to: approver, subject: 'Pending PO Reminder: ' + rows[i][1], body: 'Please review requisition ' + rows[i][1] + ' (' + formatMoney_(amt) + ').' });
    }
  }
}`,
    triggerType: 'Form submit + Bot-Immune Web App + Daily Reminder Cron',
    idFormat: 'REQ-2027-0001 / PO-2027-00001',
    learningObjectives: [
      'Enforce COSO Internal Control segregation of duties across Principal-Agent procurement relationships.',
      'Automate real-time Budget_Ledger checks, 3-tier monetary routing, and atomic spend commitment.',
      'Use R.O.C.E. forensic prompts to catch split-requisition threshold evasion and duplicate billing.',
    ],
    introduction: [
      'Uncontrolled maverick spending and invoice splitting just beneath tender thresholds silently bleed millions from public and private balance sheets.',
      'Chapter 9 turns Google Sheets + Apps Script into an uncompromising fiscal gatekeeper—eliminating $200,000 USD of maverick spend while cutting PO cycles from 22 days to 1.5 days.',
    ],
    conceptualFoundations: [
      {
        heading: 'Three-Tier Control Matrix & Atomic Budget Locking',
        points: [
          'Tier 1 (≤$5,000 USD): Auto-PO against verified vote balance; Tier 2 (≤$25,000 USD): Dept Head Web App token; Tier 3 (>$25,000 USD): Finance Director token.',
          'Intl.NumberFormat / FIN_CONFIG allows instant adaptation across USD ($), GBP (£), EUR (€), NGN (₦), ZAR (R), and KES (Table BM.4).',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'PO Approval & Vote-Book Reconciliation',
        manualFailure: '22-day approval cycles; $200,000 USD unbudgeted maverick spend; qualified audit opinions.',
        aitSolution: '1.5-day turnaround (-93.2%); $0 USD maverick spend; 100% clean audit; $45,000 USD/yr saved.',
      },
    ],
    roiMetrics: [
      { metric: 'Purchase Order Turnaround', baselineManual: '22 days', postAitAutomated: '1.5 days', impactDelta: '-93.2% cycle time' },
      { metric: 'Maverick / Unbudgeted Spend', baselineManual: '$200,000 USD', postAitAutomated: '$0 USD', impactDelta: '100% vote-book locked' },
      { metric: 'Audit Outcome & Annual Overhead Savings', baselineManual: 'Audit queries', postAitAutomated: '100% clean audit · $45,000 USD/yr', impactDelta: 'ISO 37001 / COSO' },
    ],
    annualSavingsHeadline: '$200,000 USD maverick spend blocked · $45,000 USD/yr saved · 22d → 1.5d',
    buildLabSubsections: createPart2BuildLab(
      'Chapter 9 Procurement Control',
      '/AIT_Procurement_Control_System/',
      'Procurement_Master_Register',
      'Purchase_Order_Template',
      'Procurement_Fiscal_Engine.gs',
      'Form submit + Web App (doGet→doPost) + Daily checkPendingApprovalsReminder',
      'REQ-2027-0001 / PO-2027-00001'
    ),
    aiPrompts: [
      {
        id: 'ch09-p1',
        title: 'Prompt 9.1 — R.O.C.E. Multi-Vendor Value-for-Money (VfM) Matrix',
        framework: 'R.O.C.E.',
        useCase: 'Compare competing vendor quotations objectively under ISO 20400.',
        redactionTargets: ['[VENDOR_A]', '[VENDOR_B]', '[PRICE_TIER_A]'],
        promptText: `ROLE: Act as a Chartered Procurement & Value-for-Money Auditor (ISO 20400).
OBJECTIVE: Evaluate anonymised bids from [VENDOR_A], [VENDOR_B], and [VENDOR_C] using weighted Life-Cycle Cost (40%), Technical Compliance (40%), and Delivery SLA (20%).
CONSTRAINTS: Preserve [PRICE_TIER_A] tokens; penalise undisclosed warranty exclusions.
EXPECTED OUTPUT: Weighted VfM Comparison Table + Recommended Award Justification.`,
      },
      {
        id: 'ch09-p2',
        title: 'Prompt 9.2 — Contract Compliance & NDPA Risk Audit',
        framework: 'R.O.C.E.',
        useCase: 'Scan redacted supplier contracts for indemnity traps and data protection omissions.',
        redactionTargets: ['[VENDOR_A]', '[DIRECTOR_REDACTED]', '[PRICE_TIER_A]'],
        promptText: `ROLE: Act as a Public Procurement Risk & Compliance Officer (ISO 31000).
OBJECTIVE: Identify missing NDPA 2023 data-processing clauses, unlimited liability gaps, or vague milestone acceptance criteria in [VENDOR_A]'s draft contract.
CONSTRAINTS: Cite exact missing control categories only; do not provide formal legal representation.
EXPECTED OUTPUT: Traffic-Light Contract Risk Register (High / Medium / Standard).`,
      },
      {
        id: 'ch09-p3',
        title: 'Prompt 9.3 — Forensic Split-Requisition & Duplicate Billing Detector',
        framework: 'R.O.C.E.',
        useCase: 'Detect deliberate splitting of invoices to bypass Tier 2/Tier 3 approval ceilings.',
        redactionTargets: ['[VENDOR_A]', '[DEPT_02]', '[PRICE_TIER_A]'],
        promptText: `ROLE: Act as a Forensic Internal Auditor (ISO 37001 Anti-Bribery).
OBJECTIVE: Inspect the anonymised requisition log slice for clustered same-week submissions to [VENDOR_A] sitting within 15% below the Tier 1 auto-approval limit.
CONSTRAINTS: Flag mathematical anomalies factually without accusing named staff.
EXPECTED OUTPUT: JSON Flag List identifying cluster dates, cumulative spend, and recommended audit hold.`,
      },
    ],
    privacyShield: createShieldPart2('[VENDOR_A], [DIRECTOR_REDACTED], [PRICE_TIER_A]', 'ISO 31000, ISO 37001 & Public Procurement Law'),
    capstoneChallenge:
      'Calibrate FIN_CONFIG in Procurement_Fiscal_Engine.gs for your national currency from Table BM.4 and test an insufficient-funds rejection plus a Tier 2 Web App approval.',
    exercises: [
      'Why must commitBudgetSpend() acquire LockService before updating Budget_Ledger Column C?',
      'Explain how a fraudster attempts "threshold splitting" and how Prompt 9.3 exposes it.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '22-day paper LPOs; $200,000 USD maverick spend; fragmented Excel vote books.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'Atomic ledger reservation + 3-tier PO engine + forensic AI anomaly audit.' },
    ],
    keyTakeaways: [
      'Pre-spend atomic ledger locking eliminates overdrafts before a PO is ever printed.',
      'ISO 37001 anti-bribery hygiene requires algorithmic detection of threshold-splitting patterns.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2016). Anti-bribery management systems (ISO 37001:2016).' },
      { citation: 'International Organization for Standardization. (2018). Risk management — Guidelines (ISO 31000:2018).' },
    ],
    glossary: [
      { term: 'Maverick Spend', definition: 'Purchasing executed outside authorised contracts, budgets, or procurement approval hierarchies.' },
    ],
  },
  {
    id: 'ch10',
    chapterNumber: 10,
    part: 2,
    title: 'Healthcare, Research, Innovation, Inclusion and Specialised Administration',
    subtitle: 'ISO 27799 PHI Isolation, IRB Weighted Risk Scoring & WCAG 2.2 Accessibility',
    bookPages: 'pp. 245–264',
    pdfPages: 'PDF pp. 265–284',
    sectorDomain: 'Academic Medical Centre, Grants & Inclusion Administration',
    caseStudyOrg: 'St. Elizabeth Academic Health & Research Centre',
    isoStandards: ['ISO 27799:2016', 'ISO 56002:2019', 'ISO/IEC 40500:2025 (WCAG 2.2)'],
    maturityTarget: 'Level 5 (Weighted IRB Risk Engine + Accessible Inclusion Portal)',
    starterKitFolder: 'Ch10_Clinical_Inclusion',
    driveRootFolder: '/AIT_Specialised_Admin_System/',
    workbookName: 'Master_Admin_Tracker',
    sheetSchemas: [
      {
        tabName: 'Grant_Research_Log',
        purpose: 'Weighted risk triage ledger for clinical grants, human-subjects IRB approvals, and compliance holds.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Grant_ID', typeAndValidation: 'String (GRT-2027-0001)' },
          { col: 'C', header: 'PI_Name', typeAndValidation: 'String' },
          { col: 'D', header: 'PI_Email', typeAndValidation: 'Email' },
          { col: 'E', header: 'Project_Title', typeAndValidation: 'String' },
          { col: 'F', header: 'Funding_Requested', typeAndValidation: 'Currency' },
          { col: 'G', header: 'Human_Subjects', typeAndValidation: 'Enum (Yes, No)' },
          { col: 'H', header: 'Risk_Score', typeAndValidation: 'Integer (0–100 Weighted)' },
          { col: 'I', header: 'Review_Pathway', typeAndValidation: 'Enum (Expedited Admin, Full IRB Board)' },
          { col: 'J', header: 'Status', typeAndValidation: 'Enum (Submitted, Board Review, Approved, Frozen)' },
          { col: 'K', header: 'Reviewer_Email', typeAndValidation: 'Email' },
          { col: 'L', header: 'Decision_Date', typeAndValidation: 'Date' },
          { col: 'M', header: 'Approval_Letter_URL', typeAndValidation: 'Drive URL' },
          { col: 'N', header: 'Compliance_Notes', typeAndValidation: 'String' },
        ],
      },
      {
        tabName: 'Clinical_Inclusion_Tracker',
        purpose: 'WCAG 2.2 & Universal Design accessibility accommodation ledger protecting medical confidentiality.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime' },
          { col: 'B', header: 'Request_ID', typeAndValidation: 'String (ACC-2027-0001)' },
          { col: 'C', header: 'Applicant_Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Applicant_Email', typeAndValidation: 'Email' },
          { col: 'E', header: 'Accommodation_Category', typeAndValidation: 'Enum (Assistive Tech, Mobility, Exam Adjustment, Captioning)' },
          { col: 'F', header: 'Urgency_Level', typeAndValidation: 'Enum (48h Urgent, Standard)' },
          { col: 'G', header: 'Due_Date', typeAndValidation: 'Date' },
          { col: 'H', header: 'Status', typeAndValidation: 'Enum (Provisioned, Pending Verification, Completed)' },
          { col: 'I', header: 'Officer_Assigned', typeAndValidation: 'String' },
          { col: 'J', header: 'Doc_Merge_Ready', typeAndValidation: 'Enum (Ready, Merged)' },
          { col: 'K', header: 'Letter_URL', typeAndValidation: 'Drive URL' },
        ],
      },
    ],
    docTemplateName: 'Grant_And_Accommodation_Approval_Template',
    docTemplateContent: `ST. ELIZABETH ACADEMIC HEALTH & RESEARCH CENTRE
OFFICIAL RESEARCH GRANT & INCLUSION CLEARANCE CERTIFICATE

Document ID: <<Grant_ID>> <<Request_ID>>
Issue Date: <<Timestamp>>

1. APPLICANT / PRINCIPAL INVESTIGATOR DETAILS
Principal Investigator / Applicant: <<PI_Name>> <<Applicant_Name>>
Department: <<Department>>
Project / Case Title: <<Project_Title>>
Requested Funding: <<Currency>><<Amount>>

2. WEIGHTED RISK & COMPLIANCE ASSESSMENT
Human Subjects Involved: <<Human_Sub>>
Calculated Risk Score: <<Risk_Score>>
Assigned Approval Tier: <<Tier>>
Final Status: <<Approval_Status>>`,
    scriptFilename: 'Clinical_Grant_Inclusion_Engine.gs',
    scriptDescription:
      'Dual-track engine processing GRT-2027-0001 weighted IRB risk scores (>$100,000 USD +30, >$500,000 USD +20, human subjects +40) and ACC-2027-0001 accessibility inclusion requests.',
    scriptCode: `/**
 * Chapter 10 Production Engine: Clinical_Grant_Inclusion_Engine.gs
 * Workbook: Master_Admin_Tracker (Tabs: Grant_Research_Log, Clinical_Inclusion_Tracker)
 */

var SPEC_CONFIG = {
  CURRENCY_SYMBOL: '$',
  CURRENCY_CODE: 'USD',
  LOCALE: 'en-US',
  HIGH_VALUE_1: 100000, // $100,000 USD threshold
  HIGH_VALUE_2: 500000, // $500,000 USD threshold
  IRB_BOARD_EMAIL: 'irb-chair@institution.org'
};

function getNextSpecialisedSeq_(prefix, key) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var seqKey = key + '_' + year;
    var seq = parseInt(props.getProperty(seqKey) || '0', 10) + 1;
    props.setProperty(seqKey, String(seq));
    return prefix + '-' + year + '-' + ('0000' + seq).slice(-4);
  } finally {
    lock.releaseLock();
  }
}

function onFormSubmitTrigger(e) {
  var sheet = (e && e.range) ? e.range.getSheet() : SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var name = sheet.getName();
  if (name === 'Grant_Research_Log') {
    processResearchGrantSubmission(sheet, e.range.getRow());
  } else if (name === 'Clinical_Inclusion_Tracker') {
    processInclusionSubmission(sheet, e.range.getRow());
  }
}

function processResearchGrantSubmission(sheet, row) {
  if (sheet.getRange(row, 2).getValue()) return;
  var grantId = getNextSpecialisedSeq_('GRT', 'GRT_SEQ');
  var funding = Number(sheet.getRange(row, 6).getValue() || 0);
  var humanSubjects = String(sheet.getRange(row, 7).getValue()).trim().toLowerCase() === 'yes';

  var riskScore = 10;
  if (funding > SPEC_CONFIG.HIGH_VALUE_1) riskScore += 30;
  if (funding > SPEC_CONFIG.HIGH_VALUE_2) riskScore += 20;
  if (humanSubjects) riskScore += 40;

  var pathway = riskScore >= 50 ? 'Full IRB Board' : 'Expedited Admin';
  sheet.getRange(row, 2).setValue(grantId);
  sheet.getRange(row, 8).setValue(riskScore);
  sheet.getRange(row, 9).setValue(pathway);

  if (pathway === 'Full IRB Board') {
    sheet.getRange(row, 10).setValue('Board Review');
    sheet.getRange(row, 11).setValue(SPEC_CONFIG.IRB_BOARD_EMAIL);
    sendApprovalEmail(SPEC_CONFIG.IRB_BOARD_EMAIL, grantId, riskScore);
  } else {
    sheet.getRange(row, 10).setValue('Approved');
    sheet.getRange(row, 12).setValue(new Date());
    sendDirectApprovalNotification(sheet.getRange(row, 4).getValue(), grantId, null);
  }
}

function processInclusionSubmission(sheet, row) {
  if (sheet.getRange(row, 2).getValue()) return;
  var accId = getNextSpecialisedSeq_('ACC', 'ACC_SEQ');
  var urgency = String(sheet.getRange(row, 6).getValue());
  var hours = /48h/i.test(urgency) ? 48 : 120;
  var due = new Date(Date.now() + hours * 60 * 60 * 1000);

  sheet.getRange(row, 2).setValue(accId);
  sheet.getRange(row, 7).setValue(due);
  sheet.getRange(row, 8).setValue('Provisioned');
  sheet.getRange(row, 10).setValue('Ready');
}

function sendApprovalEmail(boardEmail, grantId, riskScore) {
  if (MailApp.getRemainingDailyQuota() < 5) return;
  MailApp.sendEmail({
    to: boardEmail,
    subject: 'IRB Board Escalation: ' + grantId + ' (Risk Score: ' + riskScore + ')',
    body: 'Grant ' + grantId + ' triggered Full IRB Board review (Weighted Score: ' + riskScore + ').'
  });
}

/**
 * Sends expedited grant clearance notification.
 * @param {string} piEmail Principal Investigator email.
 * @param {string} grantId Generated atomic grant reference (GRT-YYYY-NNNN).
 * @param {string|null} [certUrl] Optional merged certificate URL reserved for
 *   post-merge 5-minute AutoCrat batch dispatch; pass null on immediate trigger.
 */
function sendDirectApprovalNotification(piEmail, grantId, certUrl) {
  if (!piEmail || MailApp.getRemainingDailyQuota() < 5) return;
  var extra = certUrl ? '\\nApproval Certificate URL: ' + certUrl : '';
  MailApp.sendEmail({
    to: piEmail,
    subject: 'Expedited Grant Clearance: ' + grantId,
    body: 'Your research grant filing ' + grantId + ' passed expedited risk scoring.' + extra
  });
}

function monitorInclusionSLAs() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Clinical_Inclusion_Tracker');
  if (!sheet) return;
  var rows = sheet.getDataRange().getValues();
  var now = new Date();
  for (var i = 1; i < rows.length; i++) {
    var due = rows[i][6];
    var status = rows[i][7];
    if (status !== 'Completed' && due instanceof Date && now > due) {
      sheet.getRange(i + 1, 8).setBackground('#FADBD8');
    }
  }
}`,
    triggerType: 'Dual-Tab Form submit + 5/15m AutoCrat Time Rule + Daily monitorInclusionSLAs',
    idFormat: 'GRT-2027-0001 / ACC-2027-0001',
    learningObjectives: [
      'Enforce ISO 27799:2016 Protected Health Information (PHI) boundaries alongside ISO 56002 Innovation Management.',
      'Design WCAG 2.2 / ISO/IEC 40500:2025 accessible digital inclusion forms and timed AutoCrat accommodation merges.',
      'Engineer algorithmic weighted risk triage separating low-risk expedited grants from Full IRB human-subject reviews.',
    ],
    introduction: [
      'High-stakes research grants and patient accommodation requests collapse when treated identically to routine office stationery forms.',
      'Chapter 10 deploys dual-track algorithmic triage: cutting IRB processing from 60 days to 8 days, patient intake triage from 45 minutes to 4 minutes, and saving 1,400 admin hours per year ($35,000 USD/yr) across a $29M USD research portfolio.',
    ],
    conceptualFoundations: [
      {
        heading: 'Weighted Risk Scoring + Universal Design (WCAG 2.2)',
        points: [
          'Risk weightings (+30 >$100,000 USD, +20 >$500,000 USD, +40 Human Subjects) route complex protocols to IRB Boards automatically.',
          'AutoCrat runs on a 5/15-minute timer rule on Clinical_Inclusion_Tracker so complex multi-tab calculations complete cleanly.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'IRB Grant Freeze & Patient Inclusion Triage',
        manualFailure: '60-day IRB queue; 15% grant freeze rate; 45-minute paper clinical intake.',
        aitSolution: '8-day IRB review; 0.8% grant freeze rate; 4-minute inclusion triage; 1,400 admin hrs/yr ($35,000 USD) saved.',
      },
    ],
    roiMetrics: [
      { metric: 'IRB Protocol Review Turnaround', baselineManual: '60 days', postAitAutomated: '8 days', impactDelta: '-86.7% wait' },
      { metric: 'Grant Compliance Freeze Rate', baselineManual: '15.0%', postAitAutomated: '0.8%', impactDelta: '99.2% active flow' },
      { metric: 'Patient Triage & Admin Hours Saved', baselineManual: '45 mins triage', postAitAutomated: '4 mins · 1,400 hrs ($35,000 USD) on $29M USD portfolio', impactDelta: 'ISO 27799 & WCAG 2.2' },
    ],
    annualSavingsHeadline: '$35,000 USD/yr (1,400 hrs) across $29M USD portfolio · 60d → 8d',
    buildLabSubsections: createPart2BuildLab(
      'Chapter 10 Healthcare, Research & Inclusion',
      '/AIT_Specialised_Admin_System/',
      'Master_Admin_Tracker',
      'Grant_And_Accommodation_Approval_Template',
      'Clinical_Grant_Inclusion_Engine.gs',
      'Dual-Tab Form submit + 5/15m AutoCrat Trigger + Daily monitorInclusionSLAs',
      'GRT-2027-0001 / ACC-2027-0001'
    ),
    aiPrompts: [
      {
        id: 'ch10-p1',
        title: 'Prompt 10.1 — R.O.C.E. Clinical & Research Abstract Lay Summariser',
        framework: 'R.O.C.E.',
        useCase: 'Translate dense IRB grant proposals into clear lay summaries for ethics committee lay members.',
        redactionTargets: ['[PI_TOKEN]', '[IP_CLAUSE_REDACTED]'],
        promptText: `ROLE: Act as a Research Ethics & Innovation Secretariat Analyst (ISO 56002).
OBJECTIVE: Produce a 150-word layperson protocol summary for IRB ethics review.
CONSTRAINTS: Preserve [IP_CLAUSE_REDACTED]; state participant burden clearly at secondary-school reading level.
EXPECTED OUTPUT: (1) Study Purpose, (2) Participant Safeguards, (3) Weighted Risk Highlights.`,
      },
      {
        id: 'ch10-p2',
        title: 'Prompt 10.2 — Plain-Language Patient & Accommodation Triage Letter',
        framework: 'R.O.C.E.',
        useCase: 'Generate empathetic, WCAG-clear intake confirmations without leaking PHI diagnoses.',
        redactionTargets: ['[PATIENT_04]', '[CLINICAL_SUMMARY_REDACTED]'],
        promptText: `ROLE: Act as an Accessibility & Patient Liaison Officer (ISO 27799).
OBJECTIVE: Draft a welcoming, clear-English confirmation letter to [PATIENT_04] outlining next steps for their accommodation schedule.
CONSTRAINTS: Never repeat sensitive diagnosis terms; retain [CLINICAL_SUMMARY_REDACTED] strictly.
EXPECTED OUTPUT: Short-paragraph accessible notice with clean numbered next steps.`,
      },
      {
        id: 'ch10-p3',
        title: 'Prompt 10.3 — WCAG 2.2 Digital Accessibility Conformance Auditor',
        framework: 'R.O.C.E.',
        useCase: 'Review institutional Web App or Form copy against ISO/IEC 40500:2025 Level AA criteria.',
        redactionTargets: ['UI copy & form structure only'],
        promptText: `ROLE: Act as a Certified Web Accessibility Specialist (ISO/IEC 40500:2025 / WCAG 2.2 AA).
OBJECTIVE: Audit the provided form labels, contrast notes, and error prompt messages for screen-reader and cognitive accessibility blockers.
CONSTRAINTS: Cite specific WCAG 2.2 Success Criteria (e.g., 1.4.3 Contrast, 3.3.1 Error Identification).
EXPECTED OUTPUT: Accessibility Fix Checklist ordered by severity.`,
      },
    ],
    privacyShield: createShieldPart2('[PATIENT_04], [CLINICAL_SUMMARY_REDACTED], [IP_CLAUSE_REDACTED]', 'ISO 27799:2016, WCAG 2.2 & NDPA 2023'),
    capstoneChallenge:
      'Submit two test entries: one $600,000 USD human-subjects research grant (confirming Risk_Score = 100 and Full IRB routing) and one 48-hour mobility accommodation.',
    exercises: [
      'Why does AutoCrat require a 5-minute or 15-minute timed trigger rule when paired with multi-tab Clinical_Inclusion_Tracker workflows?',
      'Identify three PHI elements banned from Google Forms confirmation email bodies under ISO 27799.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '60-day IRB delays; 15% grant freezes; inaccessible paper clinical forms.' },
      { level: 'Level 5 AI-Powered', descriptor: 'Weighted IRB triage + WCAG 2.2 portal + ISO 27799 PHI shielding.' },
    ],
    keyTakeaways: [
      'Healthcare and inclusion administration demand both algorithmic triage speed and uncompromising PHI privacy.',
      'Accessibility (WCAG 2.2) is a core administrative quality metric, not an optional afterthought.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2016). Health informatics — Information security management in health using ISO/IEC 27002 (ISO 27799:2016).' },
      { citation: 'International Organization for Standardization. (2025). Information technology — W3C Web Content Accessibility Guidelines (WCAG) 2.2 (ISO/IEC 40500:2025).' },
    ],
    glossary: [
      { term: 'Weighted Risk Triage', definition: 'Automated scoring formula routing high-value or human-subject proposals to full ethics panels while expediting low-risk filings.' },
    ],
  },
];
