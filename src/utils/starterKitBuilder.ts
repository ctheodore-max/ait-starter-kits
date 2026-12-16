import JSZip from 'jszip';
import type { CalibrationConfig, ChapterData, StarterKitFile } from '../types/book.ts';
import {
  BOOK_METADATA,
  CURRENCY_PRESETS,
  IMPLEMENTATION_STEPS,
  TABLE_BM1_SCRIPTS_SUMMARY,
  TABLE_BM5_SAFEGUARDS,
  TABLE_FM5_REPOSITORY_INDEX,
} from '../data/frontAndBackMatter.ts';

export const DEFAULT_CALIBRATION: CalibrationConfig = {
  organisationName: 'Your Institution',
  adminEmail: 'registry-admin@institution.org',
  currencyCode: 'USD',
  currencySymbol: '$',
  localeString: 'en-US',
  yearPrefix: '2027',
};

export const CH4_SIDEBAR_HTML = [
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
  '</html>',
].join('\n');

function sanitizeFilename(input: string): string {
  return input
    .replace(/[\[\]]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function escapeCsvCell(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function applyCalibrationToScript(
  rawCode: string,
  config: CalibrationConfig
): string {
  const domain = config.adminEmail.includes('@')
    ? config.adminEmail.split('@')[1].trim() || 'institution.org'
    : 'institution.org';

  let updated = rawCode;
  updated = updated.replace(
    /CURRENCY_SYMBOL:\s*(['"])[^'"]*\1/g,
    `CURRENCY_SYMBOL: '${config.currencySymbol.replace(/'/g, "\\'")}'`
  );
  updated = updated.replace(
    /CURRENCY_CODE:\s*(['"])[^'"]*\1/g,
    `CURRENCY_CODE: '${config.currencyCode.replace(/'/g, "\\'")}'`
  );
  updated = updated.replace(
    /LOCALE:\s*(['"])[^'"]*\1/g,
    `LOCALE: '${config.localeString.replace(/'/g, "\\'")}'`
  );
  updated = updated.replace(/@institution\.org/g, `@${domain}`);

  const banner = [
    `// ============================================================================`,
    `// AIT Companion Starter Kit — Calibrated Build`,
    `// Organisation: ${config.organisationName}`,
    `// Administrator Email: ${config.adminEmail}`,
    `// Currency / Locale: ${config.currencyCode} (${config.currencySymbol}) · ${config.localeString}`,
    `// Pre-Flight Rule: Open ONLY inside a single-account /u/0/ Chrome profile.`,
    `// ============================================================================`,
    '',
  ].join('\n');

  return banner + updated;
}

export function buildRootImplementationGuide(config: CalibrationConfig): string {
  const lines: string[] = [
    `# AIT Companion Starter Kit — Master Implementation Guide`,
    ``,
    `- **Monograph**: ${BOOK_METADATA.title} by ${BOOK_METADATA.author}`,
    `- **Repository Payload**: \`${BOOK_METADATA.qrPayload}\``,
    `- **Canonical URL**: ${BOOK_METADATA.canonicalPortalUrl}`,
    `- **Calibrated Organisation**: ${config.organisationName}`,
    `- **Administrator Contact**: ${config.adminEmail}`,
    `- **Currency & Locale**: ${config.currencyCode} (${config.currencySymbol}) · ${config.localeString}`,
    ``,
    `## Step A — Dedicated Browser Profile Rule (CRITICAL)`,
    `Before opening Google Sheets, AutoCrat, or Apps Script, open a Chrome/Edge Profile signed into ONLY ONE Google Workspace or Gmail account and verify \`/u/0/\` in the URL bar.`,
    ``,
    `## Master Repository Directory (Table FM.5)`,
    `| Folder | Chapter | Script Engine | Master Sheet | ID Format |`,
    `| :--- | :--- | :--- | :--- | :--- |`,
    ...TABLE_FM5_REPOSITORY_INDEX.map(
      (r) => `| ${r.folder} | ${r.chapter} | ${r.script} | ${r.sheet} | ${r.idFormat} |`
    ),
    ``,
    `## Step-by-Step Deployment Sequence`,
    ...IMPLEMENTATION_STEPS.flatMap((step) => [
      `### ${step.stepNumber}: ${step.title} (${step.phase})`,
      `> **${step.criticalRule}**`,
      step.description,
      ...step.checklistItems.map((c) => `- [ ] ${c}`),
      `- *Troubleshooting*: ${step.troubleshootingTip}`,
      ``,
    ]),
    `## Permanent Safeguards (Table BM.5)`,
    ...TABLE_BM5_SAFEGUARDS.map((s) => `- **${s.safeguard}**: ${s.failurePrevented}`),
    ``,
  ];
  return lines.join('\n');
}

export function buildStarterKitFiles(
  chapters: ChapterData[],
  config: CalibrationConfig = DEFAULT_CALIBRATION
): StarterKitFile[] {
  const files: StarterKitFile[] = [];

  files.push({
    relativePath: 'README_IMPLEMENTATION_GUIDE.md',
    chapterNumber: null,
    category: 'guide',
    filename: 'README_IMPLEMENTATION_GUIDE.md',
    content: buildRootImplementationGuide(config),
  });

  const accessCardContent = [
    `COMPANION ACCESS CARD FM.1 — VERIFIED PRINT QR & REPOSITORY STRUCTURE`,
    `====================================================================`,
    `Series               : ${BOOK_METADATA.seriesTitle}`,
    `Canonical Portal URL : ${BOOK_METADATA.canonicalPortalUrl}`,
    `QR Verification Code : ${BOOK_METADATA.qrPayload}`,
    `Live Static Portal   : https://ait.com.ng/starter-kit (GitHub Pages · Zero Password)`,
    `Unified Edition      : Complete Practical Handbook (Front Matter, Ch. 0–10 & Back Matter)`,
    ``,
    `3-MINUTE "MAKE A COPY" WORKFLOW:`,
    `1. Open your dedicated /u/0/ Chrome profile (Step A Rule).`,
    `2. Create the canonical 5-folder Google Drive skeleton (/AIT_[Domain]_System/).`,
    `3. Import the chapter Sheet CSV headers into 02_Databases (or Copy Row 1 Headers -> Cell A1 -> Data -> Split text to columns -> Detect automatically, Comma, Semicolon, or Custom).`,
    `4. Create the Google Docs Merge Template in 03_Templates.`,
    `5. Paste the calibrated .gs file into Extensions -> Apps Script, update CONFIG IDs, and authorise.`,
    ``,
    `SCRIPTS & TRIGGER SCHEDULE (TABLE BM.1):`,
    ...TABLE_BM1_SCRIPTS_SUMMARY.map(
      (row) => `- ${row.chapter} | ${row.script} | Trigger: ${row.trigger} | Sequence: ${row.sequenceKey}`
    ),
  ].join('\n');

  files.push({
    relativePath: 'COMPANION_ACCESS_CARD_FM1.txt',
    chapterNumber: null,
    category: 'guide',
    filename: 'COMPANION_ACCESS_CARD_FM1.txt',
    content: accessCardContent,
  });

  const currencyCsv = [
    'Region,Currency_Code,Symbol,Locale,Statutory_Framework,Sample_Thresholds',
    ...CURRENCY_PRESETS.map((p) =>
      [
        p.countryOrRegion,
        p.currencyCode,
        p.currencySymbol,
        p.localeString,
        p.statutoryFramework,
        p.sampleThreshold,
      ]
        .map(escapeCsvCell)
        .join(',')
    ),
  ].join('\n');

  files.push({
    relativePath: 'TABLE_BM4_CURRENCY_CALIBRATION.csv',
    chapterNumber: null,
    category: 'schema',
    filename: 'TABLE_BM4_CURRENCY_CALIBRATION.csv',
    content: currencyCsv,
  });

  for (const ch of chapters) {
    const folder = ch.starterKitFolder;

    // 1. Calibrated Google Apps Script (.gs)
    files.push({
      relativePath: `${folder}/${ch.scriptFilename}`,
      chapterNumber: ch.chapterNumber,
      category: 'script',
      filename: ch.scriptFilename,
      content: applyCalibrationToScript(ch.scriptCode, config),
    });

    // 1b. Standalone Sidebar.html UI file paired with Chapter 4 AGATS_Console.gs
    if (ch.chapterNumber === 4) {
      files.push({
        relativePath: `${folder}/Sidebar.html`,
        chapterNumber: ch.chapterNumber,
        category: 'script',
        filename: 'Sidebar.html',
        content: CH4_SIDEBAR_HTML,
      });
    }

    // 2. Google Docs AutoCrat Merge Template (.txt)
    const templateFilename = `${sanitizeFilename(ch.docTemplateName)}.txt`;
    files.push({
      relativePath: `${folder}/${templateFilename}`,
      chapterNumber: ch.chapterNumber,
      category: 'template',
      filename: templateFilename,
      content: `${config.organisationName.toUpperCase()}\n${ch.docTemplateContent}\n`,
    });

    // 3. Sheet CSV Header Schemas (one CSV per tab)
    for (const tab of ch.sheetSchemas) {
      const csvFilename = `${sanitizeFilename(ch.workbookName)}__${sanitizeFilename(tab.tabName)}_Schema.csv`;
      const headerRow = tab.columns.map((c) => escapeCsvCell(c.header)).join(',');
      const typeRow = tab.columns.map((c) => escapeCsvCell(`[TYPE: ${c.typeAndValidation}]`)).join(',');
      files.push({
        relativePath: `${folder}/${csvFilename}`,
        chapterNumber: ch.chapterNumber,
        category: 'schema',
        filename: csvFilename,
        content: `${headerRow}\n${typeRow}\n`,
      });
    }

    // 4. Privacy-First Gemini Prompts & 4-Gate Privacy Shield (.md)
    const promptMd = [
      `# Chapter ${ch.chapterNumber} — Responsible AI Prompt Pack & 4-Gate Privacy Shield`,
      ``,
      `**Domain**: ${ch.title} (${ch.sectorDomain})`,
      `**Calibrated Organisation**: ${config.organisationName}`,
      ``,
      `## The AIT 4-Gate Privacy Shield`,
      ...ch.privacyShield.map(
        (g) => `- **${g.gateName}**: ${g.protocolAction} *(Example: ${g.chapterExample})*`
      ),
      ``,
      `## Verified Prompt Templates`,
      ...ch.aiPrompts.flatMap((p) => [
        `### ${p.title} [${p.framework}]`,
        `- **Use Case**: ${p.useCase}`,
        `- **Mandatory Redaction Targets**: ${p.redactionTargets.join(', ')}`,
        ``,
        '```text',
        p.promptText,
        '```',
        ``,
      ]),
    ].join('\n');

    files.push({
      relativePath: `${folder}/AI_Privacy_Prompts_and_4Gate_Shield.md`,
      chapterNumber: ch.chapterNumber,
      category: 'prompt',
      filename: 'AI_Privacy_Prompts_and_4Gate_Shield.md',
      content: promptMd,
    });

    // 5. Chapter Build Lab Checklist (.md)
    const chapterGuide = [
      `# Chapter ${ch.chapterNumber} Build Lab — ${ch.title}`,
      ``,
      `- **Drive Root Folder**: \`${ch.driveRootFolder}\``,
      `- **Master Workbook**: \`${ch.workbookName}\``,
      `- **Doc Template**: \`${ch.docTemplateName}\``,
      `- **Apps Script Engine**: \`${ch.scriptFilename}\``,
      `- **Trigger Architecture**: ${ch.triggerType}`,
      `- **Atomic ID Format**: \`${ch.idFormat}\``,
      ``,
      `## 18-Part Standardised Build Lab (Subsections A–R)`,
      ...ch.buildLabSubsections.flatMap((sub) => [
        `### Subsection ${sub.code}: ${sub.title}`,
        sub.summary,
        ...sub.instructions.map((ins) => `- [ ] ${ins}`),
        ``,
      ]),
    ].join('\n');

    files.push({
      relativePath: `${folder}/CHAPTER_${String(ch.chapterNumber).padStart(2, '0')}_BUILD_LAB.md`,
      chapterNumber: ch.chapterNumber,
      category: 'guide',
      filename: `CHAPTER_${String(ch.chapterNumber).padStart(2, '0')}_BUILD_LAB.md`,
      content: chapterGuide,
    });
  }

  return files;
}

export async function buildStarterKitZipBlob(
  chapters: ChapterData[],
  config: CalibrationConfig = DEFAULT_CALIBRATION
): Promise<Blob> {
  const zip = new JSZip();
  const root = zip.folder('AIT_Companion_Starter_Kit');
  if (!root) {
    throw new Error('Failed to initialise ZIP root directory.');
  }

  const files = buildStarterKitFiles(chapters, config);
  for (const file of files) {
    root.file(file.relativePath, file.content);
  }

  return zip.generateAsync({ type: 'blob' });
}

export function buildStructuredMarkdownExport(
  chapters: ChapterData[],
  _scope: 'complete' = 'complete'
): string {
  const selected = chapters;
  const headerTitle = 'Complete Single-Volume Practical Handbook (Front Matter, Chapters 0–10 & Back Matter)';

  const sections: string[] = [
    `# ${BOOK_METADATA.title}`,
    `## ${headerTitle}`,
    `Author: ${BOOK_METADATA.author} | ${BOOK_METADATA.edition}`,
    ``,
    ...BOOK_METADATA.manifestoQuotes.map((q) => `> ${q}`),
    ``,
    `---`,
    ``,
  ];

  for (const ch of selected) {
    sections.push(`# Chapter ${ch.chapterNumber}: ${ch.title}`);
    sections.push(`### ${ch.subtitle} (${ch.bookPages} | ${ch.pdfPages})`);
    sections.push(`**Case Institution**: ${ch.caseStudyOrg} | **Outcome**: ${ch.annualSavingsHeadline}`);
    sections.push(``);
    sections.push(`## Learning Objectives`);
    sections.push(...ch.learningObjectives.map((o) => `- ${o}`));
    sections.push(``);
    sections.push(`## Introduction`);
    sections.push(...ch.introduction);
    sections.push(``);
    sections.push(`## ROI Benchmark`);
    sections.push(...ch.roiMetrics.map((m) => `- **${m.metric}**: ${m.baselineManual} -> ${m.postAitAutomated} (${m.impactDelta})`));
    sections.push(``);
    sections.push(`## Production Apps Script (${ch.scriptFilename})`);
    sections.push('```javascript');
    sections.push(ch.scriptCode);
    sections.push('```');
    sections.push(``);
    sections.push(`## AutoCrat Merge Template (${ch.docTemplateName})`);
    sections.push('```text');
    sections.push(ch.docTemplateContent);
    sections.push('```');
    sections.push(``);
    sections.push(`## AI Prompt Lab`);
    for (const p of ch.aiPrompts) {
      sections.push(`### ${p.title} (${p.framework})`);
      sections.push('```text');
      sections.push(p.promptText);
      sections.push('```');
    }
    sections.push(``);
    sections.push(`---`);
    sections.push(``);
  }

  return sections.join('\n');
}
