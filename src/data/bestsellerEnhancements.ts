import type { ChapterBestsellerEnhancement } from '../types/book.ts';

export const CHAPTER_ENHANCEMENTS: Record<number, ChapterBestsellerEnhancement> = {
  0: {
    chapterNumber: 0,
    openingStoryHook:
      'Monday, 8:15 AM: Three urgent promotion letters have vanished between the Registry counter and the Registrar’s desk, while two clerks re-type the same applicant address for the fourth time. Six hours later, the applicant calls in frustration—and nobody can quote a tracking number.',
    bestsellerGoldenRule:
      'Never trust human memory or a spreadsheet =ROW() formula with an official reference number—lock it atomically at intake.',
    quickWinChallenge:
      'In 15 minutes, launch generateReferenceID.gs on one dummy Google Form and watch REF-2027-001 stamp itself and arrive in your inbox automatically.',
    timeSavedMetric: '160 Hours → 3 Minutes (99.9% Faster) · $15,000+ USD/yr Saved',
    beforeSnapshot: [
      'Citizen or staff emails or walks in with a paper form.',
      'Clerk writes a handwritten serial number in a physical ledger (risking duplicates).',
      'Typing clerk re-keys details into Microsoft Word for 2–3 weeks.',
      'Applicant calls repeatedly asking whether their file was received.',
    ],
    afterSnapshot: [
      'Applicant submits a 60-second structured Google Form.',
      'Cloud Engine instantly locks the sequence and assigns REF-2027-001.',
      'AutoCrat generates a formal PDF Memorandum automatically inside 3 minutes.',
      'Applicant receives automatic email confirmation quoting their unique Reference ID.',
    ],
    complianceTrapTitle: 'Compliance Trap · Multi-Account Browser Crash & Unnumbered Ledgers',
    complianceTrapDetail:
      'Opening Google Forms or Apps Script in a browser signed into two Gmail accounts triggers "Sorry, unable to open the file at this time" permission failures. Meanwhile, generating IDs via spreadsheet formulas (=ROW()) breaks and renumbers whenever a row is sorted or deleted.',
    complianceTrapFix:
      'Use a single-account Chrome Profile (/u/0/) exclusively and generate immutable IDs via LockService + PropertiesService.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Intake Trigger',
        plainEnglishTitle: 'User Submits Request Form',
        executiveSummary: 'Structured Google Form captures Name, Email, Department, and Request Details into Row 1–8.',
      },
      {
        step: 2,
        stageLabel: 'Sequence Lock',
        plainEnglishTitle: 'System Reserves Atomic Reference ID',
        executiveSummary: 'Apps Script locks the queue briefly so simultaneous submissions never receive the same REF-2027-NNN number.',
      },
      {
        step: 3,
        stageLabel: 'PDF Document Merge',
        plainEnglishTitle: 'Formal Memorandum Built Automatically',
        executiveSummary: 'AutoCrat stamps Reference ID and details into the official letterhead PDF stored in 04_Generated_Documents.',
      },
      {
        step: 4,
        stageLabel: 'Citizen Dispatch',
        plainEnglishTitle: 'Instant Email Confirmation Sent',
        executiveSummary: 'Applicant receives their tracking reference immediately; raw PII stays masked before any Gemini AI drafting.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch00',
  },
  1: {
    chapterNumber: 1,
    openingStoryHook:
      'First Monday of the month: A talented new analyst shows up at 9:00 AM ready to work, only to spend three days without a staff ID, laptop, or desk because their paper onboarding packet sat on the wrong Head of Department’s tray.',
    bestsellerGoldenRule:
      'Never hardcode manager emails inside code—keep an editable Department_Directory tab so HR staff can update approvers in 5 seconds.',
    quickWinChallenge:
      'Import the Ch. 1 schema CSV, enter your own email inside Department_Directory, and watch EMP-2027-001 route an automatic arrival alert.',
    timeSavedMetric: '18 Days → 4 Minutes (99.9% Faster) · $12,000+ USD/yr Saved',
    beforeSnapshot: [
      'HR hands a paper onboarding pack to a new hire.',
      '15% of forms contain illegible handwritten emails or wrong department names.',
      'Head of Department learns a new colleague joined only when they arrive at reception.',
    ],
    afterSnapshot: [
      'New hire submits validated digital onboarding intake once.',
      'System creates EMP-2027-001 and looks up the correct Dept Head email automatically.',
      'Formatted Staff Profile PDF merges in 4 minutes and alerts the Dept Head ahead of Day 1.',
    ],
    complianceTrapTitle: 'Compliance Trap · Hardcoding Manager Emails Inside Scripts',
    complianceTrapDetail:
      'Hardcoding Head of Department emails inside source code forces non-technical HR staff to edit JavaScript whenever a manager changes roles—causing failed dispatches and orphaned hires.',
    complianceTrapFix:
      'Keep all manager emails inside a separate editable "Department_Directory" tab queried dynamically by the script.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'HR Intake',
        plainEnglishTitle: 'New Staff Form Submitted',
        executiveSummary: 'Captures First Name, Last Name, Personal Email, Department, Role, and Start Date.',
      },
      {
        step: 2,
        stageLabel: 'Directory Lookup',
        plainEnglishTitle: 'Department Head Email Resolved',
        executiveSummary: 'Engine reads Department_Directory tab to locate the right supervisor automatically.',
      },
      {
        step: 3,
        stageLabel: 'ID & Formatting',
        plainEnglishTitle: 'EMP-2027-001 Issued & Highlighted',
        executiveSummary: 'Assigns unique Employee ID, sets status to "New Hire Provisioned", and colour-codes status.',
      },
      {
        step: 4,
        stageLabel: 'HOD Alert',
        plainEnglishTitle: 'Induction Notice Sent to Supervisor',
        executiveSummary: 'Head of Department receives automatic notice with role and arrival date 4 minutes after intake.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch01',
  },
  2: {
    chapterNumber: 2,
    openingStoryHook:
      'External regulators arrive unannounced at 10:00 AM demanding three vendor compliance certificates from four years ago. Three staff spend the entire afternoon digging through dusty archive cartons—and one missing file triggers a statutory penalty notice.',
    bestsellerGoldenRule:
      'An archive without an automated expiration clock isn’t institutional memory—it’s a regulatory time bomb.',
    quickWinChallenge:
      'Run Archive_ID_Generator.gs with one test record carrying a 30-day retention date and confirm your morning email alert fires automatically.',
    timeSavedMetric: '14 Days → 5 Seconds · $18,000 USD/yr Saved · $100,000 USD Penalty Avoided',
    beforeSnapshot: [
      'Signed contracts sit inside unlabelled cardboard archive boxes.',
      'Auditors wait 14 days for registry staff to locate historical records (52% compliance).',
      'Personal records are kept past legal expiry because nobody tracks retention dates.',
    ],
    afterSnapshot: [
      'Every record receives ARC-2027-001 and an automatic statutory Disposition Date.',
      'Retrieving any record during an audit takes 5 seconds via Drive & Ledger search.',
      'Every morning at 08:00, the cloud monitor emails custodians 30 days before expiry.',
    ],
    complianceTrapTitle: 'Compliance Trap · Hoarding Personal Records Past Statutory Limits (NDPA 2023)',
    complianceTrapDetail:
      'Data protection laws (NDPA 2023 & GDPR) penalise organisations for retaining personal records indefinitely without documented legal purpose or scheduled disposition reviews.',
    complianceTrapFix:
      'Automate Retention Period → Disposition Date math on intake and run a daily 30-day review notification check.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Archival Capture',
        plainEnglishTitle: 'Document Metadata & Retention Logged',
        executiveSummary: 'Submitter selects Category (Fiscal/HR/Legal) and Retention tier (1–7 Years or Permanent).',
      },
      {
        step: 2,
        stageLabel: 'Date Calculation',
        plainEnglishTitle: 'ARC ID & Disposition Date Computed',
        executiveSummary: 'System mints ARC-2027-001 and calculates the exact calendar expiry review date.',
      },
      {
        step: 3,
        stageLabel: 'Daily 08:00 Watch',
        plainEnglishTitle: '30-Day Retention Expiry Scanner',
        executiveSummary: 'Time-driven automation checks every active record daily against today’s date.',
      },
      {
        step: 4,
        stageLabel: 'ISO 15489 Action',
        plainEnglishTitle: 'Custodian Alerted & Certificate Issued',
        executiveSummary: 'Custodian receives a 30-day renewal/destruction alert; status flips to "Disposition Due".',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch02',
  },
  3: {
    chapterNumber: 3,
    openingStoryHook:
      'A facility technician drops a blurry photo of a sparking breaker panel into a crowded 80-person WhatsApp group. Four hours later, twenty stickers and birthday wishes bury the alert—until the main transformer fails.',
    bestsellerGoldenRule:
      'Chat apps are built for conversation, never for operational accountability—route every field fault into a tracked state machine.',
    quickWinChallenge:
      'Submit one "Critical" fault test row through processNewTaskSubmission.gs and watch the row flash red and send a 30-second engineering alert.',
    timeSavedMetric: '14 Days → 30 Seconds · 468 Staff Hrs/Mo · $50,000 USD Repairs Avoided',
    beforeSnapshot: [
      'Inspectors snap photos and post messy fault notes into informal WhatsApp chats.',
      'Critical electrical or structural hazards stay buried for 14 days (32% resolution rate).',
      'Senior directors have zero real-time dashboard visibility into open repairs.',
    ],
    afterSnapshot: [
      'Inspectors submit faults on mobile AppSheet views in 30 seconds.',
      'Critical & High hazards highlight red and trigger immediate engineering dispatch emails.',
      'Looker Studio displays live open-task backlogs and repair completion rates automatically.',
    ],
    complianceTrapTitle: 'Compliance Trap · Simple Triggers Failing Silently on Email Alerts',
    complianceTrapDetail:
      'Beginners often name a function onEdit(e) expecting it to send dispatch emails—yet Google blocks MailApp inside simple triggers for security reasons, causing urgent hazard alerts to fail silently.',
    complianceTrapFix:
      'Bind processNewTaskSubmission(e) using an Installable Trigger (Triggers menu) carrying explicit OAuth permission.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Mobile Front Door',
        plainEnglishTitle: 'Inspector Logs Fault via AppSheet',
        executiveSummary: 'Field staff choose Facility Location, Category, and Priority Level (Critical–Low).',
      },
      {
        step: 2,
        stageLabel: 'Severity Triage',
        plainEnglishTitle: 'Critical/High Hazards Flagged Instantly',
        executiveSummary: 'Apps Script mints TSK-2027-001 and applies high-visibility red row formatting for urgent hazards.',
      },
      {
        step: 3,
        stageLabel: 'Dispatch Muscle',
        plainEnglishTitle: 'Maintenance Team Notified Within 30s',
        executiveSummary: 'Automated alert email routes exact fault details and site location to engineers.',
      },
      {
        step: 4,
        stageLabel: 'Executive Eyes',
        plainEnglishTitle: 'Live Looker Studio Telemetry Updates',
        executiveSummary: 'Directors monitor resolution ratios (up from 32% to 97%) without chasing status updates.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch03',
  },
  4: {
    chapterNumber: 4,
    openingStoryHook:
      'Four weeks after a marathon Senate sitting, the Chair opens the next meeting by asking: "Did anyone actually write to the Committee on Item 7?" Silence fills the room—38% of board resolutions evaporate simply because nobody assigned an atomic Action ID.',
    bestsellerGoldenRule:
      'A committee decision without an Action ID, an owner, and an automated deadline reminder is merely an expensive wish.',
    quickWinChallenge:
      'Paste AGATS_Console.gs and Sidebar.html into Apps Script inside Action_Tracker, click "AGATS Governance -> Open Action Console", and dispatch ACT-1001 in one click.',
    timeSavedMetric: '19 Days → 24 Hrs (2h AI Draft) · $25,000+ USD/yr Saved · 38% → 2% Unfulfilled',
    beforeSnapshot: [
      'Senate or Board committees debate motions for hours, then minutes take 19 days to circulate.',
      '38% of committee mandates are forgotten because nobody owns a central action log.',
      'Disciplinary panel documents leak via shared open Google Drive folders.',
    ],
    afterSnapshot: [
      'Secretaries draft clean minutes inside 2 hours using redacted R-T-C-O Gemini templates.',
      'One click in the custom #0F2942 AGATS sidebar assigns ACT-1001 and emails Action Directives.',
      'Unfulfilled resolutions fall from 38% to 2%, with zero confidentiality leaks.',
    ],
    complianceTrapTitle: 'Compliance Trap · Drive Link-Sharing Inheritance Leaks on Panel Folders',
    complianceTrapDetail:
      'Creating a confidential Disciplinary Panel subfolder inside a broadly shared parent folder causes junior clerks to inherit View/Comment access to restricted witness evidence.',
    complianceTrapFix:
      'Enforce the 5-Step Zero-Trust Drive Security Pipeline: strip inherited permissions on 04_Generated_Documents.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Privacy-Safe AI',
        plainEnglishTitle: 'Redacted Notes Turned Into Minutes',
        executiveSummary: 'Secretary replaces real names with [Panel_Witness_A] tokens and generates clean R-T-C-O minutes.',
      },
      {
        step: 2,
        stageLabel: 'Custom Console',
        plainEnglishTitle: 'AGATS Governance Sidebar Opened',
        executiveSummary: 'User clicks AGATS Governance -> Open Action Console inside Action_Tracker Sheet.',
      },
      {
        step: 3,
        stageLabel: 'Mandate Assignment',
        plainEnglishTitle: 'ACT-1001 & Action Letter Dispatched',
        executiveSummary: 'Script mints atomic ACT-1001, timestamps dispatch, and emails the responsible officer.',
      },
      {
        step: 4,
        stageLabel: 'Council Audit',
        plainEnglishTitle: 'Deadline Accountability Closed',
        executiveSummary: 'Chair tracks overdue vs completed motions in real time ahead of the next sitting.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch04',
  },
  5: {
    chapterNumber: 5,
    openingStoryHook:
      'Friday, 4:50 PM: A hurried clerk saves an unreleased disciplinary audit PDF into the general Staff Circular folder instead of the Confidential vault. By Monday morning, screenshots are circulating across social media.',
    bestsellerGoldenRule:
      'Never rely on tired clerks dragging files into the right folder—let classification metadata lock the destination programmatically.',
    quickWinChallenge:
      'Test Digital_Correspondence_Engine.gs with one "Confidential" submission and verify it skips the Public folder and seals inside Folder 04.',
    timeSavedMetric: '11 Days → 4 Hours (-95.4%) · 14 Leaks → 0 · $30,000+ USD/yr Saved',
    beforeSnapshot: [
      'Dense, passive memos bury the actual request on page 3, stalling executive sign-off.',
      'University-wide circulars take 11 days via physical mailrooms and cost tens of thousands in printing.',
      'Restricted reports are accidentally saved inside public staff folders (14 leaks per quarter).',
    ],
    afterSnapshot: [
      'Staff draft concise BLUF (Bottom Line Up Front) correspondence via Web App portal.',
      'Engine assigns AIT/MEMO/2027/0101 and automatically routes PDFs by Classification tier.',
      'Confidential documents auto-isolate into 04_Confidential_Reports; circulars drop in 4 hours.',
    ],
    complianceTrapTitle: 'Compliance Trap · Mixed-Classification Folders Without Routing Guards',
    complianceTrapDetail:
      'Asking human clerks to drag-and-drop PDFs into Confidential vs Public folders guarantees accidental leaks under deadline pressure.',
    complianceTrapFix:
      'Let resolveDestinationFolder(classification, docType) inspect security level programmatically before saving any PDF.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'BLUF Portal',
        plainEnglishTitle: 'Author Submits Classification & Content',
        executiveSummary: 'Selects Document Genre and 4-Tier Classification (Public, Internal, Confidential, Restricted).',
      },
      {
        step: 2,
        stageLabel: 'Auto-Numbering',
        plainEnglishTitle: 'Official Registry Reference Generated',
        executiveSummary: 'Mints structured reference number e.g. AIT/MEMO/2027/0101 under LockService.',
      },
      {
        step: 3,
        stageLabel: 'Security Router',
        plainEnglishTitle: 'Segregated Subfolder Resolved',
        executiveSummary: 'Routes Public Circulars to Folder 01 while sealing Confidential/Restricted files inside Folder 04.',
      },
      {
        step: 4,
        stageLabel: 'Audit Log',
        plainEnglishTitle: 'Immutable Register Entry Recorded',
        executiveSummary: 'Logs timestamp, classification, and Drive URL inside Correspondence_Log with zero leaks.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch05',
  },
  6: {
    chapterNumber: 6,
    openingStoryHook:
      'An HR manager receives a call: "Why did our email security scanner approve my subordinate’s 30-day leave before I even opened the message?" Because legacy "Click to Approve" GET links get clicked automatically by corporate antivirus bots!',
    bestsellerGoldenRule:
      'Never mutate HR or financial records on an HTTP GET click—make preview read-only and commit only via human POST with a one-time token.',
    quickWinChallenge:
      'Deploy Leave_Approval_Engine.gs as a test Web App, open the GET confirmation link twice, and prove a bot scan cannot mutate Column Status.',
    timeSavedMetric: '18 Days → 4 Hours (-96.3%) · 312 Lost Files → 0 · $20,000+ USD/yr Saved',
    beforeSnapshot: [
      'Paper leave forms travel across four desks for 18 days; 312 staff dossiers go missing yearly.',
      'Simple "One-Click Approve" links in emails get triggered accidentally by corporate spam scanners.',
      'Nobody tracks when staff on long study or maternity leave are due back in 30 days.',
    ],
    afterSnapshot: [
      'Staff apply online; engine issues LV-0001001 and emails supervisor a secure review link.',
      'Two-step Web App (doGet -> Confirm -> doPost) blocks corporate email security bots completely.',
      'Approved leave generates an official PDF certificate automatically + 30-day resumption alert.',
    ],
    complianceTrapTitle: 'Compliance Trap · Microsoft Defender / Safelinks Auto-Approving Leave Links',
    complianceTrapDetail:
      'Security scanners automatically follow GET URLs inside emails to inspect them for malware. If your doGet(e) directly marks a leave request "Approved", security bots will approve leave automatically without human consent!',
    complianceTrapFix:
      'Make doGet(e) strictly read-only (displaying a confirmation button) and mutate status ONLY inside doPost(e) using a one-time UUID token.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Leave Intake',
        plainEnglishTitle: 'Staff Submits Leave Dates & Approver',
        executiveSummary: 'Assigns LV-0001001, creates one-time UUID security token, and sets Pending Approval.',
      },
      {
        step: 2,
        stageLabel: 'Bot-Safe Link',
        plainEnglishTitle: 'Supervisor Clicks Confirmation Page (GET)',
        executiveSummary: 'Preview screen loads safely; bots scanning the email link cannot approve anything.',
      },
      {
        step: 3,
        stageLabel: 'Human Commit',
        plainEnglishTitle: 'Supervisor Submits Decision (POST)',
        executiveSummary: 'Consumes one-time token, records timestamp, and merges Leave Approval Certificate PDF.',
      },
      {
        step: 4,
        stageLabel: 'Daily Resumption',
        plainEnglishTitle: '30-Day Return Check & AI Shield',
        executiveSummary: 'Daily cron flags upcoming return dates; HR disciplinary notes use [Clinical_Note_Redacted].',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch06',
  },
  7: {
    chapterNumber: 7,
    openingStoryHook:
      'Admissions week: While your Registry waits 42 days to stamp paper offer letters, three rival institutions email digital offers in 48 hours—poaching 34% of your top admitted candidates and draining six figures in tuition yield.',
    bestsellerGoldenRule:
      'Speed wins enrolment yield, and throttled batch queues protect your email quota so offer week never crashes mid-flight.',
    quickWinChallenge:
      'Configure MAX_EMAILS_PER_RUN = 20 in Admissions_Offer_Engine.gs and run one batch pass to log safe quota consumption.',
    timeSavedMetric: '42 Days → 3 Days (<5m Auto) · Yield 38% → 72% · $120,000+ USD/yr Saved',
    beforeSnapshot: [
      'Applicants wait 42 days for paper offer letters while rival universities enrol them first (38% yield).',
      '6% of applicant transcripts disappear inside faculty review trays.',
      'Blasting 500 admission emails at once crashes daily Gmail/Workspace limits mid-run.',
    ],
    afterSnapshot: [
      'Engine assigns APP-2027-1000 instantly and holds PDFs cleanly in a structured status pipeline.',
      'Hourly throttled batcher sends up to 20 emails per run while protecting remaining mail quota.',
      'Enrolment yield rises from 38% to 72% with 0% lost transcripts.',
    ],
    complianceTrapTitle: 'Compliance Trap · Exceeding Daily MailApp Quota During Offer Week',
    complianceTrapDetail:
      'Sending 300+ offer letters in a single unbounded loop hits Google’s daily limit (100/day free Gmail; 1,500/day Workspace), halting all institutional emails for 24 hours and leaving applicants unnotified.',
    complianceTrapFix:
      'Cap MAX_EMAILS_PER_RUN at 20, inspect MailApp.getRemainingDailyQuota(), and defer surplus records safely to the next batch timer.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Application',
        plainEnglishTitle: 'Candidate Submits Academic Record',
        executiveSummary: 'Captures GPA, Programme, Essay, and Transcript URL; assigns APP-2027-1000.',
      },
      {
        step: 2,
        stageLabel: 'AI Rubric Support',
        plainEnglishTitle: 'Anonymised Essay Scoring (JSON)',
        executiveSummary: 'Reviewer evaluates [APP-2027-1002] with school/DOB stripped under FERPA & GDPR.',
      },
      {
        step: 3,
        stageLabel: 'Offer Merge',
        plainEnglishTitle: 'AutoCrat Generates Offer/Regret PDF',
        executiveSummary: 'Produces official Offer Letter PDF link stored in Column P once Committee marks Offered.',
      },
      {
        step: 4,
        stageLabel: 'Throttled Batch',
        plainEnglishTitle: 'Quota-Safe Email Queue Dispatch',
        executiveSummary: 'Timed batch sends 20 offers/run safely, lifting enrolment yield from 38% to 72%.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch07',
  },
  8: {
    chapterNumber: 8,
    openingStoryHook:
      'A citizen files an urgent complaint on Tuesday morning. Twenty-eight days later, nobody knows which unit holds the ticket—while leadership discovers a public satisfaction collapse only after social backlash hits.',
    bestsellerGoldenRule:
      'What gets timed on a public SLA clock gets solved—every critical ticket starts ticking from Second One.',
    quickWinChallenge:
      'Submit one "Critical" test ticket via Service_Desk_SLA_Engine.gs and verify the exact +4-hour breach timestamp appears automatically.',
    timeSavedMetric: '28.4 Days → 2.4 Days (-91.5%) · SLA 61.8% → 96.5% · $40,000+ USD/yr Saved',
    beforeSnapshot: [
      'Service tickets sit untouched for 28 days with no clock tracking urgency.',
      'Only 61.8% of complaints meet response promises; CSAT sits at 2.1/5.0.',
      'Managers blame staff individually instead of fixing broken recurring bottlenecks.',
    ],
    afterSnapshot: [
      'Intake automatically assigns TCK-2027-0001 and computes SLA deadline (Critical 4h to Low 72h).',
      'Hourly SLA audit flips overdue tickets to Escalated and alerts QA Directors automatically.',
      'AI extracts JSON sentiment tags and 5-Whys systemic PDCA fixes; CSAT climbs to 4.7/5.0.',
    ],
    complianceTrapTitle: 'Compliance Trap · Mixing Citizen PII Into Complaint Trend Analytics',
    complianceTrapDetail:
      'Passing raw requester names, emails, and complaint narratives into Gemini to summarise monthly quality trends violates ISO 10002 & NDPA data minimisation principles.',
    complianceTrapFix:
      'Mask every ticket into [REDACTED_NAME] and [CASE_TOKEN] prior to sentiment JSON classification or 5-Whys analysis.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Ticket Logged',
        plainEnglishTitle: 'Requester Submits Priority & Issue',
        executiveSummary: 'Assigns TCK-2027-0001 and classifies baseline urgency/sentiment keywords.',
      },
      {
        step: 2,
        stageLabel: 'Dynamic Clock',
        plainEnglishTitle: 'SLA Target Calculated Automatically',
        executiveSummary: 'Adds +4h (Critical), +24h (High), +48h (Medium), or +72h (Low) into Column H.',
      },
      {
        step: 3,
        stageLabel: 'Hourly Escalation',
        plainEnglishTitle: 'Overdue Tickets Flagged BREACHED',
        executiveSummary: 'Hourly script scans unresolved rows, marks Escalated, and emails the QA Director.',
      },
      {
        step: 4,
        stageLabel: 'PDCA Learning',
        plainEnglishTitle: 'CSAT & 5-Whys Root Cause Loop',
        executiveSummary: 'Feeds Satisfaction_Responses and anonymised breach logs back into process redesign.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch08',
  },
  9: {
    chapterNumber: 9,
    openingStoryHook:
      'Year-end external auditors uncover $200,000 USD in split invoices hidden just under tender thresholds across three departments—because the paper vote book was updated three weeks behind real spend.',
    bestsellerGoldenRule:
      'Check and lock the budget inside LockService BEFORE a Purchase Order leaves the building—never reconcile after money is gone.',
    quickWinChallenge:
      'Import the Ch. 9 Budget_Ledger schema, submit one requisition above the remaining line balance, and watch the engine reject an overdraft instantly.',
    timeSavedMetric: '22d → 1.5d (-93.2%) · $200,000 USD Maverick Blocked · $45,000+ USD/yr Saved',
    beforeSnapshot: [
      'Requisitions exceed departmental budgets because paper vote books are weeks out of date.',
      '$200,000 USD leaks annually via unapproved vendor spend and split invoices.',
      'Manual Purchase Orders take 22 days and draw repeated external audit queries.',
    ],
    afterSnapshot: [
      'Engine checks live Budget_Ledger available balance before routing any requisition.',
      '3-Tier Matrix routes automatically: ≤$5,000 USD Auto-PO, ≤$25,000 USD Dept Head, >$25,000 USD Finance Director.',
      'Atomic spend commitment locks funds cleanly; AI forensic audit spots split-requisition fraud.',
    ],
    complianceTrapTitle: 'Compliance Trap · Two Staff Simultaneously Overdrawing the Same Budget Line',
    complianceTrapDetail:
      'Without LockService around commitBudgetSpend(), two requisitions submitted seconds apart can both pass checkBudgetLedger() against the same remaining balance and silently push the department into deficit.',
    complianceTrapFix:
      'Wrap both budget verification and Committed_Spend increments inside exclusive LockService.getScriptLock() transactions.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Vote-Book Gate',
        plainEnglishTitle: 'Live Budget Balance Checked',
        executiveSummary: 'Rejects requisition immediately if Departmental Available_Balance < Total_Amount.',
      },
      {
        step: 2,
        stageLabel: 'Tiered Routing',
        plainEnglishTitle: 'Financial Threshold Evaluated',
        executiveSummary: 'Routes Tier 1 to Auto-PO; sends Tier 2/3 to Dept Head or Finance Director Web App.',
      },
      {
        step: 3,
        stageLabel: 'Atomic Lock',
        plainEnglishTitle: 'Committed Spend Updated & PO Issued',
        executiveSummary: 'Locks committed funds cleanly and mints official PO-2027-00001 PDF.',
      },
      {
        step: 4,
        stageLabel: 'Forensic Shield',
        plainEnglishTitle: 'Split-Requisition & VfM Audit',
        executiveSummary: 'Uses anonymised [VENDOR_A] / [PRICE_TIER_A] tokens to detect threshold splitting.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch09',
  },
  10: {
    chapterNumber: 10,
    openingStoryHook:
      'A low-risk equipment grant sits frozen for 60 days behind high-risk clinical trials—while a patient accessibility request waits on an unencrypted paper form that leaks sensitive medical notes in a confirmation receipt.',
    bestsellerGoldenRule:
      'Automate risk scoring to speed safe research forward, and never let Protected Health Information enter an email body.',
    quickWinChallenge:
      'Test Clinical_Grant_Inclusion_Engine.gs with a synthetic $387,000 USD human-subjects grant and watch Risk_Score = 100 route cleanly to IRB Chair.',
    timeSavedMetric: '60d → 8d IRB · 45m → 4m Clinical · $35,000+ USD/yr (1,400 hrs) Saved on $29M USD Portfolio',
    beforeSnapshot: [
      'Low-risk research grants wait 60 days behind complex clinical trials (15% grant freeze rate).',
      'Patient accommodation requests rely on inaccessible paper forms taking 45 minutes to triage.',
      'Sensitive medical diagnoses appear inside unencrypted notification emails.',
    ],
    afterSnapshot: [
      'Algorithmic risk score (+30 >$100k USD, +20 >$500k USD, +40 human subjects) routes expedited grants instantly.',
      'IRB approval falls to 8 days (0.8% freeze rate) saving 1,400 hours ($35,000+ USD) across a $29M USD portfolio.',
      'WCAG 2.2 accessible inclusion intake enforces 48h urgent SLAs with zero PHI in email bodies.',
    ],
    complianceTrapTitle: 'Compliance Trap · Echoing Patient Diagnosis Text Inside Automated Confirmation Emails',
    complianceTrapDetail:
      'Default Google Form receipts or confirmation emails that include Protected Health Information (PHI) violate ISO 27799:2016 medical confidentiality rules the moment an email crosses unencrypted servers.',
    complianceTrapFix:
      'Transmit only neutral Reference IDs (ACC-2027-0001) and SLA deadlines in emails; isolate clinical details inside restricted Drive folders and [CLINICAL_SUMMARY_REDACTED] tokens.',
    executiveFlowchart: [
      {
        step: 1,
        stageLabel: 'Dual Track Intake',
        plainEnglishTitle: 'Grant Protocol or Inclusion Request Logged',
        executiveSummary: 'Routes submissions cleanly into Grant_Research_Log (GRT) or Clinical_Inclusion_Tracker (ACC).',
      },
      {
        step: 2,
        stageLabel: 'Risk Algorithm',
        plainEnglishTitle: 'Weighted Ethics Score Computed',
        executiveSummary: 'Assigns risk points for funding tier and human-subjects involvement (+40).',
      },
      {
        step: 3,
        stageLabel: 'Pathway Split',
        plainEnglishTitle: 'Expedited Clearance vs Full IRB Board',
        executiveSummary: 'Scores <50 clear automatically; scores ≥50 escalate to IRB Chair with full audit log.',
      },
      {
        step: 4,
        stageLabel: 'WCAG & PHI Guard',
        plainEnglishTitle: 'Accessible SLA Monitor & Safe Merge',
        executiveSummary: 'AutoCrat 5/15m timer generates approval letters while daily monitor protects 48h inclusion SLAs.',
      },
    ],
    starterKitDirectUrl: 'https://ait.com.ng/kit/ch10',
  },
};

export interface BeginnerQuickConcept {
  label: string;
  plainEnglish: string;
  timeRequired: string;
}

export const BEGINNER_QUICK_CONCEPTS: BeginnerQuickConcept[] = [
  {
    label: 'Do I need to know how to write computer code?',
    plainEnglish:
      'No. Every Google Apps Script (.gs) file is already written and tested in the Starter Kit. You only copy-paste the whole file once and swap in two Google Drive folder IDs.',
    timeRequired: '0 coding required',
  },
  {
    label: 'Why does the guide keep stressing "Step A: One Chrome Profile"?',
    plainEnglish:
      'When two Gmail/Google accounts are signed into the same Chrome window, Google confuses which account owns the script and blocks access. Using a separate clean Chrome Profile solves 90% of beginner errors before they happen.',
    timeRequired: '2 minutes setup',
  },
  {
    label: 'How do non-technical executives use a chapter without touching code?',
    plainEnglish:
      'Read the 3 top visual callouts (Before/After Snapshot, Time-Saved Box, and Compliance Trap) plus the 4-step Executive Overview Flowchart at the start of any chapter—then delegate setup using the Step-by-Step Guide.',
    timeRequired: '5 minutes per chapter',
  },
];
