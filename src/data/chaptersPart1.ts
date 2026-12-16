import type { ChapterData, BuildLabSubsection, PrivacyShieldGate } from '../types/book.ts';

function createStandardBuildLab(
  chapterLabel: string,
  driveRoot: string,
  sheetName: string,
  docTemplate: string,
  scriptFile: string,
  triggerSpec: string,
  idPattern: string,
  specificNotes: { [code: string]: { summary: string; instructions: string[] } } = {}
): BuildLabSubsection[] {
  const base: BuildLabSubsection[] = [
    {
      code: 'A',
      title: 'Pre-Flight Isolation & Dedicated Browser Profile Rule',
      summary: 'Eliminate multi-account /u/1/ permission crashes prior to touching Apps Script.',
      instructions: [
        'Launch a dedicated Google Chrome or Edge profile signed into ONE Google account only.',
        'Verify the URL address bar reads https://drive.google.com/drive/u/0/ before opening Workspace tools.',
      ],
    },
    {
      code: 'B',
      title: 'Canonical Five-Folder Cloud Skeleton Provisioning',
      summary: `Construct ${driveRoot} with deterministic ACL boundaries.`,
      instructions: [
        `Create root folder ${driveRoot} inside My Drive or a dedicated Shared Drive.`,
        'Provision subfolders: 01_Forms, 02_Databases, 03_Templates, 04_Generated_Documents, 05_Dashboards.',
        'Restrict sharing on 04_Generated_Documents to named administrative stewards only (never Public Link).',
      ],
    },
    {
      code: 'C',
      title: 'Digital Intake Form & Field Validation Design',
      summary: 'Enforce structured data entry at the organisational boundary.',
      instructions: [
        'Build the intake Google Form inside 01_Forms using mandatory questions and dropdown validation.',
        'Enable email verification / institutional domain restriction where internal authentication applies.',
      ],
    },
    {
      code: 'D',
      title: 'Master Ledger Workbook & Schema Linking',
      summary: `Link intake responses cleanly into ${sheetName}.`,
      instructions: [
        `Create or import ${sheetName} inside 02_Databases matching exact Starter Kit CSV headers in Row 1.`,
        'Verify form responses map sequentially starting at Column A (Timestamp).',
      ],
    },
    {
      code: 'E',
      title: 'Data Hygiene, Freeze Panes & Protected Audit Columns',
      summary: 'Prevent accidental human overwrites on atomic IDs and timestamps.',
      instructions: [
        'Freeze Row 1 (View → Freeze → 1 row) and apply alternating row bands for scannability.',
        'Lock system-generated ID, Status, and Audit Timestamp columns via Data → Protect sheets and ranges.',
      ],
    },
    {
      code: 'F',
      title: 'Canonical Google Docs Merge Template Authoring',
      summary: `Create ${docTemplate} inside 03_Templates with verified <<Merge_Tags>>.`,
      instructions: [
        `Author ${docTemplate} inside 03_Templates using institutional letterhead and plain-text <<Merge_Tags>>.`,
        'Verify every <<Tag>> matches Row 1 spreadsheet column headers character-for-character.',
      ],
    },
    {
      code: 'G',
      title: 'Production Google Apps Script Engine Deployment',
      summary: `Install ${scriptFile} via Extensions → Apps Script.`,
      instructions: [
        `Open Extensions → Apps Script from ${sheetName} and rename the default file to ${scriptFile}.`,
        'Paste the verified script from the AIT Companion Starter Kit and save (Ctrl+S).',
      ],
    },
    {
      code: 'H',
      title: 'CONFIG Calibration & Drive Resource ID Binding',
      summary: 'Replace placeholder Folder, Template, Currency, and Escalation IDs.',
      instructions: [
        'Copy the Output Folder ID and Template Doc ID from their Google Drive URLs.',
        'Update CONFIG constants (including ORG_NAME, CURRENCY_SYMBOL, and ADMIN_EMAIL) at the top of the script.',
      ],
    },
    {
      code: 'I',
      title: 'OAuth Consent Handshake & Least-Privilege Authorization',
      summary: 'Authorize DriveApp, SpreadsheetApp, DocumentApp, and MailApp scopes.',
      instructions: [
        'Run a safe initialization test function once inside the Apps Script editor.',
        'Follow Review Permissions → Advanced → Go to Project (unsafe) → Allow using your /u/0/ profile.',
      ],
    },
    {
      code: 'J',
      title: 'Installable Trigger & Web App Endpoint Binding',
      summary: `Bind ${triggerSpec} cleanly.`,
      instructions: [
        `Navigate to Triggers (alarm icon) and bind ${triggerSpec}.`,
        'If the chapter includes doGet/doPost approval or portal routes, deploy as Web App (Execute as: Me).',
      ],
    },
    {
      code: 'K',
      title: 'AutoCrat Nine-Step Document Merge Configuration',
      summary: 'Automate deterministic PDF certificate, offer, or PO generation.',
      instructions: [
        'Launch Extensions → AutoCrat → Open → New Job inside the Master Sheet.',
        `Select ${docTemplate}, map all <<Merge_Tags>> to sheet columns, output as PDF into 04_Generated_Documents, and set Merge Condition.`,
      ],
    },
    {
      code: 'L',
      title: 'End-to-End Functional Verification & Dry-Run Matrix',
      summary: `Confirm ${idPattern} atomic sequencing and email dispatch.`,
      instructions: [
        'Submit a synthetic test entry and inspect Executions logs in Apps Script for green Completed status.',
        `Confirm generated ID matches ${idPattern}, PDF merges cleanly, and notification emails render accurately.`,
      ],
    },
    {
      code: 'M',
      title: 'Quota Management & Rate-Limit Protection',
      summary: 'Protect daily MailApp limits (100 free Gmail / 1,500 Workspace).',
      instructions: [
        'Check MailApp.getRemainingDailyQuota() inside batch dispatch routines.',
        'Use batch caps (e.g., MAX_EMAILS_PER_RUN = 20) where bulk student or stakeholder notifications occur.',
      ],
    },
    {
      code: 'N',
      title: 'Looker Studio Executive Telemetry Integration',
      summary: 'Connect 02_Databases to visual KPI boards stored in 05_Dashboards.',
      instructions: [
        'Create a new Looker Studio report using Google Sheets as the data connector.',
        'Plot cycle-time averages, status distributions, and SLA compliance scorecards.',
      ],
    },
    {
      code: 'O',
      title: '4-Gate Privacy Shield & Statutory Data Protection',
      summary: 'Enforce NDPA 2023 / GDPR / FERPA / ISO confidentiality.',
      instructions: [
        'Redact all personal identifiers into bracketed synthetic tokens before invoking Gemini AI.',
        'Verify generated PDFs remain inside restricted 04_Generated_Documents subfolders.',
      ],
    },
    {
      code: 'P',
      title: 'Multi-Currency & Jurisdictional Calibration',
      summary: 'Adapt USD ($) baselines to GBP (£), EUR (€), NGN (₦), ZAR (R), or KES (KSh).',
      instructions: [
        'Calibrate Intl.NumberFormat locale and currency codes in CONFIG using Table BM.4.',
        'Align retention schedules and consent clauses with national statutory law.',
      ],
    },
    {
      code: 'Q',
      title: 'Failure Diagnostics & Safeguard Troubleshooting',
      summary: 'Resolve LockService collisions, missing tags, or scanner prefetch errors.',
      instructions: [
        'Confirm LockService.waitLock(10000) wraps all PropertiesService sequence counters.',
        'Check Table BM.5 if Web App links trigger unexpected permission prompts.',
      ],
    },
    {
      code: 'R',
      title: 'Institutional Handover & Continuous PDCA Sign-Off',
      summary: `Operationalise ${chapterLabel} with owner documentation and quarterly audit dates.`,
      instructions: [
        'Record Script Owner, Backup Steward, and Trigger Schedule in the Operations Log.',
        'Schedule a 90-day Deming PDCA audit to benchmark turnaround reductions against Table FM.0A.',
      ],
    },
  ];

  return base.map((item) =>
    specificNotes[item.code]
      ? {
          ...item,
          summary: specificNotes[item.code].summary,
          instructions: specificNotes[item.code].instructions,
        }
      : item
  );
}

function createFourGateShield(exampleRedaction: string, domainLaw: string): PrivacyShieldGate[] {
  return [
    {
      gateNumber: 1,
      gateName: 'Gate 1 — Data Classification & Sensitivity Triage',
      protocolAction:
        'Classify fields into Public, Internal, Confidential, or Restricted PII/PHI before drafting prompts.',
      chapterExample: `Governed under ${domainLaw}; restricted fields never cross external LLM boundaries.`,
    },
    {
      gateNumber: 2,
      gateName: 'Gate 2 — Deterministic Redaction & Tokenisation',
      protocolAction:
        'Strip names, emails, phone numbers, IDs, and unapproved monetary figures into neutral synthetic placeholders.',
      chapterExample: `Mandatory chapter redaction targets: ${exampleRedaction}.`,
    },
    {
      gateNumber: 3,
      gateName: 'Gate 3 — Structured Prompt Execution (Human-Supervised)',
      protocolAction:
        'Submit anonymised context through verified R-T-C-O, C-P-R-O, or R.O.C.E. templates requesting deterministic formatting or JSON.',
      chapterExample: 'Output checked by administrative officer for tone, policy fidelity, and zero hallucinations.',
    },
    {
      gateNumber: 4,
      gateName: 'Gate 4 — Local Rehydration & Immutable Archiving',
      protocolAction:
        'Re-insert real institutional identifiers only inside restricted local Google Docs/Sheets environments.',
      chapterExample: 'Store signed final artifact inside restricted 04_Generated_Documents with audit timestamp.',
    },
  ];
}

export const CHAPTERS_PART_1: ChapterData[] = [
  {
    id: 'ch00',
    chapterNumber: 0,
    part: 1,
    title: 'The Administrative Revolution',
    subtitle: 'Reimagining Administration in the Age of Artificial Intelligence',
    bookPages: 'pp. 2–27',
    pdfPages: 'PDF pp. 22–47',
    sectorDomain: 'Public Registry & Executive Request Administration',
    caseStudyOrg: 'National Institute of Public Administration (NIPA)',
    isoStandards: ['ISO 9001:2015', 'ISO 15489-1', 'NDPA 2023', 'ISO/IEC 42001'],
    maturityTarget: 'Level 3–4 (Integrated Atomic Registry + AI Assistant)',
    starterKitFolder: 'Ch00_Registry_Requests',
    driveRootFolder: '/AIT_Registry_Requests_System/',
    workbookName: 'AIT_Master_Request_Database',
    sheetSchemas: [
      {
        tabName: 'Form Responses 1',
        purpose: 'Canonical registry ledger recording citizen/staff requests, atomic IDs, and AutoCrat merge status.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto Google Forms)' },
          { col: 'B', header: 'Request ID', typeAndValidation: 'String (REF-2027-001 via Apps Script)' },
          { col: 'C', header: 'First Name', typeAndValidation: 'String (Required)' },
          { col: 'D', header: 'Last Name', typeAndValidation: 'String (Required)' },
          { col: 'E', header: 'Email Address', typeAndValidation: 'Email (Regex Validated)' },
          { col: 'F', header: 'Department', typeAndValidation: 'Enum Dropdown (Registry, HR, Finance, ICT, Legal)' },
          { col: 'G', header: 'Request Details', typeAndValidation: 'Long Text (Mandatory)' },
          { col: 'H', header: 'Document Status', typeAndValidation: 'Enum (Ready, Merged, Dispatched)' },
        ],
      },
    ],
    docTemplateName: 'Template_Official_Memorandum',
    docTemplateContent: `INSTITUTIONAL REGISTRY & ADMINISTRATIVE SECRETARIAT
OFFICIAL ACKNOWLEDGEMENT MEMORANDUM

Reference No.: <<Request ID>>
Date Logged: <<Timestamp>>
Department: <<Department>>

TO: <<First Name>> <<Last Name>> (<<Email Address>>)
SUBJECT: Formal Registration of Administrative Request <<Request ID>>

Dear <<First Name>>,

This memorandum confirms that your submission has been formally logged into the AIT Master Request Database under unique reference number <<Request ID>>.

SUMMARY OF REQUEST DETAILS:
<<Request Details>>

Current Processing Status: <<Document Status>>

Please retain reference <<Request ID>> for all subsequent registry enquiries.

Authorised Electronically,
Office of the Registrar / Administrative Secretariat`,
    scriptFilename: 'generateReferenceID.gs',
    scriptDescription:
      'Atomic form-submission handler generating unique REF-YYYY-NNN identifiers and initialising Document Status to Ready.',
    scriptCode: `/**
 * Chapter 0 Production Engine: generateReferenceID.gs
 * Canonical Folder: /AIT_Registry_Requests_System/
 * Trigger: Installable -> From spreadsheet -> On form submit
 */

function generateReferenceID(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Form Responses 1');
    if (!sheet) {
      throw new Error('Sheet "Form Responses 1" not found.');
    }

    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    var existingId = sheet.getRange(row, 2).getValue();
    if (existingId && String(existingId).trim() !== '') {
      return;
    }

    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var seqKey = 'REF_SEQ_' + year;
    var nextSeq = parseInt(props.getProperty(seqKey) || '0', 10) + 1;
    props.setProperty(seqKey, String(nextSeq));

    var paddedSeq = ('000' + nextSeq).slice(-3);
    var referenceId = 'REF-' + year + '-' + paddedSeq;

    // Column B: Request ID | Column H: Document Status
    sheet.getRange(row, 2).setValue(referenceId);
    sheet.getRange(row, 8).setValue('Ready');

    var email = sheet.getRange(row, 5).getValue();
    var firstName = sheet.getRange(row, 3).getValue();
    var dept = sheet.getRange(row, 6).getValue();

    if (email && MailApp.getRemainingDailyQuota() > 5) {
      MailApp.sendEmail({
        to: String(email).trim(),
        subject: 'Request Logged: ' + referenceId + ' [' + dept + ']',
        body:
          'Dear ' + firstName + ',\\n\\n' +
          'Your administrative request has been logged under Reference ID: ' + referenceId + '.\\n' +
          'Assigned Department: ' + dept + '\\n\\n' +
          'Registry Secretariat'
      });
    }
  } finally {
    lock.releaseLock();
  }
}

function addSubmissionDate(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
  sheet.getRange(row, 1).setValue(new Date());
}

function setInitialStatus(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
  sheet.getRange(row, 8).setValue('Ready');
}

/**
 * Escapes literal $ characters so DocumentApp Body.replaceText() never
 * interprets monetary amounts ($5,000) as regex capture groups.
 */
function escapeReplacement_(val) {
  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');
}

/**
 * Enterprise Native Apps Script PDF Fallback (Zero AutoCrat Dependency).
 * Use when corporate Workspace IT policies block third-party Marketplace
 * add-ons such as AutoCrat. Referenced by Chapters 1, 2, 3, 4, and 8.
 */
function generateNativePdfFallback_(
  templateDocId,
  outputFolderId,
  outputPdfName,
  replacements
) {
  var copy = DriveApp.getFileById(templateDocId).makeCopy(
    outputPdfName + '_TMP',
    DriveApp.getFolderById(outputFolderId)
  );
  var doc = DocumentApp.openById(copy.getId());
  var body = doc.getBody();
  Object.keys(replacements || {}).forEach(function (tag) {
    body.replaceText(tag, escapeReplacement_(replacements[tag]));
  });
  doc.saveAndClose();
  var pdfBlob = copy.getAs('application/pdf').setName(outputPdfName + '.pdf');
  var pdfFile = DriveApp.getFolderById(outputFolderId).createFile(pdfBlob);
  copy.setTrashed(true);
  return pdfFile.getUrl();
}`,
    triggerType: 'Installable Trigger: From spreadsheet → On form submit',
    idFormat: 'REF-2027-001',
    learningObjectives: [
      'Redefine modern administration as the disciplined engineering of reliable information systems rather than reactive paper pushing.',
      'Construct the canonical five-folder Google Drive workflow skeleton (/AIT_Registry_Requests_System/).',
      'Deploy LockService-protected Apps Script automation generating deterministic REF-2027-NNN registry numbers.',
      'Implement AutoCrat document merging and the 4-Gate Privacy Shield for zero-leak Gemini prompt execution.',
    ],
    introduction: [
      'Across ministries, universities, hospitals, and corporate secretariats, capable staff spend upwards of 60% of their working week chasing signatures, re-typing data across disconnected spreadsheets, and hunting for misfiled paper folders.',
      'This opening chapter introduces Administrative Information Technology (AIT): a practical, zero-licensing-cost engineering discipline built entirely upon standard Google Workspace tools paired with privacy-shielded generative AI.',
    ],
    conceptualFoundations: [
      {
        heading: 'Core Paradigm Shift: From Paper Handler to Systems Architect',
        points: [
          'Paper-era bureaucracy fails because data enters unstructured, lacks unique atomic identifiers, and lives inside siloed inboxes.',
          'AIT aligns five organisational capabilities: Standardised intake, Digitised ledgers, Automated triggers, Measured dashboards, and Continuous improvement.',
        ],
      },
      {
        heading: 'Zero-Cost Cloud Stack Advantage',
        points: [
          'Replaces expensive legacy ERP licences with Google Forms, Google Sheets, Google Docs, Google Apps Script, AutoCrat, Looker Studio, and Gemini.',
          'Maintains deterministic auditability without external server hosting overhead.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Registry Logbook & Stamp Assignment',
        manualFailure: 'Physical ink numbering prone to duplicates, illegible handwriting, and 3-day filing queues.',
        aitSolution: 'Apps Script LockService atomically writes REF-2027-001 within 2 seconds of Form submission.',
      },
      {
        bottleneck: 'Acknowledgement Memorandum Drafting',
        manualFailure: 'Clerks manually re-type applicant names and details into Word templates.',
        aitSolution: 'AutoCrat merges Column A–H tags into Template_Official_Memorandum PDF automatically.',
      },
    ],
    roiMetrics: [
      { metric: 'Average Request Turnaround', baselineManual: '160 hours (20 working days)', postAitAutomated: '3 minutes', impactDelta: '-99.9% cycle time' },
      { metric: 'Transcription & Numbering Error Rate', baselineManual: '4.0%', postAitAutomated: '0.0%', impactDelta: 'Zero collisions' },
      { metric: 'Direct Annual Operational Savings', baselineManual: 'Paper, printing, overtime & legacy tools', postAitAutomated: '$15,000 USD+/yr saved', impactDelta: '$0 USD software cost' },
      { metric: 'Stakeholder Satisfaction Score', baselineManual: 'Baseline index', postAitAutomated: '+42% documented uplift', impactDelta: 'Verifiable SLA trust' },
    ],
    annualSavingsHeadline: '$15,000 USD+/yr saved · 160 hrs → 3 mins turnaround',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 0 Registry System',
      '/AIT_Registry_Requests_System/',
      'AIT_Master_Request_Database',
      'Template_Official_Memorandum',
      'generateReferenceID.gs',
      'On form submit -> generateReferenceID',
      'REF-2027-001',
      {
        K: {
          summary: 'Bind AutoCrat conditional merge to Column H (Document Status = Ready).',
          instructions: [
            'Map <<Request ID>>, <<First Name>>, <<Last Name>>, <<Department>>, and <<Request Details>>.',
            'Output PDF filename as "<<Request ID>>_Memorandum" inside 04_Generated_Documents.',
          ],
        },
      }
    ),
    aiPrompts: [
      {
        id: 'ch00-p1',
        title: 'Prompt 0.1 — Formal Registry Acknowledgement & Triage Email Drafter',
        framework: 'R-T-C-O',
        useCase: 'Convert terse bullet points into calm, formal British English stakeholder correspondence.',
        redactionTargets: ['[Applicant_A]', '[ID_REDACTED]', '[Dept_Name]'],
        promptText: `ROLE: Act as a Senior Registry Administrator in a public-sector secretariat.
TASK: Draft a concise, formal acknowledgement and status update email in British English.
CONTEXT: Request [ID_REDACTED] submitted by [Applicant_A] regarding departmental clearance has been routed to [Dept_Name] with a 48-hour review SLA.
OUTPUT: Provide Subject Line, 3-paragraph formal body using BLUF (Bottom Line Up Front), and signature block placeholder. Do not invent dates or policy numbers.`,
      },
      {
        id: 'ch00-p2',
        title: 'Prompt 0.2 — Executive Briefing Summary & Action Extractor',
        framework: 'R-T-C-O',
        useCase: 'Condense long unstructured administrative submissions into bulleted action items.',
        redactionTargets: ['[Officer_A]', '[Facility_01]'],
        promptText: `ROLE: Act as an Executive Secretariat Analyst.
TASK: Summarise the anonymised request briefing below into an executive brief.
CONTEXT: [Paste redacted Request Details containing only tokens such as Officer_A and Facility_01].
OUTPUT: Structured Markdown with: (1) One-sentence Core Issue, (2) 3 Bulleted Action Items, (3) Suggested Priority Tier (High/Standard), and (4) Missing Clarification Questions.`,
      },
      {
        id: 'ch00-p3',
        title: 'Prompt 0.3 — Google Sheets Formula Assistant',
        framework: 'R-T-C-O',
        useCase: 'Generate error-free dynamic ARRAYFORMULA and QUERY expressions for Column KPIs.',
        redactionTargets: ['No PII required — pass Sheet header names only'],
        promptText: `ROLE: Act as a Google Workspace Spreadsheet Architect.
TASK: Write a non-volatile Google Sheets QUERY formula to count open requests grouped by Department.
CONTEXT: Tab name is 'Form Responses 1'; Column F holds Department; Column H holds Document Status ('Ready', 'Merged', 'Dispatched').
OUTPUT: Exact copyable Sheets formula plus a 2-sentence explanation of how to adjust row ranges.`,
      },
    ],
    privacyShield: createFourGateShield('[Applicant_A], [ID_REDACTED], [Dept_Name]', 'NDPA 2023 & ISO/IEC 42001'),
    capstoneChallenge:
      'Deploy a complete citizen or student transcript request portal for your faculty or office using the 5-folder skeleton, achieving end-to-end PDF acknowledgement in under 5 minutes.',
    exercises: [
      'Explain why LockService.getScriptLock() is mandatory when two applicants submit a Google Form within the same second.',
      'Modify generateReferenceID.gs to prefix departmental codes (e.g., REG-2027-001 vs FIN-2027-001).',
      'Audit a sample email draft using the 4-Gate Privacy Shield and identify three PII tokens requiring redaction.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: 'Handwritten registry books, unnumbered letters, 20-day turnaround.' },
      { level: 'Level 3 Integrated', descriptor: 'Google Form + Sheet + LockService atomic REF IDs operational.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'AutoCrat PDF dispatch + Looker Studio queue dashboard + R-T-C-O AI drafting.' },
    ],
    keyTakeaways: [
      'Administration is systems architecture: control intake structure first, and downstream automation becomes effortless.',
      'Zero-cost Google Workspace engines compress 20-day registry queues into 3 minutes at 0.0% numbering error.',
      'The 4-Gate Privacy Shield guarantees AI productivity without leaking personal data.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2015). Quality management systems — Requirements (ISO 9001:2015).' },
      { citation: 'International Organization for Standardization. (2016). Information and documentation — Records management (ISO 15489-1:2016).' },
      { citation: 'Federal Republic of Nigeria. (2023). Nigeria Data Protection Act (NDPA) 2023.' },
    ],
    glossary: [
      { term: 'Atomic Reference ID', definition: 'A guaranteed unique identifier generated under an exclusive script lock to prevent race-condition duplicates.' },
      { term: 'AIT 4-Gate Privacy Shield', definition: 'Mandatory pre-LLM workflow: Classify, Redact, Prompt, and Rehydrate Locally.' },
    ],
  },
  {
    id: 'ch01',
    chapterNumber: 1,
    part: 1,
    title: 'Administrative Information Technology',
    subtitle: 'Foundations, Digital Architecture, and Workplace Transformation',
    bookPages: 'pp. 28–50',
    pdfPages: 'PDF pp. 48–70',
    sectorDomain: 'Human Resource Onboarding & Departmental Routing',
    caseStudyOrg: 'Westland University HR Onboarding Division',
    isoStandards: ['ISO 30405:2023', 'ISO 9001:2015', 'NDPA 2023'],
    maturityTarget: 'Level 4 (Automated Cross-Tab Routing + Formatting)',
    starterKitFolder: 'Ch01_Staff_Onboarding',
    driveRootFolder: '/AIT_Staff_Onboarding_System/',
    workbookName: 'DB_Employee_Onboarding',
    sheetSchemas: [
      {
        tabName: 'Form Responses 1',
        purpose: 'Master staff onboarding registry capturing new hire intake, EMP IDs, and resolved Head of Department emails.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto)' },
          { col: 'B', header: 'Employee ID', typeAndValidation: 'String (EMP-2027-001)' },
          { col: 'C', header: 'First Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Last Name', typeAndValidation: 'String' },
          { col: 'E', header: 'Personal Email', typeAndValidation: 'Email' },
          { col: 'F', header: 'Department', typeAndValidation: 'Enum mapped to Department_Directory' },
          { col: 'G', header: 'Job Title', typeAndValidation: 'String' },
          { col: 'H', header: 'Start Date', typeAndValidation: 'Date (YYYY-MM-DD)' },
          { col: 'I', header: 'Status', typeAndValidation: 'Enum (New Hire Provisioned, Docs Merged, Active)' },
          { col: 'J', header: 'Dept Head Email', typeAndValidation: 'Email (Auto-resolved via Script Lookup)' },
        ],
      },
      {
        tabName: 'Department_Directory',
        purpose: 'Relational lookup table mapping organisational departments to their current Head of Department email.',
        columns: [
          { col: 'A', header: 'Department', typeAndValidation: 'Unique Department Name' },
          { col: 'B', header: 'Dept Head Email', typeAndValidation: 'Official Approver Email' },
        ],
      },
    ],
    docTemplateName: 'Template_Staff_Profile',
    docTemplateContent: `WESTLAND INSTITUTIONAL HUMAN RESOURCES DIVISION
OFFICIAL NEW-HIRE ONBOARDING DOSSIER

Employee ID: <<Employee ID>>
Onboarding Status: <<Status>>

STAFF PARTICULARS
Full Name: <<First Name>> <<Last Name>>
Contact Email: <<Personal Email>>
Appointed Role: <<Job Title>>
Assigned Department: <<Department>>
Effective Start Date: <<Start Date>>
Reporting Head of Department: <<Dept Head Email>>

Pre-Deployment Checklist:
[ ] Institutional Email Provisioned
[ ] Biometric / Staff ID Card Issued
[ ] Safeguarding & NDPA Confidentiality Undertaking Signed

Verified by HR Systems Engine`,
    scriptFilename: 'ID_Generator_Service.gs',
    scriptDescription:
      'Generates atomic EMP-YYYY-NNN IDs, resolves Dept Head Email dynamically from Department_Directory, applies status formatting, and notifies the Head of Department.',
    scriptCode: `/**
 * Chapter 1 Production Engine: ID_Generator_Service.gs
 * Workbook: DB_Employee_Onboarding (Tabs: Form Responses 1, Department_Directory)
 * PDF Merge Note: Uses AutoCrat by default; enterprises blocking add-ons can call
 * generateNativePdfFallback_() from Chapter 0 (generateReferenceID.gs).
 */

function generateEmployeeID(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Form Responses 1');
    if (!sheet) throw new Error('Tab "Form Responses 1" missing.');

    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (sheet.getRange(row, 2).getValue()) return;

    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var key = 'EMP_SEQ_' + year;
    var seq = parseInt(props.getProperty(key) || '0', 10) + 1;
    props.setProperty(key, String(seq));

    var empId = 'EMP-' + year + '-' + ('000' + seq).slice(-3);
    var dept = String(sheet.getRange(row, 6).getValue()).trim();
    var firstName = sheet.getRange(row, 3).getValue();
    var lastName = sheet.getRange(row, 4).getValue();
    var jobTitle = sheet.getRange(row, 7).getValue();
    var startDate = sheet.getRange(row, 8).getValue();

    var deptHeadEmail = resolveDeptHeadEmail_(ss, dept);

    sheet.getRange(row, 2).setValue(empId);
    sheet.getRange(row, 9).setValue('New Hire Provisioned');
    sheet.getRange(row, 10).setValue(deptHeadEmail);

    applyOnboardingFormatting_(sheet, row);
    notifyDepartmentHead_(deptHeadEmail, empId, firstName + ' ' + lastName, jobTitle, dept, startDate);
  } finally {
    lock.releaseLock();
  }
}

function resolveDeptHeadEmail_(ss, departmentName) {
  var dir = ss.getSheetByName('Department_Directory');
  if (!dir) return 'hr-admin@institution.org';
  var values = dir.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]).trim().toLowerCase() === departmentName.toLowerCase()) {
      return String(values[i][1]).trim();
    }
  }
  return 'hr-admin@institution.org';
}

function applyOnboardingFormatting_(sheet, row) {
  sheet.getRange(row, 2).setFontWeight('bold').setFontColor('#0F2942');
  sheet.getRange(row, 9).setBackground('#E6F4EA').setFontColor('#137333');
}

function notifyDepartmentHead_(headEmail, empId, fullName, jobTitle, dept, startDate) {
  if (!headEmail || MailApp.getRemainingDailyQuota() < 5) return;
  MailApp.sendEmail({
    to: headEmail,
    subject: 'New Staff Onboarding Notice: ' + empId + ' — ' + fullName,
    body:
      'Dear Head of ' + dept + ',\\n\\n' +
      'A new staff onboarding dossier has been generated.\\n' +
      'Employee ID: ' + empId + '\\n' +
      'Staff Member: ' + fullName + '\\n' +
      'Role: ' + jobTitle + '\\n' +
      'Expected Start Date: ' + startDate + '\\n\\n' +
      'Please prepare departmental induction resources ahead of arrival.'
  });
}`,
    triggerType: 'Installable Trigger: On form submit -> generateEmployeeID',
    idFormat: 'EMP-2027-001',
    learningObjectives: [
      'Apply the 5-component AIT Architectural Model: People → Process → Information → Technology → Governance.',
      'Design relational multi-tab spreadsheets separating transactional records from departmental lookup directories.',
      'Automate cross-tab email routing, conditional formatting, and onboarding dossier merging.',
    ],
    introduction: [
      'A brilliant new hire waiting three weeks for an ID card, office desk, and email credentials experiences organisational dysfunction before writing a single memo.',
      'Chapter 1 operationalises the foundational People → Process → Information → Technology → Governance chain inside an automated staff onboarding architecture.',
    ],
    conceptualFoundations: [
      {
        heading: 'The Five-Layer AIT System Stack',
        points: [
          'People (role ownership) → Process (SOP sequence) → Information (validated attributes) → Technology (Apps Script + AutoCrat) → Governance (RBAC & audit trail).',
          'Separating Department_Directory from Form Responses 1 ensures leadership changes never break hardcoded scripts.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'HR-to-Department Handoff',
        manualFailure: 'Paper onboarding forms wait on physical desks for 18 days; 15% contain misspelled emails or missing grades.',
        aitSolution: 'Script resolves Department_Directory instantaneously and emails the Head of Department inside 4 minutes.',
      },
    ],
    roiMetrics: [
      { metric: 'Onboarding Profile Cycle Time', baselineManual: '18 days', postAitAutomated: '4 minutes', impactDelta: '-99.9% lag' },
      { metric: 'Form Entry Error Rate', baselineManual: '15.0%', postAitAutomated: '0.0%', impactDelta: 'Zero handoff loss' },
      { metric: 'Annual Administrative Cost Savings', baselineManual: 'Manual HR courier & rework', postAitAutomated: '$12,000 USD+/yr saved', impactDelta: '100% digital dossiers' },
    ],
    annualSavingsHeadline: '$12,000 USD+/yr saved · 18 days → 4 mins',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 1 Staff Onboarding',
      '/AIT_Staff_Onboarding_System/',
      'DB_Employee_Onboarding',
      'Template_Staff_Profile',
      'ID_Generator_Service.gs',
      'On form submit -> generateEmployeeID',
      'EMP-2027-001'
    ),
    aiPrompts: [
      {
        id: 'ch01-p1',
        title: 'Prompt 1.1 — R-T-C-O HR Welcome & Induction Email Drafter',
        framework: 'R-T-C-O',
        useCase: 'Generate structured onboarding welcome notices without leaking personal home addresses or salary tiers.',
        redactionTargets: ['[Candidate_A]', '[ID_REDACTED]', '[Grade_Scale_04]'],
        promptText: `ROLE: Act as an Organisational HR Onboarding Coordinator.
TASK: Draft a warm yet formal welcome email outlining Day-1 orientation steps.
CONTEXT: [Candidate_A] joins [Dept_Name] under salary tier [Grade_Scale_04] with dossier reference [ID_REDACTED].
OUTPUT: Formal British English email with a 4-item Day-1 Arrival Checklist.`,
      },
      {
        id: 'ch01-p2',
        title: 'Prompt 1.2 — Administrative Policy Summariser',
        framework: 'R-T-C-O',
        useCase: 'Distil 20-page staff handbooks into 1-page induction guides.',
        redactionTargets: ['Remove any named disciplinary examples prior to pasting'],
        promptText: `ROLE: Act as a Staff Induction Specialist.
TASK: Extract the 7 essential conduct, leave, and data-protection rules from the policy excerpt below for new hires.
CONTEXT: [Paste policy excerpt].
OUTPUT: Clear numbered checklist written at plain institutional reading level.`,
      },
      {
        id: 'ch01-p3',
        title: 'Prompt 1.3 — Dynamic ARRAYFORMULA Assistant',
        framework: 'R-T-C-O',
        useCase: 'Generate automatic Sheet lookup formulas across tabs.',
        redactionTargets: ['Schema headers only — zero PII'],
        promptText: `ROLE: Act as a Google Sheets Formula Specialist.
TASK: Provide an ARRAYFORMULA with VLOOKUP and IFERROR to automatically resolve Department Head Emails in Column J based on Column F.
CONTEXT: Lookup tab is 'Department_Directory'!A2:B50.
OUTPUT: Exact formula to paste in cell J1 (including header label).`,
      },
    ],
    privacyShield: createFourGateShield('[Candidate_A], [ID_REDACTED], [Grade_Scale_04]', 'ISO 30405:2023 & NDPA 2023'),
    capstoneChallenge:
      'Extend DB_Employee_Onboarding with a third tab IT_Asset_Provisioning so ICT automatically receives laptop and institutional email tickets upon form submission.',
    exercises: [
      'Why is storing Dept Head Email inside Department_Directory superior to switch/case hardcoding in Apps Script?',
      'Write a unit check describing what resolveDeptHeadEmail_ returns if a user selects an unlisted department.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: 'Physical personnel files circulating via messenger trays for 18 days.' },
      { level: 'Level 4 Intelligent', descriptor: 'Relational lookup tab + atomic EMP ID + instant PDF dossier + HOD alerts.' },
    ],
    keyTakeaways: [
      'Lookup tabs decouple changing staff rosters from immutable script automation.',
      'Standardised onboarding halves early-tenure administrative friction and stops duplicate personnel records.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2023). Human resource management — Guidelines on recruitment (ISO 30405:2023).' },
      { citation: 'Edeyoe, C. O. (2027). Administrative Information Technology (AIT). AIT Press.' },
    ],
    glossary: [
      { term: 'Relational Lookup Tab', definition: 'A dedicated master directory tab queried dynamically by scripts or VLOOKUP without duplicating contact records.' },
    ],
  },
  {
    id: 'ch02',
    chapterNumber: 2,
    part: 1,
    title: 'Information, Records, Data and Knowledge Management',
    subtitle: 'Digital Archiving, ISO 15489 Lifecycles, and Retention Governance',
    bookPages: 'pp. 51–72',
    pdfPages: 'PDF pp. 71–92',
    sectorDomain: 'Records Governance & Regulatory Archive',
    caseStudyOrg: 'Capital Regulatory Authority',
    isoStandards: ['ISO 15489-1:2016', 'ISO 8000-61', 'NDPA 2023'],
    maturityTarget: 'Level 4 (Time-Driven 30-Day Disposition Monitor)',
    starterKitFolder: 'Ch02_Digital_Archive',
    driveRootFolder: '/AIT_Digital_Archive_System/',
    workbookName: 'Master_Records_Index_Ledger',
    sheetSchemas: [
      {
        tabName: 'Form Responses 1',
        purpose: 'Immutable records inventory tracking archival IDs, statutory retention periods, and automated disposition alerts.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto)' },
          { col: 'B', header: 'Archive ID', typeAndValidation: 'String (ARC-2027-001)' },
          { col: 'C', header: 'Document Title', typeAndValidation: 'String (Standardised Naming)' },
          { col: 'D', header: 'Category', typeAndValidation: 'Enum (Fiscal, HR, Governance, Legal, Operational)' },
          { col: 'E', header: 'Submitter Name', typeAndValidation: 'String' },
          { col: 'F', header: 'Submitter Email', typeAndValidation: 'Email' },
          { col: 'G', header: 'Retention Period', typeAndValidation: 'Enum (1 Year, 3 Years, 5 Years, 7 Years, Permanent)' },
          { col: 'H', header: 'Summary Notes', typeAndValidation: 'Long Text' },
          { col: 'I', header: 'Archive Status', typeAndValidation: 'Enum (Active Archive, Disposition Due, Disposed)' },
          { col: 'J', header: 'Disposition Date', typeAndValidation: 'Date (Calculated automatically)' },
          { col: 'K', header: 'Expiry Notice Status', typeAndValidation: 'String (Unnotified / 30-Day Alert Sent)' },
        ],
      },
    ],
    docTemplateName: '[Template] Official Archival Certificate',
    docTemplateContent: `CAPITAL ARCHIVAL & RECORDS GOVERNANCE OFFICE
OFFICIAL ARCHIVAL INDEXING CERTIFICATE

Archive Reference ID: <<Archive ID>>
Indexing Timestamp: <<Timestamp>>

DOCUMENT SPECIFICATION
Title: <<Document Title>>
Classification Category: <<Category>>
Custodian / Submitter: <<Submitter Name>> (<<Submitter Email>>)
Statutory Retention Schedule: <<Retention Period>>
Calculated Disposition / Review Date: <<Disposition Date>>

Archival Summary:
<<Summary Notes>>

Current Ledger Status: <<Archive Status>>
Certified Under ISO 15489-1:2016 Records Governance Standard`,
    scriptFilename: 'Archive_ID_Generator.gs',
    scriptDescription:
      'Assigns atomic ARC-YYYY-NNN numbers, computes statutory disposition dates, and runs daily 30-day retention expiry warnings.',
    scriptCode: `/**
 * Chapter 2 Production Engine: Archive_ID_Generator.gs
 * Ledger: Master_Records_Index_Ledger (Form Responses 1)
 * PDF Merge Note: Uses AutoCrat by default; enterprises blocking add-ons can call
 * generateNativePdfFallback_() from Chapter 0 (generateReferenceID.gs).
 */

function generateArchiveID(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form Responses 1');
    if (!sheet) throw new Error('Form Responses 1 sheet not found.');

    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (sheet.getRange(row, 2).getValue()) return;

    var archiveId = getNextArchiveSeq_();
    var retentionLabel = String(sheet.getRange(row, 7).getValue()).trim();
    var dispDate = calculateDispositionDate_(new Date(), retentionLabel);

    sheet.getRange(row, 2).setValue(archiveId);
    sheet.getRange(row, 9).setValue('Active Archive');
    sheet.getRange(row, 10).setValue(dispDate);
    sheet.getRange(row, 11).setValue('Monitored');
  } finally {
    lock.releaseLock();
  }
}

function getNextArchiveSeq_() {
  var year = new Date().getFullYear();
  var props = PropertiesService.getScriptProperties();
  var key = 'ARC_SEQ_' + year;
  var seq = parseInt(props.getProperty(key) || '0', 10) + 1;
  props.setProperty(key, String(seq));
  return 'ARC-' + year + '-' + ('000' + seq).slice(-3);
}

function calculateDispositionDate_(baseDate, retentionLabel) {
  if (/permanent/i.test(retentionLabel)) return 'PERMANENT';
  var yearsMatch = retentionLabel.match(/(\\d+)/);
  var years = yearsMatch ? parseInt(yearsMatch[1], 10) : 7;
  var target = new Date(baseDate.getTime());
  target.setFullYear(target.getFullYear() + years);
  return target;
}

/**
 * Trigger: Time-driven -> Day timer -> 08:00 to 09:00
 */
function check30DayRetentionExpiry() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Form Responses 1');
  if (!sheet) return;
  var data = sheet.getDataRange().getValues();
  var now = new Date();
  var thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;

  for (var i = 1; i < data.length; i++) {
    var archiveId = data[i][1];
    var title = data[i][2];
    var submitterEmail = data[i][5];
    var status = data[i][8];
    var dispDate = data[i][9];
    var noticeStatus = data[i][10];

    if (!archiveId || dispDate === 'PERMANENT' || !(dispDate instanceof Date)) continue;
    if (status === 'Disposed' || noticeStatus === '30-Day Alert Sent') continue;

    var diff = dispDate.getTime() - now.getTime();
    if (diff <= thirtyDaysMs) {
      if (submitterEmail && MailApp.getRemainingDailyQuota() > 5) {
        MailApp.sendEmail({
          to: String(submitterEmail).trim(),
          subject: 'Retention Review Notice (30 Days): ' + archiveId,
          body:
            'Archive Record ' + archiveId + ' ("' + title + '") approaches statutory disposition on ' +
            Utilities.formatDate(dispDate, Session.getScriptTimeZone(), 'yyyy-MM-dd') + '.\\n\\n' +
            'Please authorise destruction or archive extension in Master_Records_Index_Ledger.'
        });
      }
      sheet.getRange(i + 1, 9).setValue('Disposition Due');
      sheet.getRange(i + 1, 11).setValue('30-Day Alert Sent');
    }
  }
}`,
    triggerType: 'Form submit (generateArchiveID) + Daily 08:00 Timer (check30DayRetentionExpiry)',
    idFormat: 'ARC-2027-001',
    learningObjectives: [
      'Distinguish Data, Information, Records (evidential immutability), and Knowledge (tacit vs explicit).',
      'Implement the 4-stage ISO 15489-1:2016 Records Lifecycle inside Google Workspace.',
      'Automate retention period calculation and 30-day disposition alerts via time-driven cron scripts.',
    ],
    introduction: [
      'An organisation that cannot retrieve a signed contract within five minutes during a regulatory audit has already lost its compliance posture.',
      'Chapter 2 converts chaotic shared folders into an ISO 15489-aligned digital repository with automated statutory retention dates and proactive 30-day disposition reviews.',
    ],
    conceptualFoundations: [
      {
        heading: 'The DIKW & ISO 15489 Records Lifecycle',
        points: [
          'Creation & Capture → Active Use & Indexing → Inactive Retention Storage → Audited Disposition or Permanent Archive.',
          'Explicit knowledge lives in searchable SOPs and ledgers; tacit knowledge is preserved through structured lessons-learned indexing.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Regulatory Audit Document Retrieval',
        manualFailure: '14-day warehouse searches across damp physical box files; 52% missing compliance metadata.',
        aitSolution: '5-second Drive & Ledger retrieval indexed by ARC-2027-NNN with 100% metadata completeness.',
      },
    ],
    roiMetrics: [
      { metric: 'Record Retrieval Time', baselineManual: '14 days', postAitAutomated: '5 seconds', impactDelta: '-99.9% search lag' },
      { metric: 'Retention Audit Compliance', baselineManual: '52%', postAitAutomated: '100%', impactDelta: 'Zero audit gaps' },
      { metric: 'Annual Archive Savings & Penalties', baselineManual: 'Physical storage + regulatory risk', postAitAutomated: '$18,000 USD/yr saved · $100,000 USD risk avoided', impactDelta: 'ISO 15489 compliant' },
    ],
    annualSavingsHeadline: '$18,000 USD/yr saved + $100,000 USD penalty avoided · 14d → 5s',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 2 Digital Archive',
      '/AIT_Digital_Archive_System/',
      'Master_Records_Index_Ledger',
      '[Template] Official Archival Certificate',
      'Archive_ID_Generator.gs',
      'On form submit + Daily 08:00 Timer (check30DayRetentionExpiry)',
      'ARC-2027-001'
    ),
    aiPrompts: [
      {
        id: 'ch02-p1',
        title: 'Prompt 2.1 — Executive Archival Abstract & Metadata Generator',
        framework: 'R-T-C-O',
        useCase: 'Generate concise archival metadata summaries from redacted contracts or inspection memos.',
        redactionTargets: ['[OFFICER_A]', '[CONTRACT_VAL]', '[FACILITY_A]'],
        promptText: `ROLE: Act as a Certified Records & Information Manager (ISO 15489).
TASK: Produce a 3-sentence archival abstract and 5 search keywords.
CONTEXT: Redacted archival record referencing [OFFICER_A], [FACILITY_A], and valuation token [CONTRACT_VAL].
OUTPUT: Structured summary suitable for Column H (Summary Notes) of Master_Records_Index_Ledger.`,
      },
      {
        id: 'ch02-p2',
        title: 'Prompt 2.2 — Classification & Statutory Retention Advisor',
        framework: 'R-T-C-O',
        useCase: 'Determine whether an administrative record requires 3-year, 7-year, or Permanent archival retention.',
        redactionTargets: ['[ORG_TYPE]', '[DOCUMENT_GENRE]'],
        promptText: `ROLE: Act as a Records Retention Compliance Officer.
TASK: Recommend an archival category and minimum statutory retention tier under public-sector and NDPA data minimisation principles.
CONTEXT: Document genre is [DOCUMENT_GENRE] within [ORG_TYPE].
OUTPUT: Recommended Category, Retention Tier (1/3/5/7 Years or Permanent), and legal rationale in two sentences.`,
      },
      {
        id: 'ch02-p3',
        title: 'Prompt 2.3 — Natural-Language Archive Query Builder',
        framework: 'R-T-C-O',
        useCase: 'Translate plain-English registry requests into Drive search operators and Sheets QUERY strings.',
        redactionTargets: ['Search terms only — zero PII'],
        promptText: `ROLE: Act as a Google Drive & Sheets Search Specialist.
TASK: Convert the user's retrieval request into exact Google Drive search syntax and a Google Sheets QUERY string.
CONTEXT: User needs all Fiscal PDFs indexed in 2027 marked "Disposition Due".
OUTPUT: (1) Exact Drive search bar syntax, (2) Exact Sheets QUERY formula.`,
      },
    ],
    privacyShield: createFourGateShield('[OFFICER_A], [CONTRACT_VAL], [FACILITY_A]', 'ISO 15489-1 & NDPA 2023'),
    capstoneChallenge:
      'Migrate 25 historic departmental PDFs into /AIT_Digital_Archive_System/, index them through the intake form, and verify automated disposition dates.',
    exercises: [
      'Why does NDPA 2023 require automated disposition alerts rather than retaining personal records indefinitely?',
      'Modify calculateDispositionDate_ to support a 6-month temporary permit rule.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: 'Unindexed filing cabinets; 14-day audit retrieval; 52% compliance.' },
      { level: 'Level 4 Intelligent', descriptor: '5-second retrieval + daily cron retention check + archival PDF certificates.' },
    ],
    keyTakeaways: [
      'Data protection laws punish hoarding personal files past their legal purpose; automated disposition protects the institution.',
      'Time-driven Apps Script cron jobs transform spreadsheets from passive logs into proactive compliance sentinels.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2016). Information and documentation — Records management (ISO 15489-1:2016).' },
      { citation: 'International Organization for Standardization. (2018). Data quality — Part 61: Data quality management (ISO 8000-61).' },
    ],
    glossary: [
      { term: 'Disposition Date', definition: 'The scheduled calendar date when an inactive record must be formally reviewed for destruction or permanent transfer.' },
    ],
  },
  {
    id: 'ch03',
    chapterNumber: 3,
    part: 1,
    title: 'Workflow Automation, Administrative Analytics and Artificial Intelligence',
    subtitle: 'Connecting AppSheet, Sheets, Apps Script, Looker Studio & Gemini',
    bookPages: 'pp. 73–93',
    pdfPages: 'PDF pp. 93–113',
    sectorDomain: 'Field Operations & Facilities Task Routing',
    caseStudyOrg: 'Apex Infrastructure Board',
    isoStandards: ['ISO 9001:2015', 'ISO 55001', 'ISO/IEC 42001'],
    maturityTarget: 'Level 4–5 (Four-Engine Ecosystem + Gemini Brain)',
    starterKitFolder: 'Ch03_Operations_Routing',
    driveRootFolder: '/AIT_Operations_Routing_System/',
    workbookName: 'Task_Database',
    sheetSchemas: [
      {
        tabName: 'Master_Tasks',
        purpose: 'Operational ledger fed by AppSheet mobile inspectors and routed by Apps Script.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto)' },
          { col: 'B', header: 'Task ID', typeAndValidation: 'String (TSK-2027-001)' },
          { col: 'C', header: 'Inspector Name', typeAndValidation: 'String' },
          { col: 'D', header: 'Facility Location', typeAndValidation: 'Enum (Block A, Power Plant, Annex, Lab)' },
          { col: 'E', header: 'Category', typeAndValidation: 'Enum (Electrical, Plumbing, Structural, IT)' },
          { col: 'F', header: 'Priority Level', typeAndValidation: 'Enum (Critical, High, Medium, Low)' },
          { col: 'G', header: 'Issue Description', typeAndValidation: 'Long Text' },
          { col: 'H', header: 'Status', typeAndValidation: 'Enum (Open, Dispatched, Resolved)' },
          { col: 'I', header: 'Resolution Notes', typeAndValidation: 'Long Text' },
        ],
      },
    ],
    docTemplateName: 'Task_Inspection_Report_Template',
    docTemplateContent: `APEX OPERATIONS & FACILITIES ENGINEERING DIVISION
FIELD INSPECTION & WORK ORDER BRIEF

Task Reference: <<Task ID>>
Logged At: <<Timestamp>>
Facility Location: <<Facility Location>>
Category: <<Category>> | Priority: <<Priority Level>>

Inspector: <<Inspector Name>>
Fault Description:
<<Issue Description>>

Status: <<Status>>
Resolution Record: <<Resolution Notes>>`,
    scriptFilename: 'processNewTaskSubmission.gs',
    scriptDescription:
      'Processes field inspection submissions, generates atomic TSK-YYYY-NNN IDs, highlights Critical hazards, and dispatches priority alerts.',
    scriptCode: `/**
 * Chapter 3 Production Engine: processNewTaskSubmission.gs
 * Workbook: Task_Database (Tab: Master_Tasks)
 * PDF Merge Note: Uses AutoCrat by default; enterprises blocking add-ons can call
 * generateNativePdfFallback_() from Chapter 0 (generateReferenceID.gs).
 */

var OPS_CONFIG = {
  DEFAULT_DISPATCH_EMAIL: 'facilities-dispatch@institution.org'
};

/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */
function escapeReplacement_(val) {
  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');
}

function getDispatchEmail_() {
  var props = PropertiesService.getScriptProperties();
  return props.getProperty('ENGINEER_DISPATCH_EMAIL') || OPS_CONFIG.DEFAULT_DISPATCH_EMAIL;
}

function processNewTaskSubmission(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    Logger.log('Lock acquisition failed in processNewTaskSubmission: ' + lockErr.toString());
    return;
  }

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Master_Tasks');
    if (!sheet) throw new Error('Master_Tasks tab missing.');

    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (sheet.getRange(row, 2).getValue()) return;

    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var key = 'TSK_SEQ_' + year;
    var seq = parseInt(props.getProperty(key) || '0', 10) + 1;
    props.setProperty(key, String(seq));

    var taskId = 'TSK-' + year + '-' + ('000' + seq).slice(-3);
    var location = sheet.getRange(row, 4).getValue();
    var category = sheet.getRange(row, 5).getValue();
    var priority = String(sheet.getRange(row, 6).getValue()).trim();
    var description = sheet.getRange(row, 7).getValue();

    sheet.getRange(row, 2).setValue(taskId);
    sheet.getRange(row, 8).setValue('Dispatched');

    if (priority === 'Critical' || priority === 'High' || priority === 'Urgent') {
      sheet.getRange(row, 6).setBackground('#FADBD8').setFontColor('#922B21').setFontWeight('bold');
      SpreadsheetApp.flush();
      sendSimpleEmailAlert(taskId, location, category, priority, description);
    } else {
      SpreadsheetApp.flush();
    }
  } catch (err) {
    Logger.log('Execution error in processNewTaskSubmission: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function sendSimpleEmailAlert(taskId, location, category, priority, description) {
  try {
    if (MailApp.getRemainingDailyQuota() < 5) {
      Logger.log('MailApp daily quota low; Urgent alert deferred for ' + taskId);
      return;
    }
    var recipient = getDispatchEmail_();
    MailApp.sendEmail({
      to: recipient,
      subject: '[' + priority.toUpperCase() + ' ALERT] ' + taskId + ' at ' + location,
      body:
        'Automated Field Dispatch Notification\\n\\n' +
        'Task ID: ' + taskId + '\\n' +
        'Location: ' + location + '\\n' +
        'Category: ' + category + '\\n' +
        'Priority: ' + priority + '\\n\\n' +
        'Description:\\n' + description
    });
  } catch (err) {
    Logger.log('Email alert error in sendSimpleEmailAlert: ' + err.toString());
  }
}`,
    triggerType: 'Installable Trigger: On form submit / On change (AppSheet) -> processNewTaskSubmission',
    idFormat: 'TSK-2027-001',
    learningObjectives: [
      'Architect the Four-Engine Ecosystem: AppSheet (Front Door), Google Sheets (Database), Apps Script (Muscle), Looker Studio (Eyes), plus Gemini (Brain).',
      'Build mobile field inspection views and automated Priority Alert routing.',
      'Use Gemini R-T-C-O prompts to translate unstructured fault logs into deterministic IF/THEN SOPs.',
    ],
    introduction: [
      'Field engineers often log faults in WhatsApp groups or clipboards that management never reads until expensive equipment fails catastrophically.',
      'Chapter 3 unifies mobile intake, real-time priority dispatch, and live Looker Studio analytics so faults travel from field site to technician in 30 seconds.',
    ],
    conceptualFoundations: [
      {
        heading: 'The Four-Engine + AI Brain Model',
        points: [
          'Front Door (AppSheet mobile interface) → Database (Google Sheets Master_Tasks) → Muscle (Apps Script routing) → Eyes (Looker Studio KPIs) → Brain (Gemini SOP & summary synthesis).',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Infrastructure Fault Escalation',
        manualFailure: '14-day reporting lag; 32% resolution rate leading to emergency breakdown repairs.',
        aitSolution: '30-second mobile dispatch lag; 97% fault resolution rate saving 468 staff hours per month.',
      },
    ],
    roiMetrics: [
      { metric: 'Field-to-Dispatch Lag', baselineManual: '14 days', postAitAutomated: '30 seconds', impactDelta: '-99.9% lag' },
      { metric: 'Fault Resolution Rate', baselineManual: '32%', postAitAutomated: '97%', impactDelta: '+65 percentage points' },
      { metric: 'Avoided Emergency Repairs & Hours', baselineManual: 'Reactive crisis spend', postAitAutomated: '$50,000 USD avoided · 468 hrs/mo saved', impactDelta: 'Proactive maintenance' },
    ],
    annualSavingsHeadline: '$50,000 USD repairs avoided · 468 hrs/mo saved · 14d → 30s',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 3 Operations Routing',
      '/AIT_Operations_Routing_System/',
      'Task_Database',
      'Task_Inspection_Report_Template',
      'processNewTaskSubmission.gs',
      'On form submit -> processNewTaskSubmission',
      'TSK-2027-001'
    ),
    aiPrompts: [
      {
        id: 'ch03-p1',
        title: 'Prompt 3.1 — Weekly Executive Operations Briefing Drafter',
        framework: 'R-T-C-O',
        useCase: 'Transform raw fault closure logs into board-ready weekly reliability briefings.',
        redactionTargets: ['[Inspector_01]', '[Site_A]', '[COST_REDACTED]'],
        promptText: `ROLE: Act as Director of Operations Planning.
TASK: Write a concise 1-page Executive Operations Reliability Brief.
CONTEXT: Weekly anonymised summary referencing [Site_A], [Inspector_01], and repair estimate [COST_REDACTED].
OUTPUT: Sections for (1) Critical Assets Resolved, (2) Recurring Bottlenecks, (3) Recommended Preventive Actions.`,
      },
      {
        id: 'ch03-p2',
        title: 'Prompt 3.2 — Deterministic IF/THEN SOP Converter',
        framework: 'R-T-C-O',
        useCase: 'Turn narrative engineering guidance into crisp Apps Script routing rules.',
        redactionTargets: ['System categories and rules only'],
        promptText: `ROLE: Act as a Process Automation Architect.
TASK: Convert the operational policy paragraph below into a strict IF / THEN decision table suitable for Apps Script coding.
CONTEXT: [Paste operational escalation rules].
OUTPUT: Table mapping Condition (Priority & Category) -> Target Action -> Notification Recipient -> Escalation Window.`,
      },
      {
        id: 'ch03-p3',
        title: 'Prompt 3.3 — GAS Data Cleansing Generator',
        framework: 'R-T-C-O',
        useCase: 'Generate clean Apps Script functions to normalise inconsistent whitespace and casing.',
        redactionTargets: ['Column names only'],
        promptText: `ROLE: Act as a Google Apps Script Senior Engineer.
TASK: Write a reusable function cleanseDatabaseHeadersAndText() that trims whitespace and applies Title Case to Column D (Facility Location) in Master_Tasks.
CONTEXT: Google Sheet tab 'Master_Tasks', starting row 2.
OUTPUT: Clean ES5/V8 compatible Apps Script function ready to run on demand.`,
      },
    ],
    privacyShield: createFourGateShield('[Inspector_01], [Site_A], [COST_REDACTED]', 'ISO 9001:2015 & ISO/IEC 42001'),
    capstoneChallenge:
      'Deploy an AppSheet mobile app backed by Task_Database featuring two views ("Log Inspection" and "Active Tasks") plus a Looker Studio scorecard page.',
    exercises: [
      'Why does Looker Studio perform better when connected to a clean Master_Tasks tab rather than merged multi-header spreadsheets?',
      'Configure an On change trigger difference vs On form submit when records arrive via AppSheet.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: 'Verbal/WhatsApp fault notes; 14-day reporting lag; 32% closure.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'AppSheet + GAS Priority Alerts + Looker Studio dashboard + AI briefings.' },
    ],
    keyTakeaways: [
      'AppSheet turns spreadsheets into mobile field tools in minutes without writing frontend code.',
      'Real-time visibility reduces catastrophic asset breakdown costs far more than any single repair contract.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2015). Quality management systems (ISO 9001:2015).' },
      { citation: 'International Organization for Standardization. (2023). Artificial intelligence management system (ISO/IEC 42001).' },
    ],
    glossary: [
      { term: 'Four-Engine Ecosystem', definition: 'AppSheet (Intake) + Sheets (Storage) + Apps Script (Automation) + Looker Studio (Telemetry).' },
    ],
  },
  {
    id: 'ch04',
    chapterNumber: 4,
    part: 1,
    title: 'Meetings, Committees, Panels, and Organisational Governance',
    subtitle: 'AGATS Governance Action Tracking, Custom Sidebars & Senate Secretariats',
    bookPages: 'pp. 94–119',
    pdfPages: 'PDF pp. 114–139',
    sectorDomain: 'Executive Governance, Senate & Committee Secretariats',
    caseStudyOrg: 'Crescentia University Senate Secretariat',
    isoStandards: ['ISO 37000:2021', 'ISO 15489-1', 'NDPA 2023'],
    maturityTarget: 'Level 4 (Custom HTML Console Sidebar + Zero-Trust ACLs)',
    starterKitFolder: 'Ch04_Governance_AGATS',
    driveRootFolder: '/AIT_Governance_Action_System/',
    workbookName: 'AGATS_Master_Database',
    sheetSchemas: [
      {
        tabName: 'Action_Tracker',
        purpose: 'Automated Governance Action Tracking System (AGATS) tracking committee motions to verified execution.',
        columns: [
          { col: 'A', header: 'Task ID', typeAndValidation: 'String (ACT-1001)' },
          { col: 'B', header: 'Committee Name', typeAndValidation: 'Enum (Senate, Finance Committee, Appointments Board, Council)' },
          { col: 'C', header: 'Decision / Motion', typeAndValidation: 'Long Text' },
          { col: 'D', header: 'Assigned Officer', typeAndValidation: 'String' },
          { col: 'E', header: 'Officer Email', typeAndValidation: 'Email' },
          { col: 'F', header: 'Target Deadline', typeAndValidation: 'Date' },
          { col: 'G', header: 'Action Status', typeAndValidation: 'Enum (Draft, Dispatched, Completed, Overdue)' },
          { col: 'H', header: 'Generated Doc URL', typeAndValidation: 'URL (Restricted PDF Link)' },
          { col: 'I', header: 'Dispatch Timestamp', typeAndValidation: 'DateTime' },
        ],
      },
    ],
    docTemplateName: 'Template_Action_Letter',
    docTemplateContent: `OFFICE OF THE SECRETARIAT & COUNCIL GOVERNANCE
FORMAL COMMITTEE ACTION DIRECTIVE

Action Reference: <<Task ID>>
Originating Body: <<Committee Name>>
Dispatch Timestamp: <<Dispatch Timestamp>>

TO: <<Assigned Officer>> (<<Officer Email>>)
COMPLETION DEADLINE: <<Target Deadline>>

RESOLUTION / MOTION TEXT:
<<Decision / Motion>>

Please execute the above mandate and update progress prior to <<Target Deadline>>.
Current Status: <<Action Status>>`,
    scriptFilename: 'AGATS_Console.gs',
    scriptDescription:
      'Adds custom Governance menu and pairs AGATS_Console.gs with standalone Sidebar.html via HtmlService; generates atomic ACT-1001 IDs and dispatches PDF action directives.',
    scriptCode: `/**
 * ============================================================================
 * CHAPTER 4: AGATS GOVERNANCE ACTION CONSOLE (BACKEND ENGINE)
 * File: AGATS_Console.gs (Paired with standalone Sidebar.html)
 * Author: Christopher O. Edeyoe (2027 Edition)
 * Note: Already implements native DocumentApp + DriveApp PDF generation;
 * reusable pattern is shared as generateNativePdfFallback_() in Chapter 0.
 * ============================================================================
 */
const TEMPLATE_DOC_ID = "YOUR_ACTION_TEMPLATE_DOC_ID_HERE";
const GENERATED_FOLDER_ID = "YOUR_04_GENERATED_DOCUMENTS_ID_HERE";

/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */
function escapeReplacement_(val) {
  return String(val == null ? "" : val).replace(/\\$/g, "$$$$");
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("AGATS Governance")
    .addItem("Open Action Console", "showSidebar")
    .addSeparator()
    .addItem("Process Selected Row Direct", "processCurrentRow")
    .addToUi();
}

/** Loads standalone Sidebar.html via HtmlService (Full-Stack Apps Script Bridge). */
function showSidebar() {
  const htmlOutput = HtmlService.createHtmlOutputFromFile("Sidebar")
    .setTitle("AGATS Control Console")
    .setWidth(350);
  SpreadsheetApp.getUi().showSidebar(htmlOutput);
}

function getNextSequence_(key, startAt) {
  const props = PropertiesService.getScriptProperties();
  const current = parseInt(props.getProperty(key) || String(startAt - 1), 10);
  const next = current + 1;
  props.setProperty(key, String(next));
  return next;
}

function processCurrentRow() {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
  } catch (e) {
    return { success: false, message: "Another dispatch is currently running. Please retry shortly." };
  }
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Action_Tracker");
    if (!sheet) return { success: false, message: "Sheet 'Action_Tracker' not found." };
    const activeRow = sheet.getActiveCell().getRow();
    if (activeRow < 2) return { success: false, message: "Select a valid data row (Row 2 or higher)." };

    const existingId = String(sheet.getRange(activeRow, 1).getValue() || "").trim();
    const taskId = existingId || ("ACT-" + getNextSequence_("AGATS_TASK_SEQ_2027", 1001));
    const committee = String(sheet.getRange(activeRow, 2).getValue() || "").trim();
    const decision = String(sheet.getRange(activeRow, 3).getValue() || "").trim();
    const officer = String(sheet.getRange(activeRow, 4).getValue() || "").trim();
    const email = String(sheet.getRange(activeRow, 5).getValue() || "").trim();
    const rawDeadline = sheet.getRange(activeRow, 6).getValue();
    const deadline = rawDeadline instanceof Date
      ? Utilities.formatDate(rawDeadline, Session.getScriptTimeZone(), "yyyy-MM-dd")
      : String(rawDeadline || "").trim();
    const status = String(sheet.getRange(activeRow, 7).getValue() || "Pending").trim();

    if (!email || !committee || !decision) {
      return { success: false, message: "Missing Committee Name, Decision, or Officer Email in selected row." };
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return { success: false, message: "Invalid Officer Email address format: " + email };
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return { success: false, message: "Daily email quota exhausted (100/day free Gmail; 1,500/day Workspace)." };
    }

    sheet.getRange(activeRow, 1).setValue(taskId);
    SpreadsheetApp.flush();
    const templateFile = DriveApp.getFileById(TEMPLATE_DOC_ID);
    const outputFolder = GENERATED_FOLDER_ID
      ? DriveApp.getFolderById(GENERATED_FOLDER_ID)
      : DriveApp.getRootFolder();
    const copiedFile = templateFile.makeCopy("Action Mandate - " + taskId + " - " + officer, outputFolder);
    const doc = DocumentApp.openById(copiedFile.getId());
    const body = doc.getBody();
    const dispatchDate = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");

    body.replaceText("<<Dispatch_Date>>", escapeReplacement_(dispatchDate));
    body.replaceText("<<Task_ID>>", escapeReplacement_(taskId));
    body.replaceText("<<Assigned_Officer>>", escapeReplacement_(officer));
    body.replaceText("<<Officer_Email>>", escapeReplacement_(email));
    body.replaceText("<<Committee_Name>>", escapeReplacement_(committee));
    body.replaceText("<<Decision_Motion>>", escapeReplacement_(decision));
    body.replaceText("<<Target_Deadline>>", escapeReplacement_(deadline));
    body.replaceText("<<Action_Status>>", escapeReplacement_(status));
    doc.saveAndClose();

    const pdfBlob = copiedFile.getAs("application/pdf");
    const pdfFile = outputFolder.createFile(pdfBlob).setName("Action Mandate - " + taskId + ".pdf");
    copiedFile.setTrashed(true);

    const pdfUrl = pdfFile.getUrl();
    const timeStamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");
    sheet.getRange(activeRow, 8).setValue(pdfUrl);
    sheet.getRange(activeRow, 9).setValue(timeStamp);
    SpreadsheetApp.flush();

    const emailSubject = "OFFICIAL DIRECTIVE: Action Mandate [" + taskId + "] - " + committee;
    const emailBody = "Dear " + officer + ",\\n\\n" +
      "Please find attached your official Action Mandate Directive (PDF) adopted by " + committee + ".\\n\\n" +
      "Summary Details:\\n- Task Reference: " + taskId + "\\n- Target Deadline: " + deadline + "\\n\\n" +
      "Yours sincerely,\\nGovernance Secretariat";
    GmailApp.sendEmail(email, emailSubject, emailBody, {
      attachments: [pdfFile.getAs(MimeType.PDF)],
      name: "Governance Secretariat Automation"
    });
    return { success: true, message: "Successfully dispatched " + taskId + " to " + email };
  } catch (error) {
    Logger.log("Execution Error in processCurrentRow: " + error.toString());
    return { success: false, message: "Execution Error: " + error.toString() };
  } finally {
    lock.releaseLock();
  }
}`,
    triggerType: 'Custom Menu onOpen + Sidebar Action Console (processCurrentRow)',
    idFormat: 'ACT-1001',
    learningObjectives: [
      'Differentiate the 6 governance bodies (Meetings, Committees, Boards, Senate, Panels, Council) across the 5-phase lifecycle.',
      'Build the Automated Governance Action Tracking System (AGATS) with a custom #0F2942 Apps Script sidebar console.',
      'Implement zero-trust Google Drive confidentiality controls and Gemini automated minute synthesis.',
    ],
    introduction: [
      'Great institutions rarely fail because committees lack ideas; they fail because resolutions evaporate between adjournment and the next sitting.',
      'Chapter 4 engineers AGATS—closing the resolution-to-execution gap with atomic ACT-1001 directives and zero-leak secretariats.',
    ],
    conceptualFoundations: [
      {
        heading: 'Five-Phase Governance Lifecycle & Zero-Trust Drive ACLs',
        points: [
          'Convening & Agenda Pack → Deliberation & Motion Capture → Action Extract → Follow-Through Tracking → Archival Closure.',
          'Zero-Trust Drive security strips inherited link sharing on confidential disciplinary and Senate panel folders.',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'Resolution Follow-Through & Minute Turnaround',
        manualFailure: '19 days to circulate approved decisions; 38% of committee motions left unfulfilled.',
        aitSolution: '24-hour circulation (2 hours for AI draft synthesis); unfulfilled resolutions dropped to 2%.',
      },
    ],
    roiMetrics: [
      { metric: 'Decision Dispatch Turnaround', baselineManual: '19 days', postAitAutomated: '24 hrs (2h AI draft)', impactDelta: '-94.7% delay' },
      { metric: 'Unfulfilled Committee Resolutions', baselineManual: '38%', postAitAutomated: '2%', impactDelta: '98% accountability' },
      { metric: 'Confidentiality Breaches & Savings', baselineManual: 'Repeated paper leaks', postAitAutomated: '0 leaks · $25,000 USD/yr saved', impactDelta: 'Zero-trust ACLs' },
    ],
    annualSavingsHeadline: '$25,000 USD/yr saved · 38% → 2% unfulfilled · 0 leaks',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 4 AGATS Governance',
      '/AIT_Governance_Action_System/',
      'AGATS_Master_Database',
      'Template_Action_Letter',
      'AGATS_Console.gs',
      'onOpen Menu -> showSidebar / processCurrentRow',
      'ACT-1001'
    ),
    aiPrompts: [
      {
        id: 'ch04-p1',
        title: 'Prompt 4.1 — Automated Governance Minute Generation Master Prompt',
        framework: 'R-T-C-O',
        useCase: 'Convert anonymised transcript notes into formal Senate/Committee minutes and Action_Tracker rows.',
        redactionTargets: ['[Panel_Witness_A]', '[ID_REDACTED]', '[SUM_A]'],
        promptText: `ROLE: Act as a Principal University Registrar & Governance Secretary.
TASK: Draft formal Committee Minutes in British English and extract an Action Tracker table.
CONTEXT: Redacted deliberation notes involving [Panel_Witness_A], reference [ID_REDACTED], and financial figure [SUM_A].
OUTPUT: (1) Attendance & Apologies block, (2) Numbered Minuted Resolutions (present passive/past institutional style), (3) Action Table mapping Committee, Decision, Officer Placeholder, Deadline.`,
      },
      {
        id: 'ch04-p2',
        title: 'Prompt 4.2 — Committee Decision & Quorum Audit Check',
        framework: 'R-T-C-O',
        useCase: 'Verify procedural completeness of draft minutes prior to Chair sign-off.',
        redactionTargets: ['Meeting Title & redacted text only'],
        promptText: `ROLE: Act as a Corporate Governance Auditor (ISO 37000).
TASK: Audit the draft minutes below for missing mover/seconder records, vague action deadlines, or unresolved motions.
CONTEXT: [Paste redacted minutes].
OUTPUT: Numbered Governance Exception Checklist.`,
      },
      {
        id: 'ch04-p3',
        title: 'Prompt 4.3 — Pre-Meeting Executive Briefing Pack Condenser',
        framework: 'R-T-C-O',
        useCase: 'Summarise 40-page committee working papers into a 1-page Chair brief.',
        redactionTargets: ['[PROPOSAL_A]', '[SUM_A]'],
        promptText: `ROLE: Act as Chief of Staff to the Council Chair.
TASK: Produce a 250-word Chair Briefing Memo highlighting options, risks, and decision points for [PROPOSAL_A].
CONTEXT: [Paste anonymised working paper].
OUTPUT: BLUF Recommendation, Key Risks, Decision Options.`,
      },
    ],
    privacyShield: createFourGateShield('[Panel_Witness_A], [ID_REDACTED], [SUM_A]', 'ISO 37000:2021 & NDPA 2023'),
    capstoneChallenge:
      'Deploy AGATS_Master_Database with the custom sidebar console and generate three distinct committee action directives inside 04_Generated_Documents.',
    exercises: [
      'Explain why onOpen() simple triggers may create custom menus without OAuth prompts while email dispatch requires user-initiated execution.',
      'How does zero-trust folder isolation prevent a junior clerk from viewing disciplinary panel minutes?',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '19-day minute delays; 38% dropped committee resolutions.' },
      { level: 'Level 4–5 Intelligent', descriptor: 'Sidebar AGATS console + ACT-1001 atomic dispatch + 2-hour AI minute drafting.' },
    ],
    keyTakeaways: [
      'A committee without an action tracker is merely a conversational club.',
      'Combining human secretariats with structured R-T-C-O minute prompts slashes drafting cycles by 90% without sacrificing legal precision.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2021). Governance of organizations — Guidance (ISO 37000:2021).' },
      { citation: 'Edeyoe, C. O. (2027). Administrative Information Technology (AIT). AIT Press.' },
    ],
    glossary: [
      { term: 'AGATS', definition: 'Automated Governance Action Tracking System: a Spreadsheet + Apps Script sidebar engine issuing ACT-NNNN directives.' },
    ],
  },
  {
    id: 'ch05',
    chapterNumber: 5,
    part: 1,
    title: 'Professional Communication and Administrative Writing',
    subtitle: 'BLUF Rhetoric, 4-Tier Classification & Automated Correspondence Web App',
    bookPages: 'pp. 120–145',
    pdfPages: 'PDF pp. 140–165',
    sectorDomain: 'Institutional Correspondence & Security Classification',
    caseStudyOrg: 'Savannah State University Central Registry',
    isoStandards: ['ISO 27001:2022', 'ISO 15489-1', 'FOI Act / NDPA 2023'],
    maturityTarget: 'Level 4–5 (Web App Correspondence Portal + 4-Tier Subfolders)',
    starterKitFolder: 'Ch05_Correspondence_Hub',
    driveRootFolder: '/AIT_Correspondence_Hub_System/',
    workbookName: 'AIT_Correspondence_Register',
    sheetSchemas: [
      {
        tabName: 'Correspondence_Log',
        purpose: 'Central correspondence ledger routing documents into 4 security-tiered Drive subfolders.',
        columns: [
          { col: 'A', header: 'Timestamp', typeAndValidation: 'DateTime (Auto)' },
          { col: 'B', header: 'Reference_Number', typeAndValidation: 'String (AIT/MEMO/2027/0101)' },
          { col: 'C', header: 'Document_Type', typeAndValidation: 'Enum (Circular, Internal Memo, Official Letter, Confidential Report)' },
          { col: 'D', header: 'Sender_Name', typeAndValidation: 'String' },
          { col: 'E', header: 'Recipient_Name', typeAndValidation: 'String' },
          { col: 'F', header: 'Subject_Heading', typeAndValidation: 'String' },
          { col: 'G', header: 'Core_Content', typeAndValidation: 'Long Text (BLUF Structured)' },
          { col: 'H', header: 'Classification', typeAndValidation: 'Enum (Public, Internal, Confidential, Restricted)' },
          { col: 'I', header: 'Action_Required', typeAndValidation: 'String' },
          { col: 'J', header: 'Generated_Doc_URL', typeAndValidation: 'URL' },
          { col: 'K', header: 'Generated_PDF_URL', typeAndValidation: 'URL' },
          { col: 'L', header: 'Status', typeAndValidation: 'Enum (Drafted, Archived & Classified, Dispatched)' },
        ],
      },
    ],
    docTemplateName: 'AIT_Master_Correspondence_Template',
    docTemplateContent: `[SECURITY CLASSIFICATION: <<Classification>>]
REFERENCE: <<Reference_Number>>
DATE: <<Timestamp>>
DOCUMENT GENRE: <<Document_Type>>

FROM: <<Sender_Name>>
TO: <<Recipient_Name>>
SUBJECT: <<Subject_Heading>>

1. EXECUTIVE SUMMARY / MESSAGE (BLUF):
<<Core_Content>>

2. ACTION REQUIRED:
<<Action_Required>>

Archive Status: <<Status>> | Registry Ledger Verified`,
    scriptFilename: 'Digital_Correspondence_Engine.gs',
    scriptDescription:
      'Routes generated documents into 4 classified subfolders (01_Public_Circulars to 04_Confidential_Reports), assigns AIT/MEMO/YYYY/NNNN IDs, and serves an interactive Web App Portal.',
    scriptCode: `/**
 * Chapter 5 Production Engine: Digital_Correspondence_Engine.gs
 * Workbook: AIT_Correspondence_Register (Tab: Correspondence_Log)
 */

var CORR_CONFIG = {
  TEMPLATE_ID: 'REPLACE_WITH_CORRESPONDENCE_TEMPLATE_ID',
  FOLDER_PUBLIC: 'REPLACE_WITH_01_PUBLIC_CIRCULARS_ID',
  FOLDER_INTERNAL: 'REPLACE_WITH_02_INTERNAL_MEMOS_ID',
  FOLDER_OFFICIAL: 'REPLACE_WITH_03_OFFICIAL_CORRESPONDENCE_ID',
  FOLDER_CONFIDENTIAL: 'REPLACE_WITH_04_CONFIDENTIAL_REPORTS_ID'
};

/** Escapes $ symbols so replaceText() never parses currency as capture-group refs. */
function escapeReplacement_(val) {
  return String(val == null ? '' : val).replace(/\\$/g, '$$$$');
}

function resolveDestinationFolder(classification, docType) {
  var props = PropertiesService.getScriptProperties();
  if (classification === 'Restricted' || classification === 'Confidential') {
    return props.getProperty('FOLDER_CONFIDENTIAL') || CORR_CONFIG.FOLDER_CONFIDENTIAL;
  }
  if (classification === 'Public' || docType === 'Circular') {
    return props.getProperty('FOLDER_PUBLIC') || CORR_CONFIG.FOLDER_PUBLIC;
  }
  if (docType === 'Official Letter') {
    return props.getProperty('FOLDER_OFFICIAL') || CORR_CONFIG.FOLDER_OFFICIAL;
  }
  return props.getProperty('FOLDER_INTERNAL') || CORR_CONFIG.FOLDER_INTERNAL;
}

function getNextCorrespondenceSeq_(docType) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var year = new Date().getFullYear();
    var props = PropertiesService.getScriptProperties();
    var key = 'CORR_SEQ_' + year;
    var seq = parseInt(props.getProperty(key) || '100', 10) + 1;
    props.setProperty(key, String(seq));
    var code = docType === 'Circular' ? 'CIRC' : docType === 'Official Letter' ? 'OFFL' : 'MEMO';
    return 'AIT/' + code + '/' + year + '/' + ('0000' + seq).slice(-4);
  } catch (err) {
    Logger.log('Sequence error in getNextCorrespondenceSeq_: ' + err.toString());
    throw err;
  } finally {
    lock.releaseLock();
  }
}

function processCorrespondence(payload) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Correspondence_Log');
    if (!sheet) throw new Error('Correspondence_Log missing.');

    var refNo = getNextCorrespondenceSeq_(payload.docType);
    var now = new Date();
    var folderId = resolveDestinationFolder(payload.classification, payload.docType);

    sheet.appendRow([
      now,
      refNo,
      payload.docType,
      payload.senderName,
      payload.recipientName,
      payload.subject,
      payload.coreContent,
      payload.classification,
      payload.actionRequired,
      '',
      folderId,
      'Archived & Classified'
    ]);
    SpreadsheetApp.flush();

    return { referenceNumber: refNo, targetFolderId: folderId };
  } catch (err) {
    Logger.log('Execution error in processCorrespondence: ' + err.toString());
    throw err;
  }
}

function onGoogleFormSubmit(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Correspondence_Log');
    if (!sheet) return;
    var row = (e && e.range) ? e.range.getRow() : sheet.getLastRow();
    if (sheet.getRange(row, 2).getValue()) return;
    var docType = sheet.getRange(row, 3).getValue();
    var classification = sheet.getRange(row, 8).getValue();
    var refNo = getNextCorrespondenceSeq_(docType);
    sheet.getRange(row, 2).setValue(refNo);
    sheet.getRange(row, 11).setValue(resolveDestinationFolder(classification, docType));
    sheet.getRange(row, 12).setValue('Archived & Classified');
    SpreadsheetApp.flush();
  } catch (err) {
    Logger.log('Form submit error in onGoogleFormSubmit: ' + err.toString());
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return HtmlService.createHtmlOutput(getWebAppHtml()).setTitle('AIT Correspondence Hub');
}

function getWebAppHtml() {
  return '<div style="font-family:sans-serif;max-width:640px;margin:24px auto;padding:24px;border:1px solid #E2E8F0;">' +
    '<h2 style="color:#0F2942;margin-top:0;">AIT Digital Correspondence Hub</h2>' +
    '<p style="color:#475569;font-size:14px;">Submit classified memos, circulars, and executive letters with automated BLUF numbering.</p>' +
    '</div>';
}`,
    triggerType: 'Web App (doGet) + On form submit (onGoogleFormSubmit)',
    idFormat: 'AIT/MEMO/2027/0101',
    learningObjectives: [
      'Master the 9 institutional administrative writing genres using Executive BLUF (Bottom Line Up Front) architecture.',
      'Enforce 4-Tier Security Classification (Public, Internal, Confidential, Restricted) mapped to segregated Drive subfolders.',
      'Apply C-P-R-O prompt engineering for zero-leak administrative drafting.',
    ],
    introduction: [
      'Buried conclusions, vague action requests, and unencrypted confidential attachments cost modern institutions millions in stalled decisions and public scandals.',
      'Chapter 5 embeds Executive BLUF clarity and automatic security subfolder segregation directly inside a Web App correspondence engine.',
    ],
    conceptualFoundations: [
      {
        heading: 'Executive BLUF Architecture & 4-Tier Security Model',
        points: [
          'BLUF places the required decision, deadline, and financial impact in paragraph one before supporting evidence.',
          'Subfolder tiering isolates 01_Public_Circulars from 04_Confidential_Reports automatically via resolveDestinationFolder().',
        ],
      },
    ],
    manualVsDigital: [
      {
        bottleneck: 'University-Wide Circular & Confidential Memo Routing',
        manualFailure: '11-day courier distribution; 14 confidential attachment leaks per quarter.',
        aitSolution: '4-hour digital circular turnaround (-95.4%); zero classification leaks.',
      },
    ],
    roiMetrics: [
      { metric: 'Circular Turnaround Speed', baselineManual: '11 days', postAitAutomated: '4 hours', impactDelta: '-95.4% turnaround' },
      { metric: 'Confidential Document Leaks', baselineManual: '14 leaks / quarter', postAitAutomated: '0 leaks', impactDelta: '100% ACL segregation' },
      { metric: 'Annual Courier & Printing Savings', baselineManual: 'Physical circulars', postAitAutomated: '$30,000 USD+/yr saved', impactDelta: 'Immediate dispatch' },
    ],
    annualSavingsHeadline: '$30,000 USD+/yr saved · 11d → 4 hrs (-95.4%) · 0 leaks',
    buildLabSubsections: createStandardBuildLab(
      'Chapter 5 Correspondence Hub',
      '/AIT_Correspondence_Hub_System/',
      'AIT_Correspondence_Register',
      'AIT_Master_Correspondence_Template',
      'Digital_Correspondence_Engine.gs',
      'Web App doGet + On form submit -> onGoogleFormSubmit',
      'AIT/MEMO/2027/0101',
      {
        B: {
          summary: 'Provision 4 nested classification subfolders inside 04_Generated_Documents.',
          instructions: [
            'Inside 04_Generated_Documents create: 01_Public_Circulars, 02_Internal_Memos_Briefs, 03_Official_Correspondence, and 04_Confidential_Reports.',
            'Assign each subfolder ID to CORR_CONFIG inside Digital_Correspondence_Engine.gs.',
          ],
        },
      }
    ),
    aiPrompts: [
      {
        id: 'ch05-p1',
        title: 'Prompt 5.1 — C-P-R-O BLUF Policy Circular & Memo Transformer',
        framework: 'C-P-R-O',
        useCase: 'Rewrite sprawling bureaucratic drafts into crisp BLUF executive circulars.',
        redactionTargets: ['[Witness_A]', '[ID_REDACTED]', '[$XXX,XXX]'],
        promptText: `CONTEXT: An institutional registry needs to issue an authoritative memo replacing outdated verbose guidance.
PERSONA: Act as Chief Administrative Officer writing in formal British English.
RULES: Place decision and deadline in Paragraph 1 (BLUF). Use zero jargon. Retain [ID_REDACTED] and [$XXX,XXX] placeholders strictly.
OUTPUT: Formal Memorandum formatted with TO, FROM, SUBJECT, BLUF SUMMARY, and MANDATORY ACTION.`,
      },
      {
        id: 'ch05-p2',
        title: 'Prompt 5.2 — Security Classification & Redaction Classifier',
        framework: 'C-P-R-O',
        useCase: 'Assign the correct 4-Tier security banner prior to filing.',
        redactionTargets: ['[Witness_A]', '[ID_REDACTED]'],
        promptText: `CONTEXT: Classifying administrative correspondence into Public, Internal, Confidential, or Restricted before archival storage.
PERSONA: Act as an ISO 27001 Information Security Officer.
RULES: Justify classification strictly by sensitivity of contents; highlight any accidental PII leaks.
OUTPUT: (1) Recommended Classification Tier, (2) Target Drive Subfolder (01–04), (3) Redaction Warning Note.`,
      },
      {
        id: 'ch05-p3',
        title: 'Prompt 5.3 — Sensitive Investigation Show-Cause Letter Drafter',
        framework: 'C-P-R-O',
        useCase: 'Maintain legally defensible neutrality in disciplinary or audit correspondence.',
        redactionTargets: ['[Witness_A]', '[ID_REDACTED]', '[$XXX,XXX]'],
        promptText: `CONTEXT: Formal administrative query letter concerning discrepancy [ID_REDACTED] involving value [$XXX,XXX].
PERSONA: Act as Legal & Registry Counsel ensuring procedural fairness and natural justice.
RULES: Neutral objective tone; zero accusatory adjectives; specify exact 7-day right of reply.
OUTPUT: Structured official letter ready for local rehydration.`,
      },
    ],
    privacyShield: createFourGateShield('[Witness_A], [ID_REDACTED], [$XXX,XXX]', 'ISO 27001:2022 & NDPA 2023'),
    capstoneChallenge:
      'Deploy the Web App correspondence generator connected to all 4 security subfolders and validate that Confidential entries never land inside 01_Public_Circulars.',
    exercises: [
      'Rewrite a 300-word passive institutional memo into a 120-word BLUF memo preserving every statutory deadline.',
      'Trace how resolveDestinationFolder() handles a Circular mistakenly tagged as Restricted.',
    ],
    maturityBenchmark: [
      { level: 'Level 1 Manual', descriptor: '11-day circular circulation; sensitive memos leaked via misaddressed group emails.' },
      { level: 'Level 4–5 Intelligent', descriptor: '4-tier automated subfolder isolation + BLUF Web App + C-P-R-O drafting.' },
    ],
    keyTakeaways: [
      'BLUF rhetoric respects executive cognitive bandwidth and prevents missed deadlines.',
      'Automated classification routing eliminates human error at the Drive folder permission boundary.',
    ],
    references: [
      { citation: 'International Organization for Standardization. (2022). Information security management systems (ISO/IEC 27001:2022).' },
      { citation: 'Edeyoe, C. O. (2027). Administrative Information Technology (AIT). AIT Press.' },
    ],
    glossary: [
      { term: 'BLUF (Bottom Line Up Front)', definition: 'Executive writing architecture placing conclusions, required actions, and deadlines in the opening sentence.' },
    ],
  },
];
