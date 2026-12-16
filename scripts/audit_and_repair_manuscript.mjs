import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const jsonPath = path.resolve(process.cwd(), 'src/data/fullPdfBook.json');
let raw = fs.readFileSync(jsonPath, 'utf8');

// 1. Replace ephemeral .run.app URL with permanent ait-handbook.org domain URL
raw = raw.replace(
  /https:\/\/ais-pre-sbj5b2gpnaqwwz53cgwnj6-43947542974\.europe-west1\.run\.app\/?/g,
  'https://ait-handbook.org/starter-kit'
);

// Update FM Pre-Press Custom-Domain text to reflect permanent /kit/ch00..ch10 URLs
raw = raw.replace(
  /Pre-Press Custom-Domain Readiness: Author Studio supports switching the QR Base URL to a permanent institution-owned custom redirect domain prior to commercial offset or Amazon KDP printing without invalidating the single-chapter HMAC signature parameters \(\/\?k=cN\.<sig>\)\./g,
  'Chapter-Isolated QR Routing: Every chapter closes with its own permanent Companion Starter Kit QR endpoint (https://ait-handbook.org/kit/ch00 through https://ait-handbook.org/kit/ch10), isolating readers strictly to that chapter with zero password and zero full-book download.'
);

// 2. Rename escapeReplace_ -> escapeReplacement_ cleanly
raw = raw.replace(/\bescapeReplace_\b/g, 'escapeReplacement_');

// 3. Repair PDF-extraction merged-word & punctuation glitches
const typoFixes = [
  ['canreplace', 'can replace'],
  ['socialfactors', 'social factors'],
  ['form Data', 'formData'],
  ['phonenumbers', 'phone numbers'],
  ['cloudprompt', 'cloud prompt'],
  ['Human-in-the- Loop', 'Human-in-the-Loop'],
  ['—Guidance', '— Guidance'],
  ['—Requirements', '— Requirements'],
  ['—Guidelines', '— Guidelines'],
];
for (const [bad, good] of typoFixes) {
  raw = raw.split(bad).join(good);
}

const book = JSON.parse(raw);

// 4. Re-sequence Ch0 Figure 0.5 cleanly after Section 11.2 (so Ch0 Figures read 0.1 -> 0.2 -> 0.3 -> 0.4 -> 0.5)
const ch0 = book.chapters['0'];
const fig05Idx = ch0.findIndex(
  (b) => b.type === 'heading' && /^Figure 0\.5:/i.test(b.text || '')
);
if (fig05Idx !== -1 && fig05Idx < ch0.findIndex((b) => b.type === 'heading' && /^Figure 0\.3:/i.test(b.text || ''))) {
  const step4 = ch0[fig05Idx - 1];
  if (step4 && step4.type === 'numbered' && step4.text.includes('(Figure 0.5)')) {
    step4.text = step4.text.replace('(Figure 0.5)', '(see Figure 0.5 in Section 11.2)');
  }
  const fig05Blocks = ch0.splice(fig05Idx, 2); // heading + subtitle paragraph
  const memoCodeIdx = ch0.findIndex(
    (b) => b.type === 'code' && /TEMPLATE:\s*OFFICIAL INSTITUTIONAL MEMORANDUM/i.test(b.title || '')
  );
  if (memoCodeIdx !== -1) {
    ch0.splice(memoCodeIdx + 1, 0, ...fig05Blocks);
  } else {
    ch0.push(...fig05Blocks);
  }
}

// 5. Fix split code-block titles in Ch8 and Ch10
for (const c of ['8', '10']) {
  for (const blk of book.chapters[c]) {
    if (blk.type === 'code' && Array.isArray(blk.lines) && blk.lines.length > 1) {
      if (blk.title.endsWith('(JSON') && blk.lines[0].startsWith('— Refines Column N)')) {
        blk.title = `${blk.title} — Refines Column N)`;
        blk.lines.shift();
      } else if (blk.title.endsWith('Layperson') && blk.lines[0].trim() === 'Translator') {
        blk.title = `${blk.title} Translator`;
        blk.lines.shift();
      } else if (blk.title.endsWith('(ISO/IEC') && blk.lines[0].trim() === '40500:2025 & WCAG 2.2)') {
        blk.title = `${blk.title} 40500:2025 & WCAG 2.2)`;
        blk.lines.shift();
      }
    }
  }
}

// 6. Reconcile Table BM.1 LockService timeouts (Ch0-4 = 25s, Ch5-10 = 30s)
const bm1Table = book.backMatter.find(
  (b) => b.type === 'table' && b.rows?.[0]?.[0] === 'Chapter & Root Folder'
);
if (bm1Table) {
  for (let r = 1; r < bm1Table.rows.length; r += 1) {
    if (r <= 5) {
      // Chapters 0..4 use waitLock(25000)
      bm1Table.rows[r][2] = bm1Table.rows[r][2].replace(/LockService\s*\(30s\)/g, 'LockService (25s)');
    }
  }
}

// 7. Enrich Ch. 4 and Ch. 6 HITL Automation Bias scholarship with Parasuraman & Riley (1997) and Parasuraman et al. (2000)
const ch4Bias = book.chapters['4'].find(
  (b) => b.type === 'bullet' && /Parasuraman & Manzey, 2010/i.test(b.text || '')
);
if (ch4Bias && !ch4Bias.text.includes('Parasuraman & Riley, 1997')) {
  ch4Bias.text = ch4Bias.text.replace(
    '(Parasuraman & Manzey, 2010):',
    '(Parasuraman & Riley, 1997; Parasuraman et al., 2000; Parasuraman & Manzey, 2010):'
  );
}
const ch4RefsIdx = book.chapters['4'].findIndex(
  (b) => b.type === 'heading' && /17\. References/i.test(b.text || '')
);
if (ch4RefsIdx !== -1) {
  const ch4Json = JSON.stringify(book.chapters['4']);
  const pIdx = book.chapters['4'].findIndex(
    (b, idx) => idx > ch4RefsIdx && /Parasuraman, R\., & Manzey/i.test(b.text || '')
  );
  if (pIdx !== -1 && !ch4Json.includes('Parasuraman, R., & Riley, V.')) {
    book.chapters['4'].splice(
      pIdx + 1,
      0,
      {
        type: 'bullet',
        text: 'Parasuraman, R., & Riley, V. (1997). Humans and automation: Use, misuse, disuse, abuse. Human Factors, 39(2), 230–253.',
      },
      {
        type: 'bullet',
        text: 'Parasuraman, R., Sheridan, T. B., & Wickens, C. D. (2000). A model for types and levels of human interaction with automation. IEEE Transactions on Systems, Man, and Cybernetics—Part A: Systems and Humans, 30(3), 286–297.',
      }
    );
  }
}

const ch6Bias = book.chapters['6'].find(
  (b) => b.type === 'bullet' && /Parasuraman & Manzey, 2010/i.test(b.text || '')
);
if (ch6Bias && !ch6Bias.text.includes('Parasuraman & Riley, 1997')) {
  ch6Bias.text = ch6Bias.text.replace(
    '(Parasuraman & Manzey, 2010):',
    '(Parasuraman & Riley, 1997; Parasuraman et al., 2000; Parasuraman & Manzey, 2010):'
  );
}
const ch6RefsIdx = book.chapters['6'].findIndex(
  (b) => b.type === 'heading' && /17\. References/i.test(b.text || '')
);
if (ch6RefsIdx !== -1) {
  const ch6Json = JSON.stringify(book.chapters['6']);
  const pIdx = book.chapters['6'].findIndex(
    (b, idx) => idx > ch6RefsIdx && /Parasuraman, R\., & Manzey/i.test(b.text || '')
  );
  if (pIdx !== -1 && !ch6Json.includes('Parasuraman, R., & Riley, V.')) {
    book.chapters['6'].splice(
      pIdx + 1,
      0,
      {
        type: 'bullet',
        text: 'Parasuraman, R., & Riley, V. (1997). Humans and automation: Use, misuse, disuse, abuse. Human Factors, 39(2), 230–253.',
      },
      {
        type: 'bullet',
        text: 'Parasuraman, R., Sheridan, T. B., & Wickens, C. D. (2000). A model for types and levels of human interaction with automation. IEEE Transactions on Systems, Man, and Cybernetics—Part A: Systems and Humans, 30(3), 286–297.',
      }
    );
  }
}

// 8. Add Sample Google Sheets QUERY() Formulas subsection to Back Matter Section 6 (right before Table BM.6)
const bm = book.backMatter;
const bmHasQuery = JSON.stringify(bm).includes('Table BM.6A');
if (!bmHasQuery) {
  const bm6HeadingIdx = bm.findIndex(
    (b) => b.type === 'heading' && /Table BM\.6:/i.test(b.text || '')
  );
  if (bm6HeadingIdx !== -1) {
    bm.splice(
      bm6HeadingIdx,
      0,
      {
        type: 'heading',
        level: 3,
        text: 'Table BM.6A: Production Google Sheets QUERY() Formulas for Live Administrative Telemetry',
      },
      {
        type: 'table',
        rows: [
          [
            'Telemetry Use Case & Chapter',
            'Production Google Sheets QUERY() Formula',
            'Administrative Output & Looker Integration',
          ],
          [
            'Open Registry Queue Filter (Ch. 0 & Ch. 3)',
            '=QUERY(\'Form Responses 1\'!A1:J, "SELECT B, C, D, G, H WHERE H <> \'Closed\' ORDER BY A ASC", 1)',
            'Surfaces only active unresolved requests ordered oldest-first for daily morning stand-ups.',
          ],
          [
            'Departmental Workload & Cycle-Time Rollup (Ch. 1 & Ch. 4)',
            '=QUERY(A1:K, "SELECT E, COUNT(B), AVG(K) WHERE B IS NOT NULL GROUP BY E LABEL COUNT(B) \'Total Cases\', AVG(K) \'Mean Hours\'", 1)',
            'Produces an auto-refreshing departmental league table feeding Looker Studio scorecards.',
          ],
          [
            'SLA Breach & Priority Matrix Pivot (Ch. 8)',
            '=QUERY(Service_Desk_Master_Log!A1:L, "SELECT E, COUNT(B) WHERE B IS NOT NULL GROUP BY E PIVOT I", 1)',
            'Cross-tabulates complaint categories against SLA Status (On-Track vs. Breached) with zero manual pivot refreshes.',
          ],
          [
            'High-Value Procurement Escalation Audit (Ch. 9)',
            '=QUERY(Procurement_Master_Register!A1:M, "SELECT B, D, F, G, J WHERE G > 1000000 AND J = \'Pending\' ORDER BY G DESC", 1)',
            'Isolates pending requisitions above $645 USD equiv. (₦1,000,000) ranked by highest financial exposure.',
          ],
          [
            'Admissions Enrolment Yield Summary (Ch. 7 & Ch. 10)',
            '=QUERY(Master_Admissions_Register!A1:N, "SELECT F, COUNT(B) WHERE I = \'Approved\' OR I = \'Conditional\' GROUP BY F LABEL COUNT(B) \'Offers Issued\'", 1)',
            'Tracks departmental offer volume dynamically without touching protected master columns.',
          ],
        ],
      }
    );
  }
}

// Verify every code block in Ch. 0..10 compiles cleanly
for (let c = 0; c <= 10; c += 1) {
  for (const blk of book.chapters[String(c)]) {
    if (blk.type === 'code' && (/^GOOGLE APPS SCRIPT/i.test(blk.title || '') || /function\s+\w+\(/.test((blk.lines || []).join('\n')))) {
      const code = (blk.lines || []).join('\n');
      new vm.Script(code);
    }
  }
}

fs.writeFileSync(jsonPath, JSON.stringify(book, null, 2) + '\n', 'utf8');
console.log('Successfully audited and updated src/data/fullPdfBook.json');
