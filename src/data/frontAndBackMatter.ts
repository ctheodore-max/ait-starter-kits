import type { CurrencyPreset, ImplementationStep } from '../types/book.ts';

export const BOOK_METADATA = {
  seriesTitle: 'Administrative Information Technology (AIT) — Zero-Cost Digital Office (Volume 1)',
  title: 'The Zero-Cost Digital Office',
  subtitle: 'Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI Using Free Cloud Tools',
  author: 'Christopher O. Edeyoe',
  edition: '2027 Edition (Complete Chapters 0–10)',
  publisher: 'AIT Press • Formal British English • APA 7th Edition',
  totalBookPages: 'Unified Single-Volume Edition (<= 290 A4 Pages · Chapters 0–10 + Back Matter + End Matter Glossary)',
  canonicalPortalUrl: 'https://ait.com.ng',
  qrPayload: 'AIT-COMPANION-V2027-CH00-CH10',
  roiBenchmarkNote:
    'All financial valuations default to US Dollars (USD $), with parameterised CONFIG calibration across GBP (£), EUR (€), NGN (₦), ZAR (R), KES (KSh), CAD (CA$), and SGD (S$) documented in Back Matter Table BM.4.',
  publisherPromise:
    'Built for real offices, not computer labs: read any 15-minute chapter narrative, scan that chapter’s zero-password QR code to deploy its verified automation without writing code, and eliminate bottlenecks worth $12,000–$200,000 USD per module annually at $0.00 software licence cost.',
  manifestoQuotes: [
    'Administration is not merely about processing documents. Administration is about designing systems.',
    'Technology does not replace administrators; technology empowers administrators.',
    'AI does not replace professional judgement; AI enhances professional judgement.',
  ],
  formalDefinition:
    'Administrative Information Technology (AIT) is the strategic, disciplined design, integration, and governance of zero-cost cloud architectures, deterministic workflow automation, relational data ledgers, and privacy-shielded generative artificial intelligence to transform manual institutional bureaucracy into auditable, accountable, and citizen-centric service delivery.',
  fiveCoreCapabilities: [
    'Standardised — Uniform intake, taxonomy, naming conventions, and atomic reference identifiers.',
    'Digitised — Elimination of physical paper bottlenecks via immutable cloud repositories and forms.',
    'Automated — Event-driven deterministic routing, document merging, and SLA escalation.',
    'Measured — Real-time telemetry dashboards tracking cycle-time compression and compliance.',
    'Continuously Improved — Deming PDCA governance loops and responsible AI insight extraction.',
  ],
};

export const TABLE_FM0_QUICK_START = [
  {
    bottleneck: 'Slow Registry Intake & Unnumbered Memos',
    chapter: 'Chapter 0',
    systemBuilt: 'Registry Request Engine & Memo AutoCrat',
    timeToDeploy: '25 mins',
  },
  {
    bottleneck: 'Delayed Staff Onboarding & Profile Creation',
    chapter: 'Chapter 1',
    systemBuilt: 'Automated Onboarding & Dept Routing Engine',
    timeToDeploy: '35 mins',
  },
  {
    bottleneck: 'Lost Physical Records & Missed Retention Audits',
    chapter: 'Chapter 2',
    systemBuilt: 'ISO 15489 Digital Archive & 30-Day Disposition Monitor',
    timeToDeploy: '40 mins',
  },
  {
    bottleneck: 'Blind Field Maintenance & Delayed Task Escalations',
    chapter: 'Chapter 3',
    systemBuilt: 'Four-Engine Operations Routing (AppSheet + GAS + Looker)',
    timeToDeploy: '45 mins',
  },
  {
    bottleneck: 'Unfulfilled Committee / Senate Resolutions',
    chapter: 'Chapter 4',
    systemBuilt: 'AGATS Governance Action Console & Custom Sidebar',
    timeToDeploy: '50 mins',
  },
  {
    bottleneck: 'Unclassified Circulars & Email Document Leaks',
    chapter: 'Chapter 5',
    systemBuilt: '4-Tier Correspondence Hub & BLUF Web App Portal',
    timeToDeploy: '55 mins',
  },
  {
    bottleneck: 'Manual Leave Approvals & Misplaced Personnel Dossiers',
    chapter: 'Chapter 6',
    systemBuilt: 'Bot-Immune HR Leave Approval Portal & 30-Day Monitor',
    timeToDeploy: '60 mins',
  },
  {
    bottleneck: 'Backlogged Admissions Processing & Low Enrolment Yield',
    chapter: 'Chapter 7',
    systemBuilt: 'Batch-Throttled Admissions Offer & Quota Guard Engine',
    timeToDeploy: '60 mins',
  },
  {
    bottleneck: 'Untracked Service Tickets & Breached SLA Targets',
    chapter: 'Chapter 8',
    systemBuilt: 'PDCA Service Desk SLA Timer & Sentiment Classifier',
    timeToDeploy: '55 mins',
  },
  {
    bottleneck: 'Maverick Procurement Spend & Split-Requisition Fraud',
    chapter: 'Chapter 9',
    systemBuilt: '3-Tier Budget Ledger Lock & Purchase Order Control',
    timeToDeploy: '75 mins',
  },
  {
    bottleneck: 'Slow IRB Grant Triage & Paper Patient/Inclusion Forms',
    chapter: 'Chapter 10',
    systemBuilt: 'Weighted Risk Grant & Clinical Inclusion Engine',
    timeToDeploy: '70 mins',
  },
];

export const TABLE_FM0A_ROI_PORTFOLIO = [
  {
    chapter: 'Ch. 0',
    caseInstitution: 'National Institute of Public Administration',
    baseline: '160 hrs turnaround · 4.0% errors',
    afterAit: '3 mins turnaround · 0.0% errors',
    savings: '$15,000+ USD/yr saved · +42% CSAT',
  },
  {
    chapter: 'Ch. 1',
    caseInstitution: 'Westland University HR Onboarding',
    baseline: '18 days onboarding · 15% form error',
    afterAit: '4 mins profile dispatch · 0% error',
    savings: '$12,000+ USD/yr saved at $0.00 licence cost',
  },
  {
    chapter: 'Ch. 2',
    caseInstitution: 'Capital Regulatory Authority Archive',
    baseline: '14 days retrieval · 52% compliance',
    afterAit: '5 secs retrieval · 100% compliance',
    savings: '$18,000 USD/yr saved · $100,000 USD penalty avoided',
  },
  {
    chapter: 'Ch. 3',
    caseInstitution: 'Apex Infrastructure Board',
    baseline: '14 days lag · 32% fault resolution',
    afterAit: '30 secs lag · 97% fault resolution',
    savings: '$50,000 USD repairs avoided · 468 hrs/mo saved',
  },
  {
    chapter: 'Ch. 4',
    caseInstitution: 'Crescentia University Senate Secretariat',
    baseline: '19 days resolution · 38% unfulfilled',
    afterAit: '24 hrs (2h AI draft) · 2% unfulfilled',
    savings: '$25,000+ USD/yr saved · 0 leaks',
  },
  {
    chapter: 'Ch. 5',
    caseInstitution: 'Savannah State University Registry',
    baseline: '11 days circulars · 14 leaks/qtr',
    afterAit: '4 hrs circulars (-95.4%) · 0 leaks',
    savings: '$30,000+ USD/yr printing & courier saved',
  },
  {
    chapter: 'Ch. 6',
    caseInstitution: 'Federal Technical College HR Division',
    baseline: '18 days leave · 312 lost files/yr',
    afterAit: '4 hrs (-96.3%) · 0 misplaced files',
    savings: '$20,000+ USD/yr saved · 120k sheets saved',
  },
  {
    chapter: 'Ch. 7',
    caseInstitution: 'St. Jude University College Admissions',
    baseline: '42 days decision · 38% yield',
    afterAit: '3 days (<5m auto) · 72% yield',
    savings: '$120,000+ USD/yr tuition yield & admin saved',
  },
  {
    chapter: 'Ch. 8',
    caseInstitution: 'Meridian Health Authority Service Desk',
    baseline: '28.4 days SLA · 61.8% compliance',
    afterAit: '2.4 days (-91.5%) · 96.5% SLA',
    savings: '$40,000+ USD/yr saved · CSAT 2.1 → 4.7/5.0',
  },
  {
    chapter: 'Ch. 9',
    caseInstitution: 'Horizon State Polytechnic Procurement',
    baseline: '22 days PO · $200,000 USD maverick spend',
    afterAit: '1.5 days (-93.2%) · $0.00 maverick spend',
    savings: '$45,000+ USD/yr overhead saved · Clean audit',
  },
  {
    chapter: 'Ch. 10',
    caseInstitution: 'St. Elizabeth Academic Health & Research',
    baseline: '60 days IRB · 15% grant freeze rate',
    afterAit: '8 days IRB · 0.8% grant freeze rate',
    savings: '$35,000+ USD/yr (1,400 hrs) across $29M USD portfolio',
  },
];

export const TABLE_FM2_TWELVE_PILLARS = [
  { group: 'Organisational Core', number: '01', pillar: 'Administration', focus: 'Structural stewardship of institutional memory, workflows, and service delivery.' },
  { group: 'Organisational Core', number: '02', pillar: 'Management', focus: 'Resource allocation, SLA accountability, and operational throughput.' },
  { group: 'Organisational Core', number: '03', pillar: 'Information', focus: 'Transforming raw intake into verifiable institutional records.' },
  { group: 'Organisational Core', number: '04', pillar: 'People', focus: 'Digital literacy, role clarity, and human-in-the-loop empowerment.' },
  { group: 'Systems & Execution', number: '05', pillar: 'Processes', focus: 'Standardised SOPs with deterministic IF/THEN routing rules.' },
  { group: 'Systems & Execution', number: '06', pillar: 'Technology', focus: 'Zero-cost Google Workspace cloud stack (Forms, Sheets, Docs, Apps Script, Looker).' },
  { group: 'Systems & Execution', number: '07', pillar: 'Data', focus: 'Normalised schemas, atomic IDs, data validation, and protected audit columns.' },
  { group: 'Systems & Execution', number: '08', pillar: 'Governance', focus: 'Zero-trust RBAC, NDPA 2023 compliance, and ISO-aligned retention.' },
  { group: 'Intelligence & Value', number: '09', pillar: 'Automation', focus: 'LockService atomic IDs, AutoCrat document generation, and timed triggers.' },
  { group: 'Intelligence & Value', number: '10', pillar: 'Artificial Intelligence', focus: '4-Gate Privacy-Shielded Gemini prompts (R-T-C-O, C-P-R-O, R.O.C.E.).' },
  { group: 'Intelligence & Value', number: '11', pillar: 'Continuous Improvement', focus: 'Deming PDCA telemetry loops and SLA root-cause diagnostics.' },
  { group: 'Intelligence & Value', number: '12', pillar: 'Organisational Excellence', focus: 'Measurable cycle-time compression (86.7%–99.9%) and public trust.' },
];

export const TABLE_FM3_MATURITY_MODEL = [
  {
    level: 'Level 1 — Manual',
    characteristics: 'Physical paper folders, ad-hoc emails, unnumbered memos, single-point knowledge silos.',
    controlPosture: 'Reactive · High error and dossier loss rate (15%+).',
  },
  {
    level: 'Level 2 — Digitised',
    characteristics: 'Cloud storage adopted (Google Drive), basic PDFs and static spreadsheets, manual email attachments.',
    controlPosture: 'File-centric · No atomic IDs or schema validation.',
  },
  {
    level: 'Level 3 — Integrated',
    characteristics: 'Structured Forms linked to normal-form Sheets, canonical 5-folder skeleton, automated LockService IDs.',
    controlPosture: 'Process-centric · Deterministic state tracking.',
  },
  {
    level: 'Level 4 — Intelligent',
    characteristics: 'AutoCrat PDF merging, bot-immune doGet→doPost Web Apps, 30-day cron escalations, Looker telemetry.',
    controlPosture: 'Auditable · 90%+ cycle-time compression & zero-trust RBAC.',
  },
  {
    level: 'Level 5 — AI-Powered',
    characteristics: '4-Gate Privacy-Shielded Gemini decision support, JSON classification, PDCA continuous optimisation.',
    controlPosture: 'Predictive & Responsible · Full ISO 42001 / NDPA alignment.',
  },
];

export const TABLE_FM5_REPOSITORY_INDEX = [
  { folder: 'Ch00_Registry_Requests', chapter: 'Ch. 0', script: 'generateReferenceID.gs', template: 'Template_Official_Memorandum', sheet: 'AIT_Master_Request_Database', idFormat: 'REF-2027-001' },
  { folder: 'Ch01_Staff_Onboarding', chapter: 'Ch. 1', script: 'ID_Generator_Service.gs', template: 'Template_Staff_Profile', sheet: 'DB_Employee_Onboarding', idFormat: 'EMP-2027-001' },
  { folder: 'Ch02_Digital_Archive', chapter: 'Ch. 2', script: 'Archive_ID_Generator.gs', template: '[Template] Official Archival Certificate', sheet: 'Master_Records_Index_Ledger', idFormat: 'ARC-2027-001' },
  { folder: 'Ch03_Operations_Routing', chapter: 'Ch. 3', script: 'processNewTaskSubmission.gs', template: 'Task_Inspection_Report_Template', sheet: 'Task_Database (Master_Tasks)', idFormat: 'TSK-2027-001' },
  { folder: 'Ch04_Governance_AGATS', chapter: 'Ch. 4', script: 'AGATS_Console.gs + Sidebar.html', template: 'Template_Action_Letter', sheet: 'AGATS_Master_Database', idFormat: 'ACT-1001' },
  { folder: 'Ch05_Correspondence_Hub', chapter: 'Ch. 5', script: 'Digital_Correspondence_Engine.gs', template: 'AIT_Master_Correspondence_Template', sheet: 'AIT_Correspondence_Register', idFormat: 'AIT/MEMO/2027/0101' },
  { folder: 'Ch06_HR_Leave_Lifecycle', chapter: 'Ch. 6', script: 'Leave_Approval_Engine.gs', template: 'Template_Formal_Leave_Approval_Letter', sheet: 'HR_Leave_Master_Registry', idFormat: 'LV-0001001' },
  { folder: 'Ch07_Admissions_Portal', chapter: 'Ch. 7', script: 'Admissions_Offer_Engine.gs', template: 'Template_Admission_Offer_Letter_2027', sheet: 'Master_Admissions_Register', idFormat: 'APP-2027-1000' },
  { folder: 'Ch08_Service_Desk_SLA', chapter: 'Ch. 8', script: 'Service_Desk_SLA_Engine.gs', template: 'Service_Ticket_Closure_Template', sheet: 'Service_Desk_Master_Log', idFormat: 'TCK-2027-0001' },
  { folder: 'Ch09_Procurement_Control', chapter: 'Ch. 9', script: 'Procurement_Fiscal_Engine.gs', template: 'Purchase_Order_Template', sheet: 'Procurement_Master_Register', idFormat: 'REQ-2027-0001 / PO-2027-00001' },
  { folder: 'Ch10_Clinical_Inclusion', chapter: 'Ch. 10', script: 'Clinical_Grant_Inclusion_Engine.gs', template: 'Grant_And_Accommodation_Approval_Template', sheet: 'Master_Admin_Tracker', idFormat: 'GRT-2027-0001 / ACC-2027-0001' },
];

export const CURRENCY_PRESETS: CurrencyPreset[] = [
  {
    id: 'usd',
    countryOrRegion: 'United States / Global Default',
    currencyCode: 'USD',
    currencySymbol: '$',
    localeString: 'en-US',
    statutoryFramework: 'FERPA, HIPAA Privacy Rule, ADA Title II/III, SOX Section 404',
    sampleThreshold: 'Tier 1 ≤ $5,000 · Tier 2 ≤ $25,000',
  },
  {
    id: 'gbp',
    countryOrRegion: 'United Kingdom',
    currencyCode: 'GBP',
    currencySymbol: '£',
    localeString: 'en-GB',
    statutoryFramework: 'UK GDPR, Data Protection Act 2018, Equality Act 2010, Procurement Act 2023',
    sampleThreshold: 'Tier 1 ≤ £5,000 · Tier 2 ≤ £25,000',
  },
  {
    id: 'eur',
    countryOrRegion: 'European Union',
    currencyCode: 'EUR',
    currencySymbol: '€',
    localeString: 'en-IE',
    statutoryFramework: 'EU GDPR (2016/679), EU AI Act (2024/1689), European Accessibility Act',
    sampleThreshold: 'Tier 1 ≤ €5,000 · Tier 2 ≤ €30,000',
  },
  {
    id: 'ngn',
    countryOrRegion: 'Nigeria',
    currencyCode: 'NGN',
    currencySymbol: '₦',
    localeString: 'en-NG',
    statutoryFramework: 'NDPA 2023, Public Procurement Act 2007, FOI Act 2011',
    sampleThreshold: 'Tier 1 ≤ ₦1,000,000 · Tier 2 ≤ ₦5,000,000',
  },
  {
    id: 'zar',
    countryOrRegion: 'South Africa',
    currencyCode: 'ZAR',
    currencySymbol: 'R',
    localeString: 'en-ZA',
    statutoryFramework: 'POPIA Act 4 of 2013, PFMA, PAIA',
    sampleThreshold: 'Tier 1 ≤ R50,000 · Tier 2 ≤ R250,000',
  },
  {
    id: 'kes',
    countryOrRegion: 'Kenya',
    currencyCode: 'KES',
    currencySymbol: 'KSh',
    localeString: 'en-KE',
    statutoryFramework: 'Data Protection Act 2019, PPADA 2015',
    sampleThreshold: 'Tier 1 ≤ KSh 250,000 · Tier 2 ≤ KSh 1,500,000',
  },
  {
    id: 'cad',
    countryOrRegion: 'Canada',
    currencyCode: 'CAD',
    currencySymbol: 'CA$',
    localeString: 'en-CA',
    statutoryFramework: 'PIPEDA, Accessible Canada Act (ACA), Financial Administration Act',
    sampleThreshold: 'Tier 1 ≤ CA$5,000 · Tier 2 ≤ CA$25,000',
  },
  {
    id: 'sgd',
    countryOrRegion: 'Singapore',
    currencyCode: 'SGD',
    currencySymbol: 'S$',
    localeString: 'en-SG',
    statutoryFramework: 'PDPA 2012, Government Instruction Manuals (IM)',
    sampleThreshold: 'Tier 1 ≤ S$5,000 · Tier 2 ≤ S$30,000',
  },
];

export const IMPLEMENTATION_STEPS: ImplementationStep[] = [
  {
    id: 'step-a',
    phase: 'Pre-Flight Isolation',
    stepNumber: 'Step A',
    title: 'Establish the Dedicated Browser Profile Rule',
    estimatedMinutes: '2 mins',
    beginnerWhyItMatters:
      'Think of this like keeping one set of office keys separate from your house keys. If Chrome is signed into both personal and work Gmail accounts at the same time, Google blocks Apps Script add-ons from opening.',
    whatSuccessLooksLike:
      'You see a clean browser window whose Drive URL begins with https://drive.google.com/drive/u/0/ (never /u/1/ or /u/2/).',
    criticalRule: 'CRITICAL: Never open Apps Script or AutoCrat in a multi-account browser session.',
    description:
      'Google Apps Script and Workspace Add-ons bind permissions to account index 0 (/u/0/). When personal @gmail.com and institutional Google Workspace accounts share a Chrome window, Web Apps and AutoCrat fail silently with "Sorry, unable to open the file at this time" or DriveApp authorization loops.',
    checklistItems: [
      'Click your profile picture at the top-right of Google Chrome -> Add -> Sign into ONLY ONE Google account.',
      'Open Google Drive and confirm the web address reads /u/0/ across Drive, Sheets, and Apps Script.',
      'Pin or bookmark this profile exclusively for building and running your AIT workflows.',
    ],
    troubleshootingTip:
      'If you see "Sorry, unable to open the file at this time" or "ScriptError: Authorization is required", close all incognito/multi-login tabs and open the URL in a clean /u/0/ profile.',
  },
  {
    id: 'step-1',
    phase: 'Cloud Architecture',
    stepNumber: 'Step 1',
    title: 'Provision the Canonical 5-Folder Drive Skeleton',
    estimatedMinutes: '4 mins',
    beginnerWhyItMatters:
      'Organised folders prevent accidental leaks. Forms stay in Folder 1, live databases in Folder 2, blank templates in Folder 3, private finished PDFs in Folder 4, and management charts in Folder 5.',
    whatSuccessLooksLike:
      'Inside Google Drive, you see one main chapter folder holding 5 neatly numbered subfolders (01_Forms through 05_Dashboards).',
    criticalRule: 'Mirror the exact chapter root folder structure so Folder IDs stay immutable.',
    description:
      'Every AIT module isolates intake forms, master databases, merge templates, generated PDF outputs, and executive telemetry inside a strict five-folder Google Drive hierarchy.',
    checklistItems: [
      'In Google Drive, click + New -> New folder and name it for your chapter (e.g., /AIT_Registry_Requests_System/).',
      'Open that folder and create five subfolders: 01_Forms, 02_Databases, 03_Templates, 04_Generated_Documents, and 05_Dashboards.',
      'For Chapter 5 Correspondence Hub only, create 4 classification subfolders inside 04_Generated_Documents (01_Public_Circulars to 04_Confidential_Reports).',
      'Right-click 04_Generated_Documents -> Share -> confirm General access is set to "Restricted" so generated letters never leak publicly.',
    ],
    troubleshootingTip:
      'Never share parent folders with "Anyone with the link can Edit". Grant Editor rights only to the service account or script owner.',
  },
  {
    id: 'step-2',
    phase: 'Data Layer',
    stepNumber: 'Step 2',
    title: 'Create Master Spreadsheets & Import Starter Schemas',
    estimatedMinutes: '5 mins',
    beginnerWhyItMatters:
      'The CSV files inside your Starter Kit ZIP already contain the exact column headings the automation expects. Importing the CSV saves you from typing 10–17 headers by hand and prevents spelling typos.',
    whatSuccessLooksLike:
      'Row 1 of your Google Sheet shows exact clean headers matching the chapter schema, with Row 1 frozen so headings stay visible as you scroll.',
    criticalRule: 'Import exact Row 1 column headers from the Starter Kit CSV files—do not rename columns.',
    description:
      'Each engine locates columns programmatically or maps AutoCrat <<Merge_Tags>> directly against Row 1 headers. Multi-tab workbooks (Chapters 1, 8, 9, 10) require exact tab spelling.',
    checklistItems: [
      'Open 02_Databases -> click + New -> Google Sheets and name it cleanly per Table FM.5 (e.g., HR_Leave_Master_Registry).',
      'CSV Option A (Upload): Click File -> Import -> Upload -> select the matching chapter CSV file -> choose "Replace current sheet".',
      'CSV Option B (Fast Beginner Paste): Tap "Copy Row 1 Headers" in the portal -> paste into Cell A1 -> click Data -> Split text to columns (choose Detect automatically, Comma, Semicolon, or Custom).',
      'Create any secondary tabs listed in the chapter schema (e.g., Department_Directory in Ch. 1; Budget_Ledger & Vendor_Master in Ch. 9).',
      'Highlight Row 1 -> click View -> Freeze -> 1 row; then lock ID and Status columns via Data -> Protect sheets and ranges.',
    ],
    troubleshootingTip:
      'Row 1 headers must never contain trailing spaces. Using Copy Row 1 Headers + Split text to columns (Detect automatically, Comma, Semicolon, or Custom) avoids AutoCrat unmapped-tag typos across regional Google Sheets locales.',
  },
  {
    id: 'step-3',
    phase: 'Intake & Templates',
    stepNumber: 'Step 3',
    title: 'Connect Google Forms & Build Google Docs Merge Templates',
    estimatedMinutes: '6 mins',
    beginnerWhyItMatters:
      'Think of <<First Name>> inside Google Docs like a mail-merge blank line: AutoCrat automatically replaces every <<Tag>> with real answers from your Google Sheet and turns it into an official PDF letter.',
    whatSuccessLooksLike:
      'Your Google Form sends test responses straight into your Sheet, and your Template Google Doc inside 03_Templates displays plain-text <<Merge_Tags>> matching Row 1.',
    criticalRule: 'Ensure every <<Merge_Tag>> in Google Docs matches Row 1 Sheet headers character-for-character.',
    description:
      'Configure intake forms inside 01_Forms linked directly to your Master Sheet, and place the chapter Google Docs template inside 03_Templates.',
    checklistItems: [
      'Open 01_Forms -> create a Google Form matching the Sheet questions -> click Responses -> Link to Sheets -> Select existing spreadsheet.',
      'Open 03_Templates -> create a Google Doc -> copy-paste the Starter Kit .txt template text cleanly.',
      'Look at your browser URL while viewing the Template Doc and copy the long Template ID sitting between /d/ and /edit.',
      'Verify official letterhead, classification banners, and signature blocks match institutional standards.',
    ],
    troubleshootingTip:
      'If AutoCrat skips a <<Tag>>, check for smart quotes or accidental bold formatting mid-tag in Google Docs; retype the tag as plain text.',
  },
  {
    id: 'step-4',
    phase: 'Automation Engine',
    stepNumber: 'Step 4',
    title: 'Paste & Authorise the Pre-Built Apps Script Engine (Zero Coding)',
    estimatedMinutes: '5 mins',
    beginnerWhyItMatters:
      'You never have to write code from scratch or copy broken lines out of a PDF. Just open the calibrated .gs file from the Starter Kit Explorer, copy the whole file in one click, paste, and press Save.',
    whatSuccessLooksLike:
      'Google shows a yellow banner "Authorization required" once; after clicking Advanced -> Allow, the execution log prints green "Completed" with zero errors.',
    criticalRule: 'Update the CONFIG object (Folder IDs, Template ID, Currency Symbol, Approver Emails) before saving.',
    description:
      'Open Extensions → Apps Script from your Master Google Sheet, paste the chapter .gs file from the Starter Kit, and run the authorization handshake.',
    checklistItems: [
      'Inside your Master Sheet, click Extensions -> Apps Script -> rename Code.gs to the exact chapter script name.',
      'Download or copy the calibrated .gs code from the Starter Kit Explorer (never from a PDF!) and paste over all existing text.',
      'Paste your Output Folder ID, Template ID, and email addresses into the CONFIG section at the very top of the file and click Save (floppy disk icon).',
      'Click Run once -> click Review permissions -> select your /u/0/ account -> click Advanced -> Go to Project (unsafe) -> Allow.',
    ],
    troubleshootingTip:
      'Why does Google say "(unsafe)"? Because YOU created the private script yourself rather than buying it from Google Marketplace. Clicking Advanced -> Allow is safe and standard for private organisation tools.',
  },
  {
    id: 'step-5',
    phase: 'Triggers & Web Apps',
    stepNumber: 'Step 5',
    title: 'Switch On Automatic Triggers, Web Apps & AutoCrat PDF Merging',
    estimatedMinutes: '5 mins',
    beginnerWhyItMatters:
      'Triggers are like alarm clocks telling your script when to wake up—for instance, "wake up whenever someone submits the form" or "wake up every morning at 8 AM to check deadlines."',
    whatSuccessLooksLike:
      'Your Triggers page shows an active "On form submit" rule, and AutoCrat runs smoothly to place a crisp PDF inside 04_Generated_Documents.',
    criticalRule: 'Always deploy Chapter 5, 6, and 9 Web Apps as "Execute as: Me" with CSRF/one-time TOKEN_ validation.',
    description:
      'Connect form submission events, daily SLA/expiry cron monitors, AutoCrat PDF generation, and bot-immune doGet→doPost approval portals.',
    checklistItems: [
      'In Apps Script left menu, click Triggers (alarm clock icon) -> + Add Trigger -> Event source: From spreadsheet -> Event type: On form submit -> Save.',
      'If your chapter uses daily checks (Ch. 2, 6, 8, 9, 10), add a second trigger: Time-driven -> Day timer -> 8am to 9am.',
      'For Web Apps (Ch. 5, 6, 9): click Deploy -> New deployment -> Web app -> Execute as: Me -> copy the Web App URL back into CONFIG.',
      'Inside Sheets, click Extensions -> AutoCrat -> Launch -> New Job -> pick your Template Doc -> map tags -> set Output folder to 04_Generated_Documents.',
    ],
    troubleshootingTip:
      'Never use simple triggers for MailApp or DriveApp—only Installable Triggers carry OAuth scopes to send emails and generate PDFs.',
  },
  {
    id: 'step-6',
    phase: 'Governance & Verification',
    stepNumber: 'Step 6',
    title: 'Run a 1-Minute Dry-Run Test & Apply the 4-Gate AI Privacy Shield',
    estimatedMinutes: '3 mins',
    beginnerWhyItMatters:
      'Before inviting real staff or citizens, send one synthetic test record yourself to watch the ID generate, PDF appear, and confirmation email arrive cleanly.',
    whatSuccessLooksLike:
      'A sample test row gets an automatic ID (like REF-2027-001), a clean PDF lands in Folder 04, and you receive the test confirmation email within 60 seconds.',
    criticalRule: 'Never paste unredacted PII/PHI into external Gemini chats; apply the 4-Gate Privacy Shield first.',
    description:
      'Execute a complete end-to-end test submission, verify MailApp.getRemainingDailyQuota(), validate Looker Studio connectivity, and test the chapter Gemini prompts using synthetic tokens.',
    checklistItems: [
      'Open your live Google Form and submit ONE synthetic test entry (e.g., "Test Applicant").',
      'Watch Column B receive its automatic ID within 5 seconds and check 04_Generated_Documents for the PDF output.',
      'Confirm email volume stays safely below daily limits: 100 emails/day (free @gmail.com) or 1,500 emails/day (Google Workspace).',
      'When using any Gemini AI prompt, replace real names/emails/figures with bracketed tokens ([Candidate_A], [VENDOR_A], [PATIENT_04]) first.',
    ],
    troubleshootingTip:
      'In Chapter 7 high-volume admissions, keep MAX_EMAILS_PER_RUN set to 20 so timed batch runs never exhaust daily Workspace MailApp quotas.',
  },
];

export const TABLE_BM1_SCRIPTS_SUMMARY = [
  { chapter: 'Ch. 0', script: 'generateReferenceID.gs', trigger: 'On form submit', sequenceKey: 'REF_SEQ_YYYY (PropertiesService)' },
  { chapter: 'Ch. 1', script: 'ID_Generator_Service.gs', trigger: 'On form submit', sequenceKey: 'EMP_2027_001' },
  { chapter: 'Ch. 2', script: 'Archive_ID_Generator.gs', trigger: 'On form submit + Daily 08:00', sequenceKey: 'ARC_SEQ_YYYY' },
  { chapter: 'Ch. 3', script: 'processNewTaskSubmission.gs', trigger: 'On form submit', sequenceKey: 'TSK_SEQ_YYYY' },
  { chapter: 'Ch. 4', script: 'AGATS_Console.gs + Sidebar.html', trigger: 'onOpen Sidebar Menu', sequenceKey: 'AGATS_TASK_SEQ_2027 (ACT-1001)' },
  { chapter: 'Ch. 5', script: 'Digital_Correspondence_Engine.gs', trigger: 'Web App doGet + On form submit', sequenceKey: 'CORR_SEQ_YYYY (AIT/MEMO/...)' },
  { chapter: 'Ch. 6', script: 'Leave_Approval_Engine.gs', trigger: 'Form submit + Web App doGet→doPost + Daily', sequenceKey: 'HR_LEAVE_SEQ (LV-0001001)' },
  { chapter: 'Ch. 7', script: 'Admissions_Offer_Engine.gs', trigger: 'Form submit + 15m/Hourly Batch', sequenceKey: 'APP-2027-1000' },
  { chapter: 'Ch. 8', script: 'Service_Desk_SLA_Engine.gs', trigger: 'Form submit + Hourly SLA Monitor', sequenceKey: 'TCK-2027-0001' },
  { chapter: 'Ch. 9', script: 'Procurement_Fiscal_Engine.gs', trigger: 'Form submit + Web App + Daily Reminder', sequenceKey: 'REQ-2027-0001 / PO-2027-00001' },
  { chapter: 'Ch. 10', script: 'Clinical_Grant_Inclusion_Engine.gs', trigger: 'Form submit + Daily Inclusion SLA', sequenceKey: 'GRT-2027-0001 / ACC-2027-0001' },
];

export const TABLE_BM2_AI_PRIVACY_SUMMARY = [
  { framework: 'R-T-C-O', expansion: 'Role · Task · Context · Output', chapters: 'Ch. 0, 1, 2, 3, 4', focus: 'Structured foundational prompts, executive briefs, SOP conversion, minutes.' },
  { framework: 'C-P-R-O', expansion: 'Context · Persona · Rules · Output', chapters: 'Ch. 5, 7, 8', focus: 'High-stakes correspondence, JSON essay evaluation, SLA sentiment & RCA.' },
  { framework: 'R.O.C.E.', expansion: 'Role · Objective · Constraints · Expected Output', chapters: 'Ch. 6, 9, 10', focus: 'HR disciplinary synthesis, forensic procurement audit, clinical & WCAG triage.' },
  { framework: '4-Gate Privacy Shield', expansion: 'Classify → Redact → Prompt → Rehydrate Locally', chapters: 'Ch. 0–10', focus: 'Zero unredacted PII/PHI/fiscal trade secrets ever transmitted to external LLMs.' },
];

export const TABLE_BM3_COMPLIANCE_CROSSWALK = [
  { standard: 'ISO 15489-1:2016', domain: 'Information & Records Management', chapters: 'Ch. 2, 4, 5', control: 'Immutable archival IDs, 4-stage lifecycle, automated 30-day disposition checks.' },
  { standard: 'ISO 30405:2023', domain: 'Human Resource Management', chapters: 'Ch. 1, 6', control: 'Standardised onboarding profiles, 5-folder dossier taxonomy, leave audit trails.' },
  { standard: 'ISO 21001:2018 & FERPA', domain: 'Educational Organisations & Student Privacy', chapters: 'Ch. 4, 7', control: 'Admissions queue throttling, Senate action registers, redaction of student PII.' },
  { standard: 'ISO 9001 & ISO 10002', domain: 'Quality Management & Customer Complaints', chapters: 'Ch. 3, 8', control: 'Deming PDCA service desk, Critical 4h–Low 72h SLA timers, 5-Whys RCA.' },
  { standard: 'ISO 31000 / 20400 / 37001', domain: 'Risk, Sustainable Procurement & Anti-Bribery', chapters: 'Ch. 9', control: '3-tier threshold routing, atomic budget ledger reservation, split-requisition detection.' },
  { standard: 'ISO 27799 / 56002 / 40500 (WCAG 2.2)', domain: 'Health Informatics, Innovation & Accessibility', chapters: 'Ch. 10', control: 'PHI isolation, weighted IRB risk scoring, AA digital accessibility conformance.' },
  { standard: 'ISO/IEC 42001 & NDPA 2023', domain: 'AI Management Systems & Data Protection', chapters: 'All (Ch. 0–10)', control: '4-Gate Privacy Shield, human-in-the-loop sign-off, explicit consent & data minimisation.' },
];

export const TABLE_BM5_SAFEGUARDS = [
  {
    safeguard: '1. Dedicated Chrome Profile Isolation (/u/0/)',
    failurePrevented: 'Prevents "Sorry, unable to open the file at this time" and multi-account OAuth permission loops.',
  },
  {
    safeguard: '2. LockService.getScriptLock() on Every ID Sequence',
    failurePrevented: 'Prevents duplicate Reference/PO/Leave IDs when simultaneous form submissions collide.',
  },
  {
    safeguard: '3. Bot-Immune Two-Step Approval (doGet → Confirmation → doPost)',
    failurePrevented: 'Prevents corporate email security scanners (Safelinks/Defender) from auto-approving leave or POs by prefetching GET links.',
  },
  {
    safeguard: '4. Daily MailApp Quota Guard & Least-Privilege Drive ACLs',
    failurePrevented: 'Monitors MailApp.getRemainingDailyQuota() (100 vs 1,500) and blocks accidental public folder exposure.',
  },
  {
    safeguard: '5. Permanent Production Portal Endpoints (/kit/ch00–ch10)',
    failurePrevented: 'Uses permanent static custom domain https://ait.com.ng/kit/chXX with zero-password chapter isolation.',
  },
];
