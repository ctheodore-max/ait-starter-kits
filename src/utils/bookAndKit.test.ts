import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import JSZip from 'jszip';
import { ALL_CHAPTERS } from '../data/allChapters.ts';
import { BEGINNER_QUICK_CONCEPTS, CHAPTER_ENHANCEMENTS } from '../data/bestsellerEnhancements.ts';
import {
  BOOK_METADATA,
  CURRENCY_PRESETS,
  IMPLEMENTATION_STEPS,
  TABLE_FM0A_ROI_PORTFOLIO,
  TABLE_FM5_REPOSITORY_INDEX,
} from '../data/frontAndBackMatter.ts';
import { AuthorSecurityService } from '../server/tokenSecurity.ts';
import { createAppServer } from '../../server.ts';
import {
  buildPortalChapterUrl,
  generateAllChapterQrZip,
  generateChapterQrPngBytes,
  parsePortalHash,
  parsePortalLocation,
  sanitizePublicPortalBaseUrl,
} from './qrPortalHelper.ts';
import { CLIENT_DEFAULT_CALIBRATION, calibrateSingleScriptText } from './clientHelpers.ts';
import {
  applyCalibrationToScript,
  buildStarterKitFiles,
  buildStarterKitZipBlob,
  buildStructuredMarkdownExport,
  DEFAULT_CALIBRATION,
} from './starterKitBuilder.ts';
import { buildSingleChapterReaderPayload } from './staticReaderPayload.ts';

function assertCleanUsdDefault(text: string, contextLabel: string): void {
  assert.ok(
    text.includes('$') && /USD/i.test(text),
    `${contextLabel} must use clean USD ($) global baseline: got "${text}"`
  );
  assert.ok(
    !text.includes('₦') && !/equiv\./i.test(text),
    `${contextLabel} must not contain parenthetical Naira or equiv. disclosures: got "${text}"`
  );
}

test('Book dataset covers Chapters 0 through 10 cleanly with Global USD defaults and zero 2026/bestseller text', () => {
  assert.equal(ALL_CHAPTERS.length, 11);
  assert.deepEqual(
    ALL_CHAPTERS.map((c) => c.chapterNumber),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  );

  const part1 = ALL_CHAPTERS.filter((c) => c.part === 1);
  const part2 = ALL_CHAPTERS.filter((c) => c.part === 2);
  assert.deepEqual(
    part1.map((c) => c.chapterNumber),
    [0, 1, 2, 3, 4, 5]
  );
  assert.deepEqual(
    part2.map((c) => c.chapterNumber),
    [6, 7, 8, 9, 10]
  );

  assertCleanUsdDefault(BOOK_METADATA.publisherPromise, 'BOOK_METADATA.publisherPromise');
  assert.ok(!/bestseller|amazon/i.test(BOOK_METADATA.title + BOOK_METADATA.subtitle + BOOK_METADATA.publisherPromise));
  assert.equal(CURRENCY_PRESETS[0].currencyCode, 'USD');

  for (const ch of ALL_CHAPTERS) {
    assert.equal(ch.buildLabSubsections.length, 18, `Chapter ${ch.chapterNumber} must have Subsections A–R`);
    assert.equal(ch.privacyShield.length, 4, `Chapter ${ch.chapterNumber} must have 4-Gate Privacy Shield`);
    assert.ok(ch.aiPrompts.length >= 3, `Chapter ${ch.chapterNumber} must include at least 3 AI prompts`);
    assert.ok(ch.scriptCode.length > 100, `Chapter ${ch.chapterNumber} script code must be complete`);
    assertCleanUsdDefault(ch.annualSavingsHeadline, `Ch.${ch.chapterNumber} headline`);
    assert.ok(!/bestseller|amazon/i.test(ch.scriptCode), `Chapter ${ch.chapterNumber} script must avoid bestseller/Amazon copy`);
  }
});

test('Canonical script filenames and folder names match Access Card Table FM.5 & Global USD ROI Portfolio', () => {
  assert.equal(TABLE_FM5_REPOSITORY_INDEX.length, 11);
  ALL_CHAPTERS.forEach((ch, idx) => {
    const fm5 = TABLE_FM5_REPOSITORY_INDEX[idx];
    assert.equal(ch.starterKitFolder, fm5.folder);
    assert.ok(fm5.script.startsWith(ch.scriptFilename));
    if (ch.chapterNumber === 4) {
      assert.ok(fm5.script.includes('Sidebar.html'));
    }
  });

  assert.equal(TABLE_FM0A_ROI_PORTFOLIO.length, 11);
  for (const row of TABLE_FM0A_ROI_PORTFOLIO) {
    assertCleanUsdDefault(row.savings, `FM0A ${row.chapter} savings`);
  }
});

const LIVE_PORTAL_URL = 'https://ait.com.ng';
const DOCX_REL_PORTAL_URL = 'https://ait.com.ng';

test('Extracted unabridged academic monograph dataset (fullPdfBook.json) is complete, typo-free, and USD-clean', () => {
  const raw = fs.readFileSync(path.resolve(process.cwd(), 'src/data/fullPdfBook.json'), 'utf8');
  assert.ok(!raw.includes('?kit='), 'fullPdfBook.json must not contain legacy ?kit= placeholders');
  assert.ok(!raw.includes('ait-handbook.org'), 'fullPdfBook.json must not contain dead ait-handbook.org links');
  assert.ok(!/ais-pre-[a-z0-9-]+/i.test(raw), 'fullPdfBook.json must not contain ephemeral ais-pre Cloud Run URLs');
  assert.ok(!/\.run\.app/i.test(raw), 'fullPdfBook.json must not contain ephemeral .run.app URLs');
  assert.ok(!/ait-\s+handbook/i.test(raw), 'fullPdfBook.json must not contain split ait- handbook domain typos');
  assert.ok(!raw.includes('[YOUR-CUSTOM-DOMAIN.ORG]') && !raw.includes('your-custom-domain.org'), 'fullPdfBook.json must replace all custom-domain placeholders with ait.com.ng');
  assert.ok(raw.includes(`${LIVE_PORTAL_URL}/kit/ch00`), 'fullPdfBook.json must use permanent https://ait.com.ng domain');
  assert.ok(!raw.includes('[PRE-PRESS ACTION'), 'fullPdfBook.json must strip all [PRE-PRESS ACTION] editorial brackets');
  assert.ok(!/bestseller|amazon/i.test(raw), 'fullPdfBook.json must contain zero bestseller or Amazon references');
  assert.ok(!raw.includes('AIT-COMPANION-V2026'), 'fullPdfBook.json must use 2027 per-chapter QR wording');
  assert.ok(
    !raw.includes('Timesta mp') &&
      !raw.includes('Archi ve') &&
      !raw.includes('_Syste m') &&
      !raw.includes('AIT_Correspondence_Regist er') &&
      !raw.includes('staffrequests') &&
      !raw.includes('Depa rtment_Directory') &&
      !raw.includes('0for') &&
      !raw.includes('0licensing'),
    'Broken PDF word wraps and number-glitches must be cleaned'
  );

  const book = JSON.parse(raw) as {
    frontMatter: unknown[];
    chapters: Record<string, { type: string; text?: string; title?: string; lines?: string[] }[]>;
    backMatter: { type: string; text?: string }[];
    endMatter?: { type: string; text?: string; rows?: string[][] }[];
  };

  assert.ok(book.frontMatter.length >= 36, 'Front matter must preserve streamlined executive manifesto, ROI sheet, Table FM.0, Pillars, Maturity Model, and Access Card FM.1');
  assert.ok(book.backMatter.length >= 44, 'Back matter must preserve Tables BM.1–BM.7 plus relocated Instructor & Academic Appendix (Table BM.8)');
  assert.ok(Array.isArray(book.endMatter) && book.endMatter.length >= 4, 'End Matter must store consolidated Unified Master Glossary');

  for (let ch = 0; ch <= 10; ch += 1) {
    const blocks = book.chapters[String(ch)];
    assert.ok(blocks && blocks.length >= 130, `Chapter ${ch} must preserve full unabridged sections`);
    const joined = JSON.stringify(blocks);
    assert.ok(joined.includes('1. Learning Objectives'), `Chapter ${ch} missing Learning Objectives`);
    assert.ok(joined.includes('16. References'), `Chapter ${ch} missing APA 7th References`);

    const tableNums = blocks
      .filter((b) => b.type === 'heading' && /^Table\s+\d+\.\d+/.test(b.text || ''))
      .map((b) => b.text!.match(/^Table\s+\d+\.(\d+)/)![1]);
    assert.deepEqual(
      tableNums,
      tableNums.map((_, i) => String(i + 1)),
      `Chapter ${ch} has non-contiguous Table numbering: ${tableNums.join(',')}`
    );

    const gsBlocks = blocks.filter(
      (b) =>
        b.type === 'code' &&
        !/^HTML FILE/i.test(b.title || '') &&
        (/^GOOGLE APPS SCRIPT/i.test(b.title || '') || /function\s+\w+\(/.test((b.lines || []).join('\n')))
    );
    assert.ok(gsBlocks.length >= 1, `Chapter ${ch} must contain compiled Apps Script code blocks`);
    for (const gb of gsBlocks) {
      const code = (gb.lines || []).join('\n');
      assert.doesNotThrow(() => new vm.Script(code), `Chapter ${ch} script "${gb.title}" failed syntax check`);
      assert.ok(!/targetRow\s*-\s*1|lastRow\s*-\s*1/.test(code), `Chapter ${ch} script must not rely on brittle row-1 ID math`);
      if (code.includes('body.replaceText(')) {
        assert.ok(code.includes('escapeReplacement_('), `Chapter ${ch} body.replaceText must escape $ via escapeReplacement_`);
      }
      if (code.includes('runDaily30DayLeaveCheck')) {
        assert.ok(code.includes('LockService.getScriptLock()'), 'runDaily30DayLeaveCheck must hold LockService');
        assert.ok(code.includes('MailApp.getRemainingDailyQuota() < 1'), 'runDaily30DayLeaveCheck must enforce daily MailApp quota guard');
      }
    }

    if (ch === 4) {
      const htmlBlock = blocks.find((b) => b.type === 'code' && /Sidebar\.html/i.test(b.title || ''));
      assert.ok(htmlBlock, 'Chapter 4 must contain Sidebar.html code block');
      assert.ok((htmlBlock.lines || []).join('\n').trimStart().startsWith('<!DOCTYPE html>'));
    }
  }

  for (const ch of ALL_CHAPTERS) {
    assert.doesNotThrow(() => new vm.Script(ch.scriptCode), `Starter Kit Ch.${ch.chapterNumber} ${ch.scriptFilename} syntax check failed`);
    assert.ok(!/targetRow\s*-\s*1/.test(ch.scriptCode), `Starter Kit Ch.${ch.chapterNumber} must use PropertiesService IDs`);
    if (ch.scriptCode.includes('body.replaceText(')) {
      assert.ok(ch.scriptCode.includes('escapeReplacement_('), `Starter Kit Ch.${ch.chapterNumber} replaceText must use escapeReplacement_`);
    }
    if (ch.scriptCode.includes('escapeReplacement_')) {
      assert.ok(
        ch.scriptCode.includes('.replace(/\\$/g,'),
        `Starter Kit Ch.${ch.chapterNumber} escapeReplacement_ must escape literal dollar signs (/\\$/g)`
      );
    }
  }
  assert.ok(ALL_CHAPTERS[0].scriptCode.includes('function generateNativePdfFallback_('), 'Ch. 0 script must provide generateNativePdfFallback_');
  for (const chNum of [1, 2, 3, 4, 8]) {
    assert.ok(ALL_CHAPTERS[chNum].scriptCode.includes('generateNativePdfFallback_'), `Ch. ${chNum} script must cross-reference generateNativePdfFallback_`);
  }
  assert.ok(ALL_CHAPTERS[10].scriptCode.includes('certUrl'), 'Ch. 10 script must document certUrl parameter');

  assert.ok(JSON.stringify(book.chapters['0']).includes('generateNativePdfFallback_'), 'Ch. 0 book text must include generateNativePdfFallback_');
  assert.ok(JSON.stringify(book.chapters['1']).includes('Shadow IT'), 'Ch. 1 must include Shadow IT & Lock-In governance');
  assert.ok(JSON.stringify(book.chapters['3']).includes('Armbrust et al., 2010'), 'Ch. 3 must cite cloud platform lock-in scholarship');
  assert.ok(JSON.stringify(book.chapters['4']).includes('Parasuraman & Manzey, 2010'), 'Ch. 4 must cite Parasuraman & Manzey (2010)');
  assert.ok(JSON.stringify(book.chapters['4']).includes('Sidebar.html'), 'Ch. 4 must document companion Sidebar.html');
  assert.ok(JSON.stringify(book.chapters['6']).includes('Parasuraman & Manzey, 2010'), 'Ch. 6 must cite Parasuraman & Manzey (2010)');
  assert.ok(JSON.stringify(book.chapters['9']).includes('Bank_Account_Number'), 'Ch. 9 must rename Account_Number cleanly');
  const ch10CodeLines = book.chapters['10'].filter((b) => b.type === 'code').flatMap((b) => b.lines || []);
  assert.ok(!ch10CodeLines.some((ln) => ln.trim() === 'Africa/Lagos).'), 'Ch. 10 docblock must not contain orphaned Africa/Lagos). line');
  assert.ok(!ch10CodeLines.some((ln) => /\*\s+\*\s+\*/.test(ln)), 'Ch. 10 docblock must not contain stray box-border asterisks');
  assert.ok(JSON.stringify(book.backMatter).includes('Section 14 Workbook Exercises'), 'Back Matter Sec. 6 must cite Section 14 Workbook Exercises');
  assert.ok(!JSON.stringify(book.backMatter).includes('Section 15 Workbook Exercises'), 'Back Matter Sec. 6 must not cite Section 15');
  assert.ok(JSON.stringify(book.backMatter).includes('Table BM.6A'), 'Back Matter must include Table BM.6A QUERY() telemetry formulas');
  assert.ok(JSON.stringify(book.backMatter).includes("WHERE I > 5000 AND K = 'PENDING_APPROVAL'"), 'Table BM.6A QUERY must reference $5,000 USD column I threshold');
  assert.ok(JSON.stringify(book.backMatter).includes('=QUERY('), 'Back Matter Table BM.6A must include live =QUERY( formulas');
  assert.ok(JSON.stringify(book.backMatter).includes('Table BM.6'), 'Back Matter must include Table BM.6 Instructor Solutions');
  assert.ok(JSON.stringify(book.backMatter).includes('Table BM.7'), 'Back Matter must include Table BM.7 100-Point Rubric');
  assert.ok(JSON.stringify(book.backMatter).includes('Table BM.8'), 'Back Matter Instructor Appendix must host relocated Curriculum Pacing Map (Table BM.8)');
  assert.ok(!JSON.stringify(book.chapters).includes('Chapter Glossary'), 'Chapters 0–10 must contain zero per-chapter glossaries');
  assert.ok(JSON.stringify(book.endMatter).includes('Table EM.1'), 'End Matter must include Table EM.1 Unified Master Glossary');
  assert.ok(JSON.stringify(book.endMatter).includes('Back Cover Copy'), 'End Matter must include Back Cover Copy');
  assert.ok(JSON.stringify(book.backMatter).includes('INSTRUCTOR & ENTERPRISE L&D ADOPTION KIT'), 'Back Matter Instructor Appendix must include Instructor & Enterprise L&D Adoption Kit');

  // Batch 1 specific editorial, narrative, currency, and typo checks
  const fmJson = JSON.stringify(book.frontMatter);
  assert.ok(fmJson.includes('The Zero-Cost Digital Office'), 'Front Matter must use updated main book title');
  assert.ok(fmJson.includes('Automate Workflows, Eliminate Paper Bottlenecks, and Deploy Responsible AI Using Free Cloud Tools'));
  assert.ok(fmJson.includes('Executive Manifesto:'), 'Front Matter must open with 1-Page Executive Manifesto');
  assert.ok(fmJson.includes('Table FM.0'), 'Front Matter must include Quick-Start Problem Selector (Table FM.0)');
  assert.ok(fmJson.includes('Monitoring and Evaluation') && !fmJson.includes('Monitoringand Evaluation'));
  assert.ok(!fmJson.includes('Curriculum & Training Pacing Map'), 'Curriculum Pacing Map must be moved out of Front Matter');
  assert.ok(!fmJson.includes('Author’s Note on Institutional Case Studies'), 'Composite Case Studies Note must be moved out of Front Matter');
  assert.ok(!fmJson.includes('Writing Philosophy, Research Standards'), 'Academic Research Standards must be moved out of Front Matter');
  assert.ok(fmJson.indexOf('Executive Manifesto:') < fmJson.indexOf('EXECUTIVE ROI CHEAT SHEET'));
  assert.ok(fmJson.indexOf('EXECUTIVE ROI CHEAT SHEET') < fmJson.indexOf('Table FM.0'));

  for (const chKey of ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']) {
    const chJson = JSON.stringify(book.chapters[chKey]);
    assert.ok(chJson.includes('EXECUTIVE FAST-TRACK'), `Chapter ${chKey} Section 7 must include Executive Fast-Track banner`);
    assert.ok(!/<td\s+colspan\s*=/i.test(chJson), `Chapter ${chKey} must not contain raw <td colspan=2/> HTML tags`);
    if (['3', '4', '5', '6', '7', '8'].includes(chKey)) {
      assert.ok(!chJson.includes('₦') && !/\bNaira\b/.test(chJson), `Chapter ${chKey} must use clean global USD instead of Naira`);
    }
  }
  assert.ok(JSON.stringify(book.chapters['0']).includes('Dr. Clara Mensah'), 'Chapter 0 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['1']).includes('Samuel Adebayo'), 'Chapter 1 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['2']).includes('Amina Okonkwo'), 'Chapter 2 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['3']).includes('Engr. Tunde Bakare'), 'Chapter 3 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['4']).includes('Dr. Ngozi Eze'), 'Chapter 4 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['5']).includes('Beatrice Adeyemi'), 'Chapter 5 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['6']).includes('Mrs. Funke Adeyemo'), 'Chapter 6 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['7']).includes('Dr. Emmanuel Osei'), 'Chapter 7 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['8']).includes('Chidinma Nwosu'), 'Chapter 8 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['9']).includes('Dr. Samuel Okafor'), 'Chapter 9 case study must include named protagonist');
  assert.ok(JSON.stringify(book.chapters['10']).includes('Dr. Aris Thorne'), 'Chapter 10 case study must include named protagonist');

  assert.ok(!JSON.stringify(book.chapters['1']).includes('Bank Bank Account Identifier'), 'Ch. 1 Sec 8.3 typo must be fixed');
  assert.ok(!JSON.stringify(book.chapters['2']).includes('Docum ent Title'), 'Ch. 2 Table 2.10 typo must be fixed');
  assert.ok(JSON.stringify(book.chapters['2']).includes('Document Title'));

  // Batch 2 specific code, CSS, HTML & Table 3.1 checks
  const ch3Json = JSON.stringify(book.chapters['3']);
  assert.ok(ch3Json.includes('on smartphones') && ch3Json.includes('send email'), 'Ch. 3 Table 3.1 spacing typos must be fixed');
  assert.ok(!ch3Json.includes('onsmartphones') && !ch3Json.includes('sendemail'));
  assert.ok(ch3Json.includes('getDispatchEmail_') && ch3Json.includes('escapeReplacement_'), 'Ch. 3 scripts must externalise email config and include escapeReplacement_');

  const ch4Json = JSON.stringify(book.chapters['4']);
  assert.ok(!ch4Json.includes('courierspend') && !ch4Json.includes('percycle') && !ch4Json.includes('mailinglists') && !ch4Json.includes('andlogs'));
  assert.ok(ch4Json.includes('/** Loads standalone Sidebar.html via HtmlService (Full-Stack Apps Script Bridge). */'), 'Ch. 4 AGATS_Console.gs Sidebar.html comment must be unbroken');
  const ch4SidebarCode = book.chapters['4'].find((b) => b.type === 'code' && /Sidebar\.html/i.test(b.title || ''));
  assert.ok(ch4SidebarCode, 'Ch. 4 Sidebar.html block must exist');
  const ch4ScriptMatch = (ch4SidebarCode.lines || []).join('\n').match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(ch4ScriptMatch, 'Ch. 4 Sidebar.html must contain embedded <script>');
  assert.doesNotThrow(() => new vm.Script(ch4ScriptMatch![1]), 'Ch. 4 Sidebar.html embedded JS must parse cleanly');

  const ch5Json = JSON.stringify(book.chapters['5']);
  assert.ok(!ch5Json.includes('background- color:') && ch5Json.includes('background-color: #15803d;'), 'Ch. 5 CSS background-color must be fixed');
  assert.ok(ch5Json.includes('<option value=\\"Administrative Circular\\">Administrative Circular</option>'), 'Ch. 5 option value must not wrap across lines');
  assert.ok(!ch5Json.includes('leakexposure') && !ch5Json.includes('withdynamic') && !ch5Json.includes('deployedas'));
  const ch5GsCode = book.chapters['5'].find((b) => b.type === 'code' && /Digital_Correspondence_Engine\.gs/i.test(b.title || ''));
  assert.ok(ch5GsCode, 'Ch. 5 Digital_Correspondence_Engine.gs block must exist');
  const ch5GsText = (ch5GsCode.lines || []).join('\n');
  const ch5ScriptMatch = ch5GsText.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  assert.ok(ch5ScriptMatch, 'Ch. 5 Web App HTML must contain embedded <script>');
  assert.doesNotThrow(() => new vm.Script(ch5ScriptMatch![1]), 'Ch. 5 Digital_Correspondence_Engine.gs embedded JS must parse with zero broken strings');

  const batch2MdPath = path.resolve(process.cwd(), 'generated_books/Batch_2_Ch3_to_Ch5.md');
  assert.ok(fs.existsSync(batch2MdPath), 'Batch 2 verbatim markdown export must exist');
  const batch2Md = fs.readFileSync(batch2MdPath, 'utf8');
  assert.ok(batch2Md.includes('Engr. Tunde Bakare') && batch2Md.includes('Dr. Ngozi Eze') && batch2Md.includes('Beatrice Adeyemi'));
  assert.ok(!/bestseller|amazon/i.test(batch2Md));

  // Batch 3 specific Ch. 6-8 checks (metrics, spacing, Figure 6.1 spec, Table 7.7 ADM_APP_SEQ note)
  const ch6Json = JSON.stringify(book.chapters['6']);
  assert.ok(!ch6Json.includes('$9,161'), 'Ch. 6 narrative must harmonise $9,161 to $25,000 USD baseline / >$20,000 USD savings');
  assert.ok(ch6Json.includes('$25,000 USD per year') && ch6Json.includes('over $20,000 USD'));
  assert.ok(ch6Json.includes('Diagram Specification Note: Left-hand subfolder badges'), 'Ch. 6 Figure 6.1 specification note must be present');
  for (const typo of ['chaoticemail', 'auto-created5-subfolder', 'rowinstantly', 'Staffno direct', 'nameof', 'plantunit']) {
    assert.ok(!ch6Json.includes(typo), `Ch. 6 spacing typo "${typo}" must be fixed`);
  }

  const ch7Json = JSON.stringify(book.chapters['7']);
  assert.ok(!ch7Json.includes('$24,774'), 'Ch. 7 must harmonise $24,774 to $120,000 USD matching Table 7.4 and Figure 7.4');
  assert.ok(ch7Json.includes('Starter Kit Verification: Confirm ADM_APP_SEQ in /kit/ch07'), 'Ch. 7 Table 7.7 must confirm ADM_APP_SEQ clean start for APP-2027-1000');
  for (const typo of ['duringtrigger', 'Script Propertiesright', 'PropertiesService.getScriptProperties()right', 'pilottests', 'GPArange']) {
    assert.ok(!ch7Json.includes(typo), `Ch. 7 spacing typo "${typo}" must be fixed`);
  }

  const ch8Json = JSON.stringify(book.chapters['8']);
  assert.ok(!ch8Json.includes('$19,097'), 'Ch. 8 must harmonise $19,097 to $40,000 USD matching Figure 8.3 & FM.0');
  for (const typo of ['namedowners', 'onlyafter', '30-secsatisfaction', 'differsfrom', '/Unit Lead', 'redand']) {
    assert.ok(!ch8Json.includes(typo), `Ch. 8 spacing typo "${typo}" must be fixed`);
  }

  const batch3MdPath = path.resolve(process.cwd(), 'generated_books/Batch_3_Ch6_to_Ch8.md');
  assert.ok(fs.existsSync(batch3MdPath), 'Batch 3 verbatim markdown export must exist');
  const batch3Md = fs.readFileSync(batch3MdPath, 'utf8');
  assert.ok(batch3Md.includes('Mrs. Funke Adeyemo') && batch3Md.includes('Dr. Emmanuel Osei') && batch3Md.includes('Chidinma Nwosu'));
  assert.ok(!/bestseller|amazon/i.test(batch3Md));

  // Batch 4 specific Ch. 9, Ch. 10, Back Matter & End Matter checks
  const ch9Json = JSON.stringify(book.chapters['9']);
  assert.ok(ch9Json.includes('onFormSubmitProcess(e)') && ch9Json.includes('checkPendingApprovalsReminder()'), 'Ch. 9 Sec. 7.N trigger setup must be restored');
  assert.ok(ch9Json.includes('Who has access: Anyone'), 'Ch. 9 Sec. 7.N must document Web App access configuration');
  assert.ok(!ch9Json.includes('$645 USD') && !ch9Json.includes('$3,226 USD'), 'Ch. 9 Fig. 9.1 & 9.2 must replace Naira conversions with clean $5,000/$25,000 USD thresholds');
  assert.ok(ch9Json.includes('≤ $5,000 USD') && ch9Json.includes('$5,001–$25,000 USD') && ch9Json.includes('> $25,000 USD'));
  assert.ok(ch9Json.includes('Requisitioner_Email') && ch9Json.includes('Approver_Notes') && ch9Json.includes('Vendor_Tax_ID'));
  assert.ok(!ch9Json.includes('Vendor_TIN'), 'Ch. 9 Sec. 7.H must align Col O header to Vendor_Tax_ID');
  assert.ok(ch9Json.includes('CONFIG.CURRENCY_SYMBOL = \\"₦\\"'), 'Ch. 9 Sec. 7.O Nigeria Calibration Note must set currency symbol ₦');
  assert.ok(!ch9Json.includes('Verified against unit budget'), 'Ch. 9 Friction Gate input must not pre-fill rubber-stamp value');
  assert.ok(ch9Json.includes('Enter specific budget justification...'), 'Ch. 9 Friction Gate input must use required placeholder');
  assert.ok(!ch9Json.includes('$116,129') && !ch9Json.includes('$30,968') && ch9Json.includes('$200,000 USD'));
  for (const typo of ['Bank Account Identifier Bank Accounts', 'transactioncost', 'detailssit', 'deployedprior', 'fiscalgo-live', 'andconnect']) {
    assert.ok(!ch9Json.includes(typo), `Ch. 9 typo "${typo}" must be fixed`);
  }

  const ch10Json = JSON.stringify(book.chapters['10']);
  const calibMatches = ch10Json.match(/LOCALIZED REGIONAL CALIBRATION NOTE — GRANT RISK THRESHOLDS/g) || [];
  assert.equal(calibMatches.length, 1, 'Ch. 10 must contain exactly ONE grant calibration note after deleting 3 duplicates');
  for (const tag of ['<<PI_Name>>', '<<Human_Sub>>', '<<Risk_Score>>', '<<Tier>>']) {
    assert.ok(ch10Json.includes(tag), `Ch. 10 manuscript must specify merge tag ${tag}`);
    assert.ok(ALL_CHAPTERS[10].docTemplateContent.includes(tag), `Starter Kit /kit/ch10 Docs template must include ${tag}`);
  }
  assert.ok(!ch10Json.includes('Weighted ₦') && ch10Json.includes('Weighted USD ($)'));
  for (const typo of ['alignedwith', 'dayscompiling', 'inshared', 'Unaccessible', 'ofall', 'afterpilot', 'YYYYpersist', 'deployon']) {
    assert.ok(!ch10Json.includes(typo), `Ch. 10 typo "${typo}" must be fixed`);
  }

  const bmJson = JSON.stringify(book.backMatter);
  assert.ok(!bmJson.includes('Batch 4 Anchor') && !bmJson.includes('EDITORIAL NOTE FOR BATCH 4 FINALISATION'), 'Working draft notes must be cleaned');
  assert.ok(!bmJson.includes('grantrisk') && !bmJson.includes('/onGoogleFormSubmit'));
  const bmQrMatches = bmJson.match(/REFERENCE ARCHITECTURE — ZERO-PASSWORD SIGNED CHAPTER-LOCKED QR FLOW/g) || [];
  assert.equal(bmQrMatches.length, 1, 'Back Matter must contain exactly one Reference Architecture QR diagram');

  const emJson = JSON.stringify(book.endMatter);
  assert.ok(!emJson.includes('REFERENCE ARCHITECTURE — ZERO-PASSWORD SIGNED CHAPTER-LOCKED QR FLOW'), 'End Matter must not duplicate ASCII QR flow diagram');
  for (const typo of ['modernisedin', 'cleansand', 'injectscell', 'andemails', 'proceduralknow-how', 'copy ofan']) {
    assert.ok(!emJson.includes(typo), `End Matter typo "${typo}" must be fixed`);
  }
  const emTable = book.endMatter!.find((b) => b.type === 'table');
  assert.ok(emTable?.rows && emTable.rows.length > 100, 'Table EM.1 must consolidate 100+ terms');
  const stsRows = emTable!.rows!.slice(1).filter((r) => r[0].toLowerCase().includes('sociotechnical'));
  assert.equal(stsRows.length, 1, 'Table EM.1 must merge Sociotechnical Systems into one entry');
  assert.equal(stsRows[0][2], 'Ch. 0, 6, 10', 'Merged Sociotechnical Systems entry must cite Ch. 0, 6, 10');
  const terms = emTable!.rows!.slice(1).map((r) => r[0].toLowerCase());
  const sortedTerms = [...terms].sort((a, b) => a.localeCompare(b));
  assert.deepEqual(terms, sortedTerms, 'End Matter glossary terms must be strictly alphabetized A–Z');

  const batch4MdPath = path.resolve(process.cwd(), 'generated_books/Batch_4_Ch9_to_EndMatter.md');
  assert.ok(fs.existsSync(batch4MdPath), 'Batch 4 verbatim markdown export must exist');
  const batch4Md = fs.readFileSync(batch4MdPath, 'utf8');
  assert.ok(batch4Md.includes('Dr. Samuel Okafor') && batch4Md.includes('Dr. Aris Thorne'));
  assert.ok(!/bestseller|amazon/i.test(batch4Md));
});

test('Starter Kit generator defaults to USD/2027, emits Ch. 4 Sidebar.html untouched by JS comments, and builds valid ZIP', async () => {
  assert.equal(DEFAULT_CALIBRATION.currencyCode, 'USD');
  assert.equal(DEFAULT_CALIBRATION.currencySymbol, '$');
  assert.equal(DEFAULT_CALIBRATION.localeString, 'en-US');
  assert.equal(DEFAULT_CALIBRATION.yearPrefix, '2027');
  assert.deepEqual(CLIENT_DEFAULT_CALIBRATION, DEFAULT_CALIBRATION);

  const ukPreset = CURRENCY_PRESETS.find((p) => p.currencyCode === 'GBP')!;
  const calibration = {
    organisationName: 'Oxford Civic Secretariat',
    adminEmail: 'ops@civic-oxford.org.uk',
    currencyCode: ukPreset.currencyCode,
    currencySymbol: ukPreset.currencySymbol,
    localeString: ukPreset.localeString,
    yearPrefix: '2027',
  };

  const files = buildStarterKitFiles(ALL_CHAPTERS, calibration);
  assert.ok(files.some((f) => f.relativePath === 'README_IMPLEMENTATION_GUIDE.md'));
  assert.ok(files.some((f) => f.relativePath === 'COMPANION_ACCESS_CARD_FM1.txt'));

  const ch4Sidebar = files.find((f) => f.relativePath === 'Ch04_Governance_AGATS/Sidebar.html');
  assert.ok(ch4Sidebar, 'Ch. 4 Starter Kit must include standalone Sidebar.html');
  assert.ok(
    ch4Sidebar.content.trimStart().startsWith('<!DOCTYPE html>'),
    'Ch. 4 Sidebar.html must begin cleanly with <!DOCTYPE html> and never JS comment headers'
  );

  for (const ch of ALL_CHAPTERS) {
    assert.ok(
      files.some((f) => f.relativePath === `${ch.starterKitFolder}/${ch.scriptFilename}`),
      `Missing script for ${ch.starterKitFolder}`
    );
    assert.ok(
      files.some((f) => f.relativePath === `${ch.starterKitFolder}/AI_Privacy_Prompts_and_4Gate_Shield.md`),
      `Missing AI prompt pack for ${ch.starterKitFolder}`
    );
  }

  const calibratedCh9 = applyCalibrationToScript(ALL_CHAPTERS[9].scriptCode, calibration);
  assert.ok(calibratedCh9.includes("CURRENCY_SYMBOL: '£'"));
  assert.ok(calibratedCh9.includes("CURRENCY_CODE: 'GBP'"));
  assert.ok(calibratedCh9.includes("LOCALE: 'en-GB'"));
  assert.ok(calibratedCh9.includes('@civic-oxford.org.uk'));

  const clientCalibratedCh9 = calibrateSingleScriptText(ALL_CHAPTERS[9].scriptCode, calibration);
  assert.ok(clientCalibratedCh9.includes("CURRENCY_SYMBOL: '£'"));
  assert.ok(clientCalibratedCh9.includes("CURRENCY_CODE: 'GBP'"));
  assert.ok(clientCalibratedCh9.includes("LOCALE: 'en-GB'"));

  const zipBlob = await buildStarterKitZipBlob(ALL_CHAPTERS, calibration);
  assert.ok(zipBlob.size > 15000, 'Generated starter kit ZIP should contain all scripts and templates');
});

test('Structured Markdown single-volume export and Implementation Steps cover Ch. 0–10 completely', () => {
  const md = buildStructuredMarkdownExport(ALL_CHAPTERS, 'complete');
  assert.ok(md.includes('Chapter 0:'));
  assert.ok(md.includes('Chapter 5:'));
  assert.ok(md.includes('Chapter 6:'));
  assert.ok(md.includes('Chapter 10:'));
  assert.equal(IMPLEMENTATION_STEPS.length, 7);

  for (const step of IMPLEMENTATION_STEPS) {
    assert.ok(step.beginnerWhyItMatters && step.beginnerWhyItMatters.length > 20);
    assert.ok(step.estimatedMinutes && step.estimatedMinutes.length > 0);
    assert.ok(step.whatSuccessLooksLike && step.whatSuccessLooksLike.length > 15);
  }
  assert.equal(BEGINNER_QUICK_CONCEPTS.length, 3);
});

test('Chapter refinements cover Chapters 0–10 with permanent /kit/chXX links, Golden Rules, Quick Wins, clean USD ROI, and flowcharts', () => {
  for (let ch = 0; ch <= 10; ch += 1) {
    const enh = CHAPTER_ENHANCEMENTS[ch];
    assert.ok(enh, `Missing enhancement for Chapter ${ch}`);
    assert.ok(enh.openingStoryHook.length > 60, `Chapter ${ch} needs vivid opening story hook`);
    assert.ok(enh.bestsellerGoldenRule.length > 20, `Chapter ${ch} needs memorable golden rule`);
    assert.ok(enh.quickWinChallenge.length > 25, `Chapter ${ch} needs 15-min quick win`);
    assertCleanUsdDefault(enh.timeSavedMetric, `Enhancement Ch.${ch} timeSavedMetric`);
    assert.ok(!/bestseller|amazon/i.test(enh.bestsellerGoldenRule + enh.quickWinChallenge));
    assert.ok(enh.beforeSnapshot.length >= 3, `Chapter ${ch} needs at least 3 before snapshots`);
    assert.ok(enh.afterSnapshot.length >= 3, `Chapter ${ch} needs at least 3 after snapshots`);
    assert.ok(enh.complianceTrapTitle.length > 10);
    assert.ok(enh.complianceTrapDetail.length > 20);
    assert.ok(enh.complianceTrapFix.length > 15);
    assert.equal(enh.executiveFlowchart.length, 4, `Chapter ${ch} must have a 4-stage executive flowchart`);
    assert.equal(
      enh.starterKitDirectUrl,
      `${LIVE_PORTAL_URL}/kit/ch${String(ch).padStart(2, '0')}`,
      `Chapter ${ch} direct URL must use live verified companion endpoint`
    );
  }
});

test('Single unified 2027 Master Word (.docx) deliverable exists, embeds clickable QRs & figures, places Glossary in End Matter, and retires split volumes', async () => {
  const booksDir = path.resolve(process.cwd(), 'generated_books');
  const completePath = path.join(booksDir, 'AIT_Complete_Handbook_2027_Edition.docx');
  const vol1Path = path.join(booksDir, 'AIT_Handbook_Volume_1_Part_I_Ch0_to_Ch5_2027.docx');
  const vol2Path = path.join(booksDir, 'AIT_Handbook_Volume_2_Part_II_Ch6_to_Ch10_2027.docx');

  assert.ok(fs.existsSync(completePath), `Missing deliverable Word file: ${completePath}`);
  assert.ok(!fs.existsSync(vol1Path), 'Split Volume 1 .docx must be retired and absent');
  assert.ok(!fs.existsSync(vol2Path), 'Split Volume 2 .docx must be retired and absent');

  const bytes = fs.readFileSync(completePath);
  assert.equal(bytes[0], 0x50, `Invalid ZIP header byte 0 in ${completePath}`);
  assert.equal(bytes[1], 0x4b, `Invalid ZIP header byte 1 in ${completePath}`);

  const completeZip = await JSZip.loadAsync(bytes);
  const completeXml = (await completeZip.file('word/document.xml')?.async('string')) || '';
  const completeRels = (await completeZip.file('word/_rels/document.xml.rels')?.async('string')) || '';
  const completeMedia = Object.keys(completeZip.files).filter((k) => k.startsWith('word/media/'));

  assert.ok(completeXml.length > 900000, 'Complete Edition word/document.xml must contain full unabridged manuscript');
  assert.ok(completeMedia.length >= 53, `Complete Edition must embed 41 figures + 12 QR codes (got ${completeMedia.length})`);
  assert.ok(!completeXml.includes('ait-handbook.org'), 'Complete Edition must contain zero dead ait-handbook.org links');
  assert.ok(!completeXml.includes('ais-pre-'), 'Complete Edition must contain zero ephemeral ais-pre URLs');
  assert.ok(!completeXml.includes('run.app'), 'Complete Edition must contain zero ephemeral run.app URLs');
  assert.ok(!completeXml.includes('localhost'), 'Complete Edition must contain zero localhost URLs');
  assert.ok(!completeXml.includes('?kit='), 'Complete Edition must contain zero legacy ?kit= links');
  assert.ok(!/bestseller|amazon/i.test(completeXml), 'Complete Edition must contain zero bestseller or Amazon references');
  assert.ok(!completeXml.includes('Volume 1 Quick-Reference Index'), 'Unified Master must not include partial Volume 1 index');
  assert.ok(!completeXml.includes('VOLUME 2 PRELIMINARY'), 'Unified Master must not include standalone Volume 2 break');
  assert.ok(completeXml.includes('The Zero-Cost Digital Office'));
  assert.ok(completeXml.includes('EXECUTIVE FAST-TRACK'));
  assert.ok(completeXml.includes('2027'));
  assert.ok(completeXml.includes('COMPANION ACCESS CARD FM.1'));
  assert.ok(completeXml.includes('HANDBOOK DIRECTORY'));
  assert.ok(completeXml.includes('TOC'), 'Complete Edition must embed auto-updating Word TOC field');
  assert.ok(completeXml.includes('Detect automatically'), 'Complete Edition must include multi-locale CSV separator guide');
  assert.ok(!completeXml.includes('[PRE-PRESS ACTION'), 'Complete Edition must strip all [PRE-PRESS ACTION] brackets');
  assert.ok(!completeXml.includes('[YOUR-CUSTOM-DOMAIN.ORG]') && !completeXml.includes('your-custom-domain.org'));
  assert.ok(completeXml.includes('https://ait.com.ng'), 'Complete Edition must display live https://ait.com.ng portal URLs');
  assert.ok(completeXml.includes('INSTRUCTOR &amp; ENTERPRISE L&amp;D ADOPTION KIT'));
  assert.ok(completeXml.includes('Back Cover Copy'));
  assert.ok(completeXml.includes('Table BM.6A'), 'Complete Edition must include Table BM.6A QUERY() formulas');
  assert.ok(completeXml.includes('=QUERY('));
  assert.ok(completeXml.includes('Table BM.6'));
  assert.ok(completeXml.includes('Table BM.7'));
  assert.ok(completeXml.includes('Table BM.8'));
  assert.ok(completeXml.includes('END MATTER:'));
  assert.ok(completeXml.includes('Table EM.1'));
  assert.ok(completeXml.lastIndexOf('Table BM.7') < completeXml.lastIndexOf('END MATTER:'), 'End Matter must appear after Table BM.7');
  assert.ok(completeXml.includes('Sidebar.html'));
  assert.ok(completeXml.includes('Consolas'));
  assert.ok(completeRels.includes(`${DOCX_REL_PORTAL_URL}/starter-kit`));

  const prePressMdPath = path.join(booksDir, 'AIT_Complete_Handbook_2027_Edition_PrePress.md');
  assert.ok(fs.existsSync(prePressMdPath), 'Full unabridged Pre-Press Markdown export must exist');
  const mdText = fs.readFileSync(prePressMdPath, 'utf8');
  assert.ok(!/ais-pre-|run\.app|bestseller|amazon/i.test(mdText), 'Pre-Press Markdown must contain zero ephemeral URLs or forbidden copy');

  // Verify every QR drawing is directly wrapped in a clickable <w:hyperlink>
  const hyperlinkDrawingMatches = completeXml.match(/<w:hyperlink[^>]*r:id="[^"]+"[^>]*>[\s\S]*?<w:drawing>/g) || [];
  assert.ok(hyperlinkDrawingMatches.length >= 12, `All 12 QR images must be clickable hyperlinks (found ${hyperlinkDrawingMatches.length})`);

  for (let ch = 0; ch <= 10; ch += 1) {
    const chSlug = `ch${String(ch).padStart(2, '0')}`;
    assert.ok(
      completeRels.includes(`${DOCX_REL_PORTAL_URL}/kit/${chSlug}`),
      `Complete Edition must hyperlink live URL for Chapter ${ch}`
    );
  }
});

test('QR Portal Helper parses /kit/chXX & signed tokens, normalizes legacy domains to live URL, and generates 11 QR PNGs', async () => {
  const sec = new AuthorSecurityService('abcdef0123456789abcdef0123456789');
  const chapterTokens = sec.getAllSignedChapterTokens();

  assert.deepEqual(parsePortalHash('#kit-ch00'), {
    tab: 'starter-kit',
    chapterNumber: 0,
    focusedChapterOnly: true,
  });
  assert.deepEqual(parsePortalLocation('', '', '/kit/ch03'), {
    tab: 'starter-kit',
    chapterNumber: 3,
    focusedChapterOnly: true,
  });
  assert.deepEqual(parsePortalLocation(`?k=${chapterTokens[4]}`, ''), {
    tab: 'starter-kit',
    chapterNumber: 4,
    focusedChapterOnly: true,
    chapterToken: chapterTokens[4],
  });
  assert.equal(parsePortalHash('#invalid'), null);

  assert.equal(
    sanitizePublicPortalBaseUrl('http://localhost:3000'),
    LIVE_PORTAL_URL
  );
  assert.equal(
    sanitizePublicPortalBaseUrl('https://ait-handbook.org/'),
    LIVE_PORTAL_URL
  );
  assert.equal(
    sanitizePublicPortalBaseUrl('https://ais-dev-demo.europe-west1.run.app/'),
    LIVE_PORTAL_URL
  );

  const uniqueUrls = new Set(
    ALL_CHAPTERS.map((ch) =>
      buildPortalChapterUrl(
        LIVE_PORTAL_URL,
        ch.chapterNumber,
        'portal',
        ch.starterKitFolder,
        ch.scriptFilename,
        chapterTokens[ch.chapterNumber]
      )
    )
  );
  assert.equal(uniqueUrls.size, 11, 'Every chapter 0-10 must have its own unique /kit/chXX QR URL');
  assert.ok(uniqueUrls.has(`${LIVE_PORTAL_URL}/kit/ch00`));
  assert.ok(uniqueUrls.has(`${LIVE_PORTAL_URL}/kit/ch10`));

  const pngBytes = await generateChapterQrPngBytes(`${LIVE_PORTAL_URL}/kit/ch04`);
  assert.equal(pngBytes[0], 0x89);
  assert.equal(pngBytes[1], 0x50);
  assert.equal(pngBytes[2], 0x4e);
  assert.equal(pngBytes[3], 0x47);

  const qrZip = await generateAllChapterQrZip(
    ALL_CHAPTERS,
    LIVE_PORTAL_URL,
    'portal',
    chapterTokens
  );
  assert.ok(qrZip.size > 5000, 'QR ZIP archive must bundle all 11 chapter PNG images and index');
});

test('AuthorSecurityService enforces HMAC chapter signing, scrypt passcode bootstrap, and Bearer revocation', () => {
  const prevSecret = process.env.QR_SIGNING_SECRET;
  delete process.env.QR_SIGNING_SECRET;
  try {
    const defaultA = new AuthorSecurityService();
    const defaultB = new AuthorSecurityService();
    assert.equal(defaultA.signChapterToken(3), defaultB.signChapterToken(3));
    assert.equal(defaultB.verifyChapterToken(defaultA.signChapterToken(3)), 3);
  } finally {
    if (prevSecret !== undefined) process.env.QR_SIGNING_SECRET = prevSecret;
  }

  const sec = new AuthorSecurityService('9f8e7d6c5b4a32109f8e7d6c5b4a3210');
  const ch0Token = sec.signChapterToken(0);
  assert.equal(sec.verifyChapterToken(ch0Token), 0);

  const forgedCh1 = ch0Token.replace(/^c0\./, 'c1.');
  assert.equal(sec.verifyChapterToken(forgedCh1), null);
  assert.equal(sec.verifyChapterToken('c0.deadbeefdeadbeef'), null);

  const prevPass = process.env.AUTHOR_ADMIN_PASSCODE;
  delete process.env.AUTHOR_ADMIN_PASSCODE;
  try {
    assert.equal(sec.isAuthorConfigured(), false);
    const bootRes = sec.bootstrapAuthorPasscode('MySecretAuthor2026!', 'test-client');
    assert.equal(bootRes.ok, true);
    if (bootRes.ok) {
      assert.equal(sec.verifyBearerHeader(`Bearer ${bootRes.token}`), true);
      sec.revokeBearerHeader(`Bearer ${bootRes.token}`);
      assert.equal(sec.verifyBearerHeader(`Bearer ${bootRes.token}`), false);
    }
  } finally {
    if (prevPass !== undefined) {
      process.env.AUTHOR_ADMIN_PASSCODE = prevPass;
    }
  }
});

test('Express server enforces single-chapter QR isolation (/kit/chXX & ?k=), blocks PDFs (404) & private assets (403), and serves all 3 Word editions', async () => {
  const prevPass = process.env.AUTHOR_ADMIN_PASSCODE;
  const prevSecret = process.env.QR_SIGNING_SECRET;
  process.env.AUTHOR_ADMIN_PASSCODE = 'TestAuthorPass#2026';
  process.env.QR_SIGNING_SECRET = 'test_signing_secret_at_least_16_chars';

  const { app, security } = createAppServer();
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    // 1. Direct private & attachment PDF asset paths blocked
    const pdfLeak = await fetch(
      `${baseUrl}/private_assets/Administrative_Information_Technology_AIT_Complete_Ch0_to_Ch10_469c9caf.pdf`
    );
    assert.equal(pdfLeak.status, 403);
    const attachmentLeak = await fetch(
      `${baseUrl}/assets/aistudio/Administrative_Information_Technology_AIT_Complete_Ch0_to_Ch10_469c9caf.pdf`
    );
    assert.equal(attachmentLeak.status, 403);

    // 2. Retired PDF book export endpoints return 404
    const retiredPdf = await fetch(`${baseUrl}/api/author/pdf/complete`);
    assert.equal(retiredPdf.status, 404);

    // 3. Tampered or invalid QR token/slug blocked
    const invalidQr = await fetch(`${baseUrl}/api/reader/chapter?k=c0.0000000000000000`);
    assert.equal(invalidQr.status, 403);
    const invalidSlug = await fetch(`${baseUrl}/api/reader/kit/ch99`);
    assert.equal(invalidSlug.status, 404);

    // 4. Both /api/reader/kit/ch00 AND signed ?k= return ONLY Chapter 0 with zero cross-chapter leaks
    for (const url of [
      `${baseUrl}/api/reader/kit/ch00`,
      `${baseUrl}/api/reader/chapter?k=${encodeURIComponent(security.signChapterToken(0))}`,
    ]) {
      const validQrResp = await fetch(url);
      assert.equal(validQrResp.status, 200);
      const readerBodyText = await validQrResp.text();
      const readerJson = JSON.parse(readerBodyText) as {
        chapterNumber: number;
        files: { relativePath: string }[];
      };
      assert.equal(readerJson.chapterNumber, 0);
      assert.ok(readerJson.files.every((f) => f.relativePath.startsWith('Ch00_Registry_Requests/')));
      assert.ok(!readerBodyText.includes('AGATS_Console.gs'));
      assert.ok(!readerBodyText.includes('Procurement_Fiscal_Engine.gs'));
    }

    // 4b. Chapter 4 QR kit returns both AGATS_Console.gs and standalone Sidebar.html with zero cross-chapter leaks
    const ch4Resp = await fetch(`${baseUrl}/api/reader/kit/ch04`);
    assert.equal(ch4Resp.status, 200);
    const ch4Json = (await ch4Resp.json()) as {
      chapterNumber: number;
      files: { relativePath: string; content: string }[];
    };
    assert.equal(ch4Json.chapterNumber, 4);
    assert.ok(ch4Json.files.some((f) => f.relativePath === 'Ch04_Governance_AGATS/AGATS_Console.gs'));
    const ch4Html = ch4Json.files.find((f) => f.relativePath === 'Ch04_Governance_AGATS/Sidebar.html');
    assert.ok(ch4Html && ch4Html.content.trimStart().startsWith('<!DOCTYPE html>'));

    // 5. Author workspace blocked without Bearer token
    const unauthWs = await fetch(`${baseUrl}/api/author/workspace`);
    assert.equal(unauthWs.status, 401);

    // 6. Author login & unified complete Word (.docx) deliverable work; retired split/guide scopes rejected
    const loginResp = await fetch(`${baseUrl}/api/author/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode: 'TestAuthorPass#2026' }),
    });
    assert.equal(loginResp.status, 200);
    const loginData = (await loginResp.json()) as { token: string };

    for (const rejectedScope of ['guide', 'volume1', 'volume2']) {
      const rejectedResp = await fetch(`${baseUrl}/api/author/docx`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${loginData.token}`,
        },
        body: JSON.stringify({ scope: rejectedScope }),
      });
      assert.equal(rejectedResp.status, 400, `Retired scope=${rejectedScope} must return HTTP 400`);
    }

    const docxResp = await fetch(`${baseUrl}/api/author/docx`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({ scope: 'complete', mode: 'portal', baseUrl: LIVE_PORTAL_URL }),
    });
    assert.equal(docxResp.status, 200, 'Failed to serve unified master Word edition');
    const disposition = docxResp.headers.get('content-disposition') || '';
    assert.ok(
      disposition.includes('AIT_Complete_Handbook_2027_Edition.docx'),
      `Expected AIT_Complete_Handbook_2027_Edition.docx, got ${disposition}`
    );
    const docxBytes = new Uint8Array(await docxResp.arrayBuffer());
    assert.equal(docxBytes[0], 0x50);
    assert.equal(docxBytes[1], 0x4b);
    assert.ok(docxBytes.byteLength > 1000000, 'Served Python .docx for complete edition unexpectedly small');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (prevPass === undefined) {
      delete process.env.AUTHOR_ADMIN_PASSCODE;
    } else {
      process.env.AUTHOR_ADMIN_PASSCODE = prevPass;
    }
    if (prevSecret === undefined) {
      delete process.env.QR_SIGNING_SECRET;
    } else {
      process.env.QR_SIGNING_SECRET = prevSecret;
    }
  }
});

test('Public directory stays completely free of author-served downloadable book PDF assets', () => {
  const walk = (dir: string): string[] => {
    if (!fs.existsSync(dir)) return [];
    const results: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (full.replace(/\\/g, '/').startsWith('public/assets/aistudio')) {
        continue;
      }
      if (entry.isDirectory()) {
        results.push(...walk(full));
      } else if (entry.name.toLowerCase().endsWith('.pdf')) {
        results.push(full);
      }
    }
    return results;
  };
  assert.deepEqual(walk('public'), [], 'No served .pdf files may live under public/');
});

test('Static GitHub Pages build outputs CNAME (ait.com.ng), /kit/ch00..ch10/index.html, 404.html, and zero-login payloads', () => {
  const cnamePublic = fs.readFileSync(path.resolve(process.cwd(), 'public/CNAME'), 'utf8').trim();
  assert.equal(cnamePublic, 'ait.com.ng');

  for (let ch = 0; ch <= 10; ch += 1) {
    const payload = buildSingleChapterReaderPayload(ch);
    assert.ok(payload, `Static reader payload missing for Chapter ${ch}`);
    assert.equal(payload!.chapterNumber, ch);
    assert.ok(payload!.files.some((f) => f.category === 'script' && f.filename.endsWith('.gs')));
    assert.ok(payload!.files.some((f) => f.category === 'schema' && f.filename.endsWith('.csv')));
    assert.ok(payload!.files.some((f) => f.category === 'template'));
    if (ch === 4) {
      assert.ok(payload!.files.some((f) => f.filename === 'Sidebar.html'));
    }
  }
  assert.equal(buildSingleChapterReaderPayload(99), null);

  const distDir = path.resolve(process.cwd(), 'dist');
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')), 'dist/index.html must exist after npm run build');
  assert.ok(fs.existsSync(path.join(distDir, '404.html')), 'dist/404.html must exist for GitHub Pages SPA fallback');
  assert.equal(
    fs.readFileSync(path.join(distDir, 'CNAME'), 'utf8').trim(),
    'ait.com.ng',
    'dist/CNAME must equal ait.com.ng'
  );
  assert.ok(
    fs.existsSync(path.join(distDir, 'starter-kit', 'index.html')),
    'dist/starter-kit/index.html must exist'
  );
  for (let ch = 0; ch <= 10; ch += 1) {
    const slug = `ch${String(ch).padStart(2, '0')}`;
    const chIndex = path.join(distDir, 'kit', slug, 'index.html');
    assert.ok(fs.existsSync(chIndex), `Missing static GitHub Pages entrypoint: ${chIndex}`);
    const html = fs.readFileSync(chIndex, 'utf8');
    assert.ok(html.includes(`Chapter ${ch} Starter Kit`), `Static HTML title must identify Chapter ${ch}`);
    assert.ok(html.includes('src="/assets/'), `Static route ${slug} must use root-relative /assets/ paths`);
  }
});

