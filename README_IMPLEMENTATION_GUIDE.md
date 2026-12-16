# AIT Companion Starter Kit — Master Implementation Guide

- **Monograph**: The Zero-Cost Digital Office by Christopher O. Edeyoe
- **Repository Payload**: `AIT-COMPANION-V2027-CH00-CH10`
- **Canonical URL**: https://ait.com.ng
- **Calibrated Organisation**: Your Institution
- **Administrator Contact**: registry-admin@institution.org
- **Currency & Locale**: USD ($) · en-US

## Step A — Dedicated Browser Profile Rule (CRITICAL)
Before opening Google Sheets, AutoCrat, or Apps Script, open a Chrome/Edge Profile signed into ONLY ONE Google Workspace or Gmail account and verify `/u/0/` in the URL bar.

## Master Repository Directory (Table FM.5)
| Folder | Chapter | Script Engine | Master Sheet | ID Format |
| :--- | :--- | :--- | :--- | :--- |
| Ch00_Registry_Requests | Ch. 0 | generateReferenceID.gs | AIT_Master_Request_Database | REF-2027-001 |
| Ch01_Staff_Onboarding | Ch. 1 | ID_Generator_Service.gs | DB_Employee_Onboarding | EMP-2027-001 |
| Ch02_Digital_Archive | Ch. 2 | Archive_ID_Generator.gs | Master_Records_Index_Ledger | ARC-2027-001 |
| Ch03_Operations_Routing | Ch. 3 | processNewTaskSubmission.gs | Task_Database (Master_Tasks) | TSK-2027-001 |
| Ch04_Governance_AGATS | Ch. 4 | AGATS_Console.gs + Sidebar.html | AGATS_Master_Database | ACT-1001 |
| Ch05_Correspondence_Hub | Ch. 5 | Digital_Correspondence_Engine.gs | AIT_Correspondence_Register | AIT/MEMO/2027/0101 |
| Ch06_HR_Leave_Lifecycle | Ch. 6 | Leave_Approval_Engine.gs | HR_Leave_Master_Registry | LV-0001001 |
| Ch07_Admissions_Portal | Ch. 7 | Admissions_Offer_Engine.gs | Master_Admissions_Register | APP-2027-1000 |
| Ch08_Service_Desk_SLA | Ch. 8 | Service_Desk_SLA_Engine.gs | Service_Desk_Master_Log | TCK-2027-0001 |
| Ch09_Procurement_Control | Ch. 9 | Procurement_Fiscal_Engine.gs | Procurement_Master_Register | REQ-2027-0001 / PO-2027-00001 |
| Ch10_Clinical_Inclusion | Ch. 10 | Clinical_Grant_Inclusion_Engine.gs | Master_Admin_Tracker | GRT-2027-0001 / ACC-2027-0001 |

## Step-by-Step Deployment Sequence
### Step A: Establish the Dedicated Browser Profile Rule (Pre-Flight Isolation)
> **CRITICAL: Never open Apps Script or AutoCrat in a multi-account browser session.**
Google Apps Script and Workspace Add-ons bind permissions to account index 0 (/u/0/). When personal @gmail.com and institutional Google Workspace accounts share a Chrome window, Web Apps and AutoCrat fail silently with "Sorry, unable to open the file at this time" or DriveApp authorization loops.
- [ ] Click your profile picture at the top-right of Google Chrome -> Add -> Sign into ONLY ONE Google account.
- [ ] Open Google Drive and confirm the web address reads /u/0/ across Drive, Sheets, and Apps Script.
- [ ] Pin or bookmark this profile exclusively for building and running your AIT workflows.
- *Troubleshooting*: If you see "Sorry, unable to open the file at this time" or "ScriptError: Authorization is required", close all incognito/multi-login tabs and open the URL in a clean /u/0/ profile.

### Step 1: Provision the Canonical 5-Folder Drive Skeleton (Cloud Architecture)
> **Mirror the exact chapter root folder structure so Folder IDs stay immutable.**
Every AIT module isolates intake forms, master databases, merge templates, generated PDF outputs, and executive telemetry inside a strict five-folder Google Drive hierarchy.
- [ ] In Google Drive, click + New -> New folder and name it for your chapter (e.g., /AIT_Registry_Requests_System/).
- [ ] Open that folder and create five subfolders: 01_Forms, 02_Databases, 03_Templates, 04_Generated_Documents, and 05_Dashboards.
- [ ] For Chapter 5 Correspondence Hub only, create 4 classification subfolders inside 04_Generated_Documents (01_Public_Circulars to 04_Confidential_Reports).
- [ ] Right-click 04_Generated_Documents -> Share -> confirm General access is set to "Restricted" so generated letters never leak publicly.
- *Troubleshooting*: Never share parent folders with "Anyone with the link can Edit". Grant Editor rights only to the service account or script owner.

### Step 2: Create Master Spreadsheets & Import Starter Schemas (Data Layer)
> **Import exact Row 1 column headers from the Starter Kit CSV files—do not rename columns.**
Each engine locates columns programmatically or maps AutoCrat <<Merge_Tags>> directly against Row 1 headers. Multi-tab workbooks (Chapters 1, 8, 9, 10) require exact tab spelling.
- [ ] Open 02_Databases -> click + New -> Google Sheets and name it cleanly per Table FM.5 (e.g., HR_Leave_Master_Registry).
- [ ] CSV Option A (Upload): Click File -> Import -> Upload -> select the matching chapter CSV file -> choose "Replace current sheet".
- [ ] CSV Option B (Fast Beginner Paste): Tap "Copy Row 1 Headers" in the portal -> paste into Cell A1 -> click Data -> Split text to columns (choose Detect automatically, Comma, Semicolon, or Custom).
- [ ] Create any secondary tabs listed in the chapter schema (e.g., Department_Directory in Ch. 1; Budget_Ledger & Vendor_Master in Ch. 9).
- [ ] Highlight Row 1 -> click View -> Freeze -> 1 row; then lock ID and Status columns via Data -> Protect sheets and ranges.
- *Troubleshooting*: Row 1 headers must never contain trailing spaces. Using Copy Row 1 Headers + Split text to columns (Detect automatically, Comma, Semicolon, or Custom) avoids AutoCrat unmapped-tag typos across regional Google Sheets locales.

### Step 3: Connect Google Forms & Build Google Docs Merge Templates (Intake & Templates)
> **Ensure every <<Merge_Tag>> in Google Docs matches Row 1 Sheet headers character-for-character.**
Configure intake forms inside 01_Forms linked directly to your Master Sheet, and place the chapter Google Docs template inside 03_Templates.
- [ ] Open 01_Forms -> create a Google Form matching the Sheet questions -> click Responses -> Link to Sheets -> Select existing spreadsheet.
- [ ] Open 03_Templates -> create a Google Doc -> copy-paste the Starter Kit .txt template text cleanly.
- [ ] Look at your browser URL while viewing the Template Doc and copy the long Template ID sitting between /d/ and /edit.
- [ ] Verify official letterhead, classification banners, and signature blocks match institutional standards.
- *Troubleshooting*: If AutoCrat skips a <<Tag>>, check for smart quotes or accidental bold formatting mid-tag in Google Docs; retype the tag as plain text.

### Step 4: Paste & Authorise the Pre-Built Apps Script Engine (Zero Coding) (Automation Engine)
> **Update the CONFIG object (Folder IDs, Template ID, Currency Symbol, Approver Emails) before saving.**
Open Extensions → Apps Script from your Master Google Sheet, paste the chapter .gs file from the Starter Kit, and run the authorization handshake.
- [ ] Inside your Master Sheet, click Extensions -> Apps Script -> rename Code.gs to the exact chapter script name.
- [ ] Download or copy the calibrated .gs code from the Starter Kit Explorer (never from a PDF!) and paste over all existing text.
- [ ] Paste your Output Folder ID, Template ID, and email addresses into the CONFIG section at the very top of the file and click Save (floppy disk icon).
- [ ] Click Run once -> click Review permissions -> select your /u/0/ account -> click Advanced -> Go to Project (unsafe) -> Allow.
- *Troubleshooting*: Why does Google say "(unsafe)"? Because YOU created the private script yourself rather than buying it from Google Marketplace. Clicking Advanced -> Allow is safe and standard for private organisation tools.

### Step 5: Switch On Automatic Triggers, Web Apps & AutoCrat PDF Merging (Triggers & Web Apps)
> **Always deploy Chapter 5, 6, and 9 Web Apps as "Execute as: Me" with CSRF/one-time TOKEN_ validation.**
Connect form submission events, daily SLA/expiry cron monitors, AutoCrat PDF generation, and bot-immune doGet→doPost approval portals.
- [ ] In Apps Script left menu, click Triggers (alarm clock icon) -> + Add Trigger -> Event source: From spreadsheet -> Event type: On form submit -> Save.
- [ ] If your chapter uses daily checks (Ch. 2, 6, 8, 9, 10), add a second trigger: Time-driven -> Day timer -> 8am to 9am.
- [ ] For Web Apps (Ch. 5, 6, 9): click Deploy -> New deployment -> Web app -> Execute as: Me -> copy the Web App URL back into CONFIG.
- [ ] Inside Sheets, click Extensions -> AutoCrat -> Launch -> New Job -> pick your Template Doc -> map tags -> set Output folder to 04_Generated_Documents.
- *Troubleshooting*: Never use simple triggers for MailApp or DriveApp—only Installable Triggers carry OAuth scopes to send emails and generate PDFs.

### Step 6: Run a 1-Minute Dry-Run Test & Apply the 4-Gate AI Privacy Shield (Governance & Verification)
> **Never paste unredacted PII/PHI into external Gemini chats; apply the 4-Gate Privacy Shield first.**
Execute a complete end-to-end test submission, verify MailApp.getRemainingDailyQuota(), validate Looker Studio connectivity, and test the chapter Gemini prompts using synthetic tokens.
- [ ] Open your live Google Form and submit ONE synthetic test entry (e.g., "Test Applicant").
- [ ] Watch Column B receive its automatic ID within 5 seconds and check 04_Generated_Documents for the PDF output.
- [ ] Confirm email volume stays safely below daily limits: 100 emails/day (free @gmail.com) or 1,500 emails/day (Google Workspace).
- [ ] When using any Gemini AI prompt, replace real names/emails/figures with bracketed tokens ([Candidate_A], [VENDOR_A], [PATIENT_04]) first.
- *Troubleshooting*: In Chapter 7 high-volume admissions, keep MAX_EMAILS_PER_RUN set to 20 so timed batch runs never exhaust daily Workspace MailApp quotas.

## Permanent Safeguards (Table BM.5)
- **1. Dedicated Chrome Profile Isolation (/u/0/)**: Prevents "Sorry, unable to open the file at this time" and multi-account OAuth permission loops.
- **2. LockService.getScriptLock() on Every ID Sequence**: Prevents duplicate Reference/PO/Leave IDs when simultaneous form submissions collide.
- **3. Bot-Immune Two-Step Approval (doGet → Confirmation → doPost)**: Prevents corporate email security scanners (Safelinks/Defender) from auto-approving leave or POs by prefetching GET links.
- **4. Daily MailApp Quota Guard & Least-Privilege Drive ACLs**: Monitors MailApp.getRemainingDailyQuota() (100 vs 1,500) and blocks accidental public folder exposure.
- **5. Permanent Production Portal Endpoints (/kit/ch00–ch10)**: Uses permanent static custom domain https://ait.com.ng/kit/chXX with zero-password chapter isolation.
