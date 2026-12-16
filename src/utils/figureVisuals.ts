import {
  AlignmentType,
  BorderStyle,
  ExternalHyperlink,
  ImageRun,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  UnderlineType,
  WidthType,
} from 'docx';

const NAVY = '0F2942';
const STEEL_BLUE = '1E3A5F';
const SLATE_DARK = '1E293B';
const TERRACOTTA = '9A3412';
const CRIMSON = '991B1B';
const FOREST = '14532D';
const PAPER = 'FBF9F5';
const LIMESTONE = 'F3EFE8';
const SLATE_BG = 'F8FAFC';
const BLUE_BG = 'EFF6FF';
const MINT_BG = 'F0FDF4';
const BORDER_HEX = 'CBD5E1';

const FULL_WIDTH_TWIPS = 9606; // A4 (11906) - left/right margins (2 * 1150)

const CARD_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
  bottom: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
  left: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
  right: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
};

const NAVY_FRAME_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 12, color: NAVY },
  bottom: { style: BorderStyle.SINGLE, size: 12, color: NAVY },
  left: { style: BorderStyle.SINGLE, size: 12, color: NAVY },
  right: { style: BorderStyle.SINGLE, size: 12, color: NAVY },
};

function txt(
  text: string,
  opts: {
    bold?: boolean;
    italic?: boolean;
    color?: string;
    size?: number;
    font?: string;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    after?: number;
    line?: number;
  } = {}
): Paragraph {
  return new Paragraph({
    alignment: opts.align,
    spacing: { after: opts.after ?? 35, line: opts.line ?? 230 },
    children: [
      new TextRun({
        text,
        bold: opts.bold,
        italics: opts.italic,
        color: opts.color ?? '1C1917',
        size: opts.size ?? 17,
        font: opts.font ?? 'Calibri',
      }),
    ],
  });
}

export function buildAccessCardFm1Visual(
  portalUrl: string,
  qrPngBytes: Uint8Array
): Table {
  const col1W = 2400;
  const col2W = 3850;
  const col3W = FULL_WIDTH_TWIPS - col1W - col2W;

  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [col1W, col2W, col3W],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 3,
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 100, bottom: 100, left: 150, right: 150 },
            children: [
              txt('COMPANION ACCESS CARD FM.1  ·  AIT CHAPTER-BY-CHAPTER STARTER KIT PORTAL', {
                bold: true,
                color: 'FFFFFF',
                size: 19,
                after: 20,
              }),
              txt(
                'Zero-Password Single-Chapter QR Architecture · No Full-Book Downloads · Instant One-Click Copy for Tech Beginners',
                {
                  color: 'CBD5E1',
                  size: 16,
                  after: 0,
                }
              ),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: col1W, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 100, bottom: 100, left: 95, right: 95 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 45 },
                children: [
                  new ImageRun({
                    type: 'png',
                    data: qrPngBytes,
                    transformation: { width: 108, height: 108 },
                  }),
                ],
              }),
              txt('COMPANION PORTAL GUIDE', {
                bold: true,
                color: FOREST,
                size: 15,
                align: AlignmentType.CENTER,
                after: 20,
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                children: [
                  new ExternalHyperlink({
                    link: portalUrl.replace('[YOUR-CUSTOM-DOMAIN.ORG]', 'ait.com.ng'),
                    children: [
                      new TextRun({
                        text: 'Open Portal Guide',
                        bold: true,
                        size: 16,
                        color: NAVY,
                        underline: { type: UnderlineType.SINGLE, color: NAVY },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: col2W, type: WidthType.DXA },
            shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 100, bottom: 100, left: 115, right: 115 },
            children: [
              txt('CHAPTER-LOCKED FOLDER ARCHITECTURE', {
                bold: true,
                color: TERRACOTTA,
                size: 15,
                after: 40,
              }),
              txt('/AIT_Companion_Starter_Kit/', {
                font: 'Consolas',
                bold: true,
                color: NAVY,
                size: 16,
                after: 25,
              }),
              txt(' ├── Ch00..Ch05/  (Part I Signed Chapter Kits)', {
                font: 'Consolas',
                size: 15,
                color: '334155',
                after: 20,
              }),
              txt(' └── Ch06..Ch10/  (Part II Signed Chapter Kits)', {
                font: 'Consolas',
                size: 15,
                color: '334155',
                after: 45,
              }),
              txt(
                'How Security Works: Turn to the final page of any chapter (0–10) and scan its unique QR code to unlock ONLY that chapter’s scripts, CSV schemas, and Docs templates.',
                { size: 16, color: '475569', after: 0 }
              ),
            ],
          }),
          new TableCell({
            width: { size: col3W, type: WidthType.DXA },
            shading: { fill: PAPER, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 100, bottom: 100, left: 115, right: 115 },
            children: [
              txt('3-MINUTE WORKFLOW (NO PASSWORD)', {
                bold: true,
                color: NAVY,
                size: 15,
                after: 40,
              }),
              txt('Step 1 · Open single-login Chrome Profile (/u/0/).', {
                bold: true,
                size: 16,
                color: '1E293B',
                after: 30,
              }),
              txt('Step 2 · Scan the QR sheet inside the chapter you are studying.', {
                bold: true,
                size: 16,
                color: '1E293B',
                after: 30,
              }),
              txt('Step 3 · Click Copy Script / Download CSV and run in Apps Script.', {
                bold: true,
                size: 16,
                color: FOREST,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 3,
            shading: { fill: MINT_BG, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 70, bottom: 70, left: 140, right: 140 },
            children: [
              txt(
                'Zero-Login Companion Guarantee: Readers never need an account password to access chapter files, and each QR scan isolates strictly to its signed chapter.',
                { bold: true, color: FOREST, size: 16, after: 0 }
              ),
            ],
          }),
        ],
      }),
    ],
  });
}

interface LookerDashboardSpec {
  bannerTitle: string;
  filters: [string, string, string, string];
  kpis: { label: string; value: string; delta: string; tone?: 'navy' | 'forest' | 'terracotta' }[];
  leftPanelTitle: string;
  leftBars: { label: string; bar: string; metric: string }[];
  rightPanelTitle: string;
  rightRingLegend: { segment: string; share: string }[];
  ledgerTitle: string;
  ledgerHeaders: [string, string, string, string];
  ledgerRows: [string, string, string, string][];
  footerNote: string;
}

function buildLookerDashboardTable(spec: LookerDashboardSpec): Table {
  const kpiColW = Math.floor(FULL_WIDTH_TWIPS / 4);
  const kpiLastW = FULL_WIDTH_TWIPS - kpiColW * 3;
  const halfColW = Math.floor(FULL_WIDTH_TWIPS / 2);

  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [kpiColW, kpiColW, kpiColW, kpiLastW],
    rows: [
      // Zone 1: Looker Studio Dark Chrome Header
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 4,
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 85, bottom: 85, left: 135, right: 135 },
            children: [
              txt(`LOOKER STUDIO  ·  ${spec.bannerTitle.toUpperCase()}   [LIVE CONNECTED]`, {
                bold: true,
                color: 'FFFFFF',
                size: 18,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      // Zone 2: 4 Filter Pill Chips
      new TableRow({
        cantSplit: true,
        children: spec.filters.map((filterLabel, idx) => (
          new TableCell({
            width: { size: idx === 3 ? kpiLastW : kpiColW, type: WidthType.DXA },
            shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 50, bottom: 50, left: 80, right: 80 },
            children: [
              txt(`▾ ${filterLabel}`, {
                bold: true,
                color: SLATE_DARK,
                size: 14,
                after: 0,
              }),
            ],
          })
        )),
      }),
      // Zone 3: 4 KPI Scorecard Tiles
      new TableRow({
        cantSplit: true,
        children: spec.kpis.map((kpi, idx) => {
          const accent =
            kpi.tone === 'forest'
              ? FOREST
              : kpi.tone === 'terracotta'
              ? TERRACOTTA
              : NAVY;
          const colWidth = idx === 3 ? kpiLastW : kpiColW;
          return new TableCell({
            width: { size: colWidth, type: WidthType.DXA },
            shading: { fill: PAPER, type: ShadingType.CLEAR },
            borders: {
              ...CARD_BORDERS,
              top: { style: BorderStyle.SINGLE, size: 12, color: accent },
            },
            margins: { top: 80, bottom: 80, left: 95, right: 95 },
            children: [
              txt(kpi.label.toUpperCase(), {
                bold: true,
                color: '57534E',
                size: 14,
                after: 25,
              }),
              txt(kpi.value, {
                bold: true,
                color: accent,
                size: 22,
                font: 'Georgia',
                after: 20,
              }),
              txt(kpi.delta, {
                color: FOREST,
                bold: true,
                size: 14,
                after: 0,
              }),
            ],
          });
        }),
      }),
      // Zone 4: Dual Analytics Panels (Horizontal Bars Left | Donut Breakdown Right)
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 2,
            width: { size: halfColW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 90, bottom: 90, left: 115, right: 115 },
            children: [
              txt(spec.leftPanelTitle.toUpperCase(), {
                bold: true,
                color: NAVY,
                size: 15,
                after: 50,
              }),
              ...spec.leftBars.map((b) =>
                txt(`${b.label}  ${b.bar}  ${b.metric}`, {
                  font: 'Consolas',
                  size: 15,
                  color: SLATE_DARK,
                  after: 30,
                })
              ),
            ],
          }),
          new TableCell({
            columnSpan: 2,
            width: { size: FULL_WIDTH_TWIPS - halfColW, type: WidthType.DXA },
            shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 90, bottom: 90, left: 115, right: 115 },
            children: [
              txt(`${spec.rightPanelTitle.toUpperCase()}  (TOTAL: 100%)`, {
                bold: true,
                color: NAVY,
                size: 15,
                after: 50,
              }),
              ...spec.rightRingLegend.map((r) =>
                txt(`● ${r.segment} — ${r.share}`, {
                  size: 16,
                  color: '334155',
                  after: 30,
                })
              ),
            ],
          }),
        ],
      }),
      // Zone 5: Live Ledger Sub-Header
      new TableRow({
        cantSplit: true,
        children: spec.ledgerHeaders.map((hdr, idx) => (
          new TableCell({
            width: { size: idx === 3 ? kpiLastW : kpiColW, type: WidthType.DXA },
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 55, bottom: 55, left: 85, right: 85 },
            children: [
              txt(hdr.toUpperCase(), {
                bold: true,
                color: 'FFFFFF',
                size: 14,
                after: 0,
              }),
            ],
          })
        )),
      }),
      // Zone 6: Live Ledger Rows
      ...spec.ledgerRows.map((row, rIdx) => (
        new TableRow({
          cantSplit: true,
          children: row.map((cellVal, cIdx) => (
            new TableCell({
              width: { size: cIdx === 3 ? kpiLastW : kpiColW, type: WidthType.DXA },
              shading: { fill: rIdx % 2 === 1 ? PAPER : 'FFFFFF', type: ShadingType.CLEAR },
              borders: CARD_BORDERS,
              margins: { top: 55, bottom: 55, left: 85, right: 85 },
              children: [
                txt(cellVal, {
                  font: cIdx === 0 ? 'Courier New' : 'Calibri',
                  bold: cIdx === 0 || cIdx === 3,
                  color: cIdx === 3 ? FOREST : SLATE_DARK,
                  size: 15,
                  after: 0,
                }),
              ],
            })
          )),
        })
      )),
      // Footer Attribution Bar
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 4,
            shading: { fill: LIMESTONE, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 60, bottom: 60, left: 135, right: 135 },
            children: [
              txt(`${spec.ledgerTitle} · ${spec.footerNote}`, {
                italic: true,
                size: 15,
                color: '44403C',
                after: 0,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildAutoCratPdfSampleCard(): Table {
  const leftW = Math.floor(FULL_WIDTH_TWIPS * 0.66);
  const rightW = FULL_WIDTH_TWIPS - leftW;
  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [leftW, rightW],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 2,
            shading: { fill: SLATE_DARK, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 85, bottom: 85, left: 150, right: 150 },
            children: [
              txt('● ● ●   PDF PREVIEW: Confirmation_REF-2027-001_Okafor.pdf   (04_Generated_Documents)', {
                font: 'Consolas',
                bold: true,
                color: 'E2E8F0',
                size: 16,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: leftW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 120, bottom: 120, left: 160, right: 140 },
            children: [
              txt('OFFICIAL ADMINISTRATIVE CONFIRMATION MEMORANDUM', {
                bold: true,
                color: NAVY,
                size: 19,
                font: 'Georgia',
                after: 60,
              }),
              txt('Applicant Name:   Chinedu Okafor  |  Department: Corporate Registry', {
                bold: true,
                size: 17,
                after: 40,
              }),
              txt('Request Category: Official Certified Transcript & Verification Letter', {
                size: 17,
                after: 40,
              }),
              txt(
                'Your digital administrative request has been logged into AIT_Master_Request_Database under LockService concurrency protection and assigned an immutable tracking token.',
                {
                  size: 16,
                  color: '334155',
                  after: 70,
                }
              ),
              txt('Issued automatically via AutoCrat PDF Merge · ISO 9001:2015 Auditable Output.', {
                italic: true,
                size: 15,
                color: '57534E',
                after: 0,
              }),
            ],
          }),
          new TableCell({
            width: { size: rightW, type: WidthType.DXA },
            shading: { fill: PAPER, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 120, bottom: 120, left: 130, right: 130 },
            children: [
              txt('ATOMIC REFERENCE ID', { bold: true, color: TERRACOTTA, size: 14, after: 20 }),
              txt('REF-2027-001', { bold: true, color: NAVY, size: 24, font: 'Consolas', after: 75 }),
              txt('AUTOMATED STATUS', { bold: true, color: '57534E', size: 14, after: 20 }),
              txt('NEW → PDF MAILED', { bold: true, color: FOREST, size: 17, after: 75 }),
              txt('CYCLE TIME GAIN', { bold: true, color: '57534E', size: 14, after: 20 }),
              txt('160 hrs → 2m 48s', { bold: true, color: NAVY, size: 17, after: 0 }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 2,
            shading: { fill: MINT_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 60, bottom: 60, left: 150, right: 150 },
            children: [
              txt('✓ VERIFIED ELECTRONIC SEAL · STORED IN 04_Generated_Documents · ZERO MANUAL TYPING', {
                bold: true,
                color: FOREST,
                size: 15,
                align: AlignmentType.CENTER,
                after: 0,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildAppSheetMobileMockup(): Table {
  const phoneW = 4800;
  const feedW = FULL_WIDTH_TWIPS - phoneW;
  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [phoneW, feedW],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: phoneW, type: WidthType.DXA },
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 75, bottom: 75, left: 120, right: 120 },
            children: [
              txt('📱 FIELD INSPECTION CAPTURE (APPSHEET)', {
                bold: true,
                color: 'FFFFFF',
                size: 16,
                align: AlignmentType.CENTER,
                after: 0,
              }),
            ],
          }),
          new TableCell({
            width: { size: feedW, type: WidthType.DXA },
            shading: { fill: SLATE_DARK, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 75, bottom: 75, left: 120, right: 120 },
            children: [
              txt('AUTO SYNC < 30s  ·  LIVE TASK DISPATCH FEED', {
                bold: true,
                color: 'FFFFFF',
                size: 16,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: phoneW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: {
              ...NAVY_FRAME_BORDERS,
              right: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
            },
            margins: { top: 100, bottom: 100, left: 130, right: 130 },
            children: [
              txt('Site / Asset:  North Campus Substation B', { bold: true, size: 16, after: 35 }),
              txt('Inspector:     Amina Bello (Plant Safety)', { size: 16, after: 35 }),
              txt('Fault Type:    Electrical Switchgear Arcing', { size: 16, after: 35 }),
              txt('Priority:      [ URGENT / CRITICAL ]', {
                bold: true,
                color: CRIMSON,
                font: 'Consolas',
                size: 16,
                after: 40,
              }),
              txt('GPS & Photo:   9.0765° N, 7.3986° E · breaker_04.jpg', {
                size: 15,
                color: FOREST,
                after: 65,
              }),
              txt('[ SAVE & DISPATCH ALERT → ]', {
                bold: true,
                color: NAVY,
                size: 16,
                align: AlignmentType.CENTER,
                after: 0,
              }),
            ],
          }),
          new TableCell({
            width: { size: feedW, type: WidthType.DXA },
            shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 100, bottom: 100, left: 120, right: 120 },
            children: [
              txt('TSK-2027-004 | Substation B | CRITICAL (Red Alert Sent)', {
                font: 'Consolas',
                bold: true,
                color: CRIMSON,
                size: 15,
                after: 45,
              }),
              txt('TSK-2027-003 | Cold Room 2 | HIGH (Engineer Assigned)', {
                font: 'Consolas',
                color: TERRACOTTA,
                size: 15,
                after: 45,
              }),
              txt('TSK-2027-002 | West Gate Pump | MEDIUM (In Progress)', {
                font: 'Consolas',
                color: NAVY,
                size: 15,
                after: 45,
              }),
              txt('TSK-2027-001 | Registry HVAC | LOW (Closed & Verified)', {
                font: 'Consolas',
                color: FOREST,
                size: 15,
                after: 35,
              }),
              txt('Installable trigger emails Chief Engineer in <30 seconds.', {
                italic: true,
                size: 15,
                color: '475569',
                after: 0,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildAgatsSidebarMockup(): Table {
  const leftW = Math.floor(FULL_WIDTH_TWIPS * 0.58);
  const rightW = FULL_WIDTH_TWIPS - leftW;
  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [leftW, rightW],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: leftW, type: WidthType.DXA },
            shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 95, bottom: 95, left: 120, right: 120 },
            children: [
              txt('AGATS_Master_Database  ·  Google Sheets View', { bold: true, color: NAVY, size: 17, after: 45 }),
              txt('Menu Bar:  File   Edit   View   Insert   [ Governance Tools ▾ ]', {
                bold: true,
                color: TERRACOTTA,
                size: 15,
                after: 35,
              }),
              txt('   └─ Dropdown -> "Open AGATS Action Console (Sidebar)"', {
                italic: true,
                color: '475569',
                size: 15,
                after: 55,
              }),
              txt('Row 2 | DEC-2027-089 | Senate Item 7 | Bursar   | Dispatched', {
                font: 'Consolas',
                size: 15,
                color: FOREST,
                after: 30,
              }),
              txt('Row 3 | (Active)     | Council Min 4 | Registrar| Pending', {
                font: 'Consolas',
                bold: true,
                size: 15,
                color: NAVY,
                after: 0,
              }),
            ],
          }),
          new TableCell({
            width: { size: rightW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 95, bottom: 95, left: 120, right: 120 },
            children: [
              txt('AGATS ACTION CONSOLE (350px SIDEBAR)', {
                bold: true,
                color: NAVY,
                size: 16,
                after: 45,
              }),
              txt('Active Row Snapshot:  Row 3 — Council Minute 4', { size: 15, after: 25 }),
              txt('Mandate Owner:       registrar@institution.org', { size: 15, after: 25 }),
              txt('Statutory Due Date:  +14 Calendar Days', { size: 15, after: 50 }),
              txt('[  DISPATCH ACTION MANDATE PDF  ]', {
                bold: true,
                color: TERRACOTTA,
                size: 16,
                after: 40,
              }),
              txt('✓ Live Execution Confirmation: ACT-1001 minted & PDF emailed.', {
                bold: true,
                color: FOREST,
                size: 15,
                after: 0,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildTokenPortalCard(opts: {
  chromeUrl: string;
  banner: string;
  tokenBadge: string;
  refId: string;
  summaryLines: string[];
  approveLabel: string;
  declineLabel: string;
  securityFoot: string;
}): Table {
  const leftW = Math.floor(FULL_WIDTH_TWIPS * 0.62);
  const rightW = FULL_WIDTH_TWIPS - leftW;
  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [leftW, rightW],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 2,
            shading: { fill: SLATE_DARK, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 65, bottom: 65, left: 130, right: 130 },
            children: [
              txt(`● ● ●   ${opts.chromeUrl}`, {
                font: 'Consolas',
                color: 'CBD5E1',
                size: 15,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 2,
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 80, bottom: 80, left: 140, right: 140 },
            children: [
              txt(`${opts.banner}  ·  ${opts.tokenBadge}`, {
                bold: true,
                color: 'FFFFFF',
                size: 17,
                after: 0,
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: leftW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 95, bottom: 95, left: 135, right: 135 },
            children: [
              txt(`REFERENCE: ${opts.refId}`, {
                bold: true,
                color: NAVY,
                size: 18,
                font: 'Consolas',
                after: 50,
              }),
              ...opts.summaryLines.map((l) => txt(l, { size: 16, color: SLATE_DARK, after: 30 })),
            ],
          }),
          new TableCell({
            width: { size: rightW, type: WidthType.DXA },
            shading: { fill: MINT_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 95, bottom: 95, left: 125, right: 125 },
            children: [
              txt('SINGLE-USE TOKEN VERIFIED', { bold: true, color: FOREST, size: 15, after: 45 }),
              txt(`[ ✓ ${opts.approveLabel} ]`, { bold: true, color: FOREST, size: 16, after: 40 }),
              txt(`[ ✕ ${opts.declineLabel} ]`, { bold: true, color: TERRACOTTA, size: 16, after: 50 }),
              txt(opts.securityFoot, { italic: true, size: 14, color: '475569', after: 0 }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildAdmissionsMonitorCard(): Table {
  const widths = [1700, 2200, 1100, 1800, FULL_WIDTH_TWIPS - 6800];
  return new Table({
    width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 5,
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: NAVY_FRAME_BORDERS,
            margins: { top: 80, bottom: 80, left: 130, right: 130 },
            children: [
              txt('MASTER_ADMISSIONS_REGISTER  ·  QUOTA-GUARDED BATCH DISPATCH MONITOR', {
                bold: true,
                color: 'FFFFFF',
                size: 17,
                after: 20,
              }),
              txt(
                'MailApp Quota Monitor: 1,480 / 1,500 Daily Emails Left · MAX_EMAILS_PER_RUN = 20 · ZERO-SILENT-FAILURE GUARANTEE',
                {
                  color: 'BBF7D0',
                  size: 14,
                  after: 0,
                }
              ),
            ],
          }),
        ],
      }),
      new TableRow({
        cantSplit: true,
        children: ['Applicant ID', 'Programme', 'GPA', 'Committee Status', 'Quota Batch State'].map((h, idx) => (
          new TableCell({
            width: { size: widths[idx], type: WidthType.DXA },
            shading: { fill: LIMESTONE, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 65, bottom: 65, left: 85, right: 85 },
            children: [txt(h, { bold: true, color: NAVY, size: 15, after: 0 })],
          })
        )),
      }),
      ...[
        ['APP-2027-1000', 'B.Sc. Computer Science', '3.82', 'Offered (AutoCrat PDF)', 'SENT · Quota OK (1,480 left)'],
        ['APP-2027-1001', 'B.Sc. Public Admin', '3.45', 'Offered (AutoCrat PDF)', 'SENT · Quota OK (1,479 left)'],
        ['APP-2027-1002', 'B.Eng. Civil Eng.', '2.78', 'Conditional Interview', 'QUEUED · Batch #2 (+5m)'],
      ].map((r, rIdx) => (
        new TableRow({
          cantSplit: true,
          children: r.map((val, cIdx) => (
            new TableCell({
              width: { size: widths[cIdx], type: WidthType.DXA },
              shading: { fill: rIdx % 2 === 1 ? PAPER : 'FFFFFF', type: ShadingType.CLEAR },
              borders: CARD_BORDERS,
              margins: { top: 60, bottom: 60, left: 85, right: 85 },
              children: [
                txt(val, {
                  font: cIdx === 0 ? 'Courier New' : 'Calibri',
                  bold: cIdx === 0 || cIdx === 4,
                  color: cIdx === 4 && val.startsWith('SENT') ? FOREST : cIdx === 4 ? TERRACOTTA : SLATE_DARK,
                  size: 15,
                  after: 0,
                }),
              ],
            })
          )),
        })
      )),
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            columnSpan: 5,
            shading: { fill: BLUE_BG, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 65, bottom: 65, left: 130, right: 130 },
            children: [
              txt(
                'AUTOMATED GPA THRESHOLD EVALUATION RULES:  GPA ≥ 3.00 → Auto-Admit & Merge Offer PDF  |  2.50–2.99 → Faculty Conditional Panel  |  < 2.50 → Regret Queue',
                { bold: true, color: NAVY, size: 15, after: 0 }
              ),
            ],
          }),
        ],
      }),
    ],
  });
}

const LOOKER_SPECS: Record<string, LookerDashboardSpec> = {
  'Figure 0.3': {
    bannerTitle: 'Chapter 0 · Registry Intake & Memorandum Dispatch',
    filters: ['Period: FY 2027', 'Source: Registry Sheet', 'Unit: All Units', 'Status: All'],
    kpis: [
      { label: 'Logged Requests', value: '1,248', delta: '100% Atomic IDs', tone: 'navy' },
      { label: 'Avg Turnaround', value: '3.1 mins', delta: '-99.9% vs 160 hrs', tone: 'forest' },
      { label: 'Form Error Rate', value: '0.0%', delta: 'Down from 4.0%', tone: 'forest' },
      { label: 'Annual Savings', value: '$15,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Requests by Administrative Unit',
    leftBars: [
      { label: 'Registry  ', bar: '████████████', metric: '38%' },
      { label: 'HR Unit   ', bar: '█████████   ', metric: '26%' },
      { label: 'Bursary   ', bar: '███████     ', metric: '21%' },
      { label: 'Facilities', bar: '█████       ', metric: '15%' },
    ],
    rightPanelTitle: 'Dispatch Status Ring Breakdown',
    rightRingLegend: [
      { segment: 'AutoCrat PDF Mailed', share: '84%' },
      { segment: 'In Review Queue', share: '11%' },
      { segment: 'Registered Pending Merge', share: '5%' },
    ],
    ledgerTitle: 'Recent Live Registry Activity Ledger',
    ledgerHeaders: ['Reference ID', 'Request Category', 'Origin Unit', 'Dispatch State'],
    ledgerRows: [
      ['REF-2027-1248', 'Transcript Verification', 'Registry', 'PDF MAILED (2m)'],
      ['REF-2027-1247', 'Staff ID Re-Issue', 'HR Unit', 'PDF MAILED (3m)'],
      ['REF-2027-1246', 'Clearance Certificate', 'Bursary', 'REGISTERED'],
    ],
    footerNote: 'Data Source: AIT_Master_Request_Database · License Spend: $0.00 USD',
  },
  'Figure 1.3': {
    bannerTitle: 'Chapter 1 · Westland University HR Onboarding',
    filters: ['Period: FY 2027', 'Sheet: DB_Employee', 'Faculty: All', 'Mode: Live'],
    kpis: [
      { label: 'Staff Onboarded', value: '342', delta: 'Zero Lost Packets', tone: 'navy' },
      { label: 'Profile Dispatch', value: '4 mins', delta: '-99.9% vs 18 days', tone: 'forest' },
      { label: 'HOD Lookup Rate', value: '100%', delta: 'Dynamic XLOOKUP', tone: 'forest' },
      { label: 'Annual Savings', value: '$12,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Onboarding Volume by Faculty',
    leftBars: [
      { label: 'Sciences  ', bar: '███████████ ', metric: '34%' },
      { label: 'Eng.      ', bar: '████████    ', metric: '25%' },
      { label: 'Registry  ', bar: '███████     ', metric: '22%' },
      { label: 'Medical   ', bar: '██████      ', metric: '19%' },
    ],
    rightPanelTitle: 'Provisioning Ring Breakdown',
    rightRingLegend: [
      { segment: 'Active on Day 1', share: '78%' },
      { segment: 'HOD Alert Acknowledged', share: '17%' },
      { segment: 'Scheduled Next Monday', share: '5%' },
    ],
    ledgerTitle: 'Department_Directory Auto-Alert Ledger',
    ledgerHeaders: ['Employee ID', 'Assigned Role', 'Department', 'Alert Status'],
    ledgerRows: [
      ['EMP-2027-342', 'Lecturer II', 'Computer Sci.', 'HOD ALERTED'],
      ['EMP-2027-341', 'Systems Analyst', 'ICT Registry', 'PROFILE PDF SENT'],
      ['EMP-2027-340', 'Lab Technologist', 'Chemistry', 'ACTIVE ON DAY 1'],
    ],
    footerNote: 'Data Source: DB_Employee_Onboarding + Department_Directory Tab',
  },
  'Figure 2.3': {
    bannerTitle: 'Chapter 2 · ISO 15489 Digital Archive & Retention',
    filters: ['Period: FY 2027', 'Vault: ARC Ledger', 'Category: All', 'Retention: Active'],
    kpis: [
      { label: 'Indexed Records', value: '4,820', delta: '100% ARC Tagged', tone: 'navy' },
      { label: 'Audit Retrieval', value: '5 secs', delta: 'Down from 14 days', tone: 'forest' },
      { label: 'Compliance Score', value: '100%', delta: 'Up from 52%', tone: 'forest' },
      { label: 'Penalty Avoided', value: '$100,000 USD', delta: 'Statutory Risk Avoided', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Statutory Retention Tier Mix',
    leftBars: [
      { label: '7-Yr Fiscal', bar: '████████████', metric: '44%' },
      { label: 'Permanent  ', bar: '████████    ', metric: '28%' },
      { label: '10-Yr Legal', bar: '█████       ', metric: '18%' },
      { label: '3-Yr Temp  ', bar: '███         ', metric: '10%' },
    ],
    rightPanelTitle: 'Retention Watch Ring Mix',
    rightRingLegend: [
      { segment: 'Active Sealed Vault', share: '89%' },
      { segment: '30-Day Review Notice Sent', share: '8%' },
      { segment: 'Scheduled Disposition', share: '3%' },
    ],
    ledgerTitle: 'Daily 08:00 Disposition Monitor Ledger',
    ledgerHeaders: ['Archive ID', 'Document Class', 'Expiry Rule', 'Custodian State'],
    ledgerRows: [
      ['ARC-2024-019', 'Vendor Tender Dossier', '3-Yr Statutory', '30-DAY ALERT SENT'],
      ['ARC-2027-482', 'Board Resolution 09', 'Permanent', 'ACTIVE VAULT'],
      ['ARC-2020-088', 'Staff Registry File', '7-Yr Retention', 'DISPOSITION DUE'],
    ],
    footerNote: 'Data Source: Master_Records_Index_Ledger · NDPA 2023 & ISO 15489-1:2016',
  },
  'Figure 3.4': {
    bannerTitle: 'Chapter 3 · AppSheet Field Operations & Hazard Routing',
    filters: ['Period: 30 Days', 'Source: Task_DB', 'Priority: All', 'Site: Campus Wide'],
    kpis: [
      { label: '30-Day Closure', value: '97%', delta: 'Up from 32%', tone: 'forest' },
      { label: 'Dispatch Lag', value: '30 secs', delta: 'Down from 14 days', tone: 'forest' },
      { label: 'Staff Hrs Saved', value: '468 / mo', delta: 'Zero WhatsApp Loss', tone: 'navy' },
      { label: 'Repairs Avoided', value: '$50,000 USD', delta: 'Emergency Spend Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Reported Faults by Priority',
    leftBars: [
      { label: 'Critical  ', bar: '████        ', metric: '14%' },
      { label: 'High      ', bar: '████████    ', metric: '27%' },
      { label: 'Medium    ', bar: '███████████ ', metric: '39%' },
      { label: 'Low       ', bar: '██████      ', metric: '20%' },
    ],
    rightPanelTitle: 'Field Resolution Ring Mix',
    rightRingLegend: [
      { segment: 'Verified Closed w/ PDF', share: '76%' },
      { segment: 'Engineer Dispatched (<30s)', share: '21%' },
      { segment: 'Pending Parts Inspection', share: '3%' },
    ],
    ledgerTitle: 'Escalated Critical Hazards Ledger',
    ledgerHeaders: ['Task ID', 'Facility Location', 'Severity', 'Dispatch Status'],
    ledgerRows: [
      ['TSK-2027-419', 'North Wing Breaker', 'CRITICAL', 'ENGINEER ON SITE'],
      ['TSK-2027-418', 'Cold-Room Sensor', 'HIGH', 'RESOLVED (2h 10m)'],
      ['TSK-2027-415', 'Water Main Valve', 'MEDIUM', 'PDF SIGN-OFF'],
    ],
    footerNote: 'Data Source: Task_Database · Installable Trigger Sub-30s Alert Pipeline',
  },
  'Figure 4.4': {
    bannerTitle: 'Chapter 4 · AGATS Senate & Committee Action Control',
    filters: ['Session: FY 2027', 'Body: Senate/Council', 'Vault: Restricted', 'SLA: Live'],
    kpis: [
      { label: 'Mandates Logged', value: '614', delta: 'Atomic ACT-IDs', tone: 'navy' },
      { label: 'Unfulfilled Rate', value: '2%', delta: 'Down from 38%', tone: 'forest' },
      { label: 'Minutes Draft', value: '2 hrs', delta: 'Down from 19 days', tone: 'forest' },
      { label: 'Panel Leaks', value: '0 Leaks', delta: '$25,000 USD Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Resolution Closure by Body',
    leftBars: [
      { label: 'Senate    ', bar: '████████████', metric: '98%' },
      { label: 'Council   ', bar: '███████████ ', metric: '96%' },
      { label: 'Tenders   ', bar: '████████████', metric: '99%' },
      { label: 'Appeals   ', bar: '███████████ ', metric: '95%' },
    ],
    rightPanelTitle: 'Mandate Execution Ring Mix',
    rightRingLegend: [
      { segment: 'Mandate Closed & Verified', share: '81%' },
      { segment: 'In Progress (<14d)', share: '17%' },
      { segment: '7-Day Reminder Active', share: '2%' },
    ],
    ledgerTitle: 'Active AGATS Directive Dispatch Ledger',
    ledgerHeaders: ['Action ID', 'Governance Resolution', 'Owner', 'Mandate Status'],
    ledgerRows: [
      ['ACT-1042', 'Curriculum Review Report', 'Dean Academic', 'CLOSED ON TIME'],
      ['ACT-1043', 'Zero-Trust Vault Audit', 'Registrar', 'IN PROGRESS'],
      ['ACT-1044', 'Lab Equipment Sign-Off', 'Bursar', '7-DAY REMINDER'],
    ],
    footerNote: 'Data Source: AGATS_Master_Database · Zero-Trust Vault Permission Stripping',
  },
  'Figure 5.3': {
    bannerTitle: 'Chapter 5 · 4-Tier Correspondence Classification Hub',
    filters: ['Period: FY 2027', 'Register: Correspondence', 'Tier: 01–04', 'Format: PDF'],
    kpis: [
      { label: 'Docs Routed', value: '2,190', delta: 'Auto-Numbered Refs', tone: 'navy' },
      { label: 'Circular Lag', value: '4 hrs', delta: '-95.4% vs 11 days', tone: 'forest' },
      { label: 'Folder Leaks', value: '0 Leaks', delta: 'Down from 14/qtr', tone: 'forest' },
      { label: 'Print Savings', value: '$30,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Routing by Security Tier',
    leftBars: [
      { label: '01 Public ', bar: '████████████', metric: '42%' },
      { label: '02 Intern.', bar: '██████████  ', metric: '35%' },
      { label: '03 Restr. ', bar: '█████       ', metric: '15%' },
      { label: '04 Confid.', bar: '███         ', metric: '8%' },
    ],
    rightPanelTitle: 'Genre Composition Ring Mix',
    rightRingLegend: [
      { segment: 'BLUF Memos & Circulars', share: '61%' },
      { segment: 'Briefing Notes & Letters', share: '27%' },
      { segment: 'Confidential Panel Briefs', share: '12%' },
    ],
    ledgerTitle: 'Programmatic Folder Routing Audit Ledger',
    ledgerHeaders: ['Reference No.', 'Document Genre', 'Security Tier', 'Vault Location'],
    ledgerRows: [
      ['AIT/MEMO/2027/0812', 'Staff Policy Brief', '02 Internal', 'FOLDER 02 SEALED'],
      ['AIT/CONF/2027/0041', 'Investigative Report', '04 Confid.', 'FOLDER 04 LOCKED'],
      ['AIT/CIRC/2027/0190', 'Academic Calendar', '01 Public', 'PORTAL (4 HRS)'],
    ],
    footerNote: 'Data Source: AIT_Correspondence_Register · resolveDestinationFolder()',
  },
  'Figure 6.5': {
    bannerTitle: 'Chapter 6 · HR Leave Lifecycle & 30-Day Surveillance',
    filters: ['Period: FY 2027', 'Sheet: Leave_Registry', 'Guard: POST', 'Cron: 30-Day'],
    kpis: [
      { label: 'Leave Cycle', value: '4 hrs', delta: '-96.3% vs 18 days', tone: 'forest' },
      { label: 'Lost Dossiers', value: '0 Files', delta: 'Down from 312/yr', tone: 'forest' },
      { label: 'Paper Saved', value: '120k pgs', delta: 'PDF Certificates', tone: 'navy' },
      { label: 'Annual Savings', value: '$20,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Absence Density by Leave Type',
    leftBars: [
      { label: 'Annual    ', bar: '████████████', metric: '56%' },
      { label: 'Study     ', bar: '█████       ', metric: '18%' },
      { label: 'Maternity ', bar: '████        ', metric: '15%' },
      { label: 'Medical   ', bar: '███         ', metric: '11%' },
    ],
    rightPanelTitle: 'Bot-Immune Approval Ring Mix',
    rightRingLegend: [
      { segment: 'Human POST Approved', share: '82%' },
      { segment: '30-Day Resumption Active', share: '14%' },
      { segment: 'Safelink GET Probes Blocked', share: '4%' },
    ],
    ledgerTitle: 'Token-Guarded Leave Approval Ledger',
    ledgerHeaders: ['Leave ID', 'Leave Classification', 'Token Check', 'Lifecycle State'],
    ledgerRows: [
      ['LV-0001084', 'Annual Leave (Bursary)', 'POST Verified', 'APPROVED & PDF SENT'],
      ['LV-0000912', 'Study Leave Return', '30-Day Cron', 'RESUMPTION ALERT'],
      ['LV-0001085', 'Scanner GET Prefetch', 'Read-Only', 'BOT BLOCKED SAFE'],
    ],
    footerNote: 'Data Source: HR_Leave_Master_Registry · Two-Step doGet -> doPost Shield',
  },
  'Figure 7.4': {
    bannerTitle: 'Chapter 7 · Admissions Funnel & Enrolment Yield',
    filters: ['Cohort: 2027/28', 'Sheet: Admissions_Reg', 'Faculty: All', 'Queue: 20/Run'],
    kpis: [
      { label: 'Offer Speed', value: '3 days', delta: 'Down from 42 days', tone: 'forest' },
      { label: 'Enrolment Yield', value: '72%', delta: 'Up from 38%', tone: 'forest' },
      { label: 'Lost Transcripts', value: '0%', delta: 'Down from 6%', tone: 'navy' },
      { label: 'Tuition Yield', value: '$120,000 USD', delta: 'Verified $/yr Yield', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Applicant Pipeline Funnel',
    leftBars: [
      { label: 'Submitted ', bar: '████████████', metric: '3,400' },
      { label: 'Verified  ', bar: '██████████  ', metric: '2,890' },
      { label: 'Offered   ', bar: '███████     ', metric: '1,950' },
      { label: 'Enrolled  ', bar: '█████       ', metric: '1,404' },
    ],
    rightPanelTitle: 'Offer Decision Ring Mix',
    rightRingLegend: [
      { segment: 'Auto-Admitted (GPA ≥ 3.00)', share: '57%' },
      { segment: 'Faculty Interview Queue', share: '28%' },
      { segment: 'Regret Notice Issued', share: '15%' },
    ],
    ledgerTitle: 'Throttled Batch Dispatch Monitor Ledger',
    ledgerHeaders: ['Applicant ID', 'Programme Track', 'Quota State', 'Offer Status'],
    ledgerRows: [
      ['APP-2027-1000', 'B.Sc. Computer Sci.', 'Batch #14 OK', '100% DELIVERED'],
      ['APP-2027-1001', 'B.Sc. Public Admin', 'Batch #14 OK', 'AUTO-MERGED PDF'],
      ['APP-2027-1002', 'B.Eng. Civil Eng.', 'FERPA Masked', 'PANEL VERIFIED'],
    ],
    footerNote: 'Data Source: Master_Admissions_Register · MAX_EMAILS_PER_RUN = 20',
  },
  'Figure 8.3': {
    bannerTitle: 'Chapter 8 · PDCA Service Desk & SLA Surveillance',
    filters: ['Period: FY 2027', 'Source: SLA_Master', 'Tier: Crit–Low', 'Survey: CSAT'],
    kpis: [
      { label: 'Mean Resolution', value: '2.4 days', delta: '-91.5% vs 28.4d', tone: 'forest' },
      { label: 'SLA Compliance', value: '96.5%', delta: 'Up from 61.8%', tone: 'forest' },
      { label: 'CSAT Index', value: '4.7 / 5.0', delta: 'Up from 2.1 / 5.0', tone: 'navy' },
      { label: 'Annual Savings', value: '$40,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'SLA Attainment by Priority Tier',
    leftBars: [
      { label: 'Crit (4h) ', bar: '███████████ ', metric: '95%' },
      { label: 'High (24h)', bar: '███████████ ', metric: '96%' },
      { label: 'Med (48h) ', bar: '████████████', metric: '97%' },
      { label: 'Low (72h) ', bar: '████████████', metric: '98%' },
    ],
    rightPanelTitle: 'SERVQUAL Root-Cause Ring Mix',
    rightRingLegend: [
      { segment: 'Resolved Within Target SLA', share: '96.5%' },
      { segment: 'Escalated & Closed (<24h)', share: '2.5%' },
      { segment: 'Active PDCA Process Redesign', share: '1.0%' },
    ],
    ledgerTitle: 'Hourly Escalation & 5-Whys PDCA Ledger',
    ledgerHeaders: ['Ticket ID', 'Service Queue', 'SLA Clock', 'Resolution State'],
    ledgerRows: [
      ['TCK-2027-0412', 'Critical Ward Call', '2h 55m / 4h', 'CLOSED WITHIN SLA'],
      ['TCK-2027-0419', 'Portal Access Issue', '26h / 24h', 'BREACH ESCALATED'],
      ['RCA-PDCA-004', 'Lab Form Timeout', '5-Whys Root', 'SYSTEM FIXED'],
    ],
    footerNote: 'Data Source: Service_Desk_Master_Log + Satisfaction_Responses · ISO 10002',
  },
  'Figure 9.4': {
    bannerTitle: 'Chapter 9 · Procurement Vote-Book & PO Control',
    filters: ['Fiscal Year: 2027', 'Ledger: Budget_DB', 'Matrix: Tier 1–3', 'Currency: USD/Table BM.4'],
    kpis: [
      { label: 'PO Cycle Time', value: '1.5 days', delta: '-93.2% vs 22 days', tone: 'forest' },
      { label: 'Maverick Blocked', value: '$200k USD', delta: 'Unbudgeted Stopped', tone: 'terracotta' },
      { label: 'Audit Queries', value: '0', delta: 'Unqualified Audit', tone: 'forest' },
      { label: 'Overhead Saved', value: '$45,000 USD', delta: 'Verified $/yr Saved', tone: 'navy' },
    ],
    leftPanelTitle: '3-Tier Spend Authorisation Mix',
    leftBars: [
      { label: 'T1 ≤$5k  ', bar: '███████████ ', metric: '52%' },
      { label: 'T2 ≤$25k ', bar: '███████     ', metric: '33%' },
      { label: 'T3 >$25k ', bar: '███         ', metric: '15%' },
    ],
    rightPanelTitle: 'Vote-Book Control Ring Mix',
    rightRingLegend: [
      { segment: 'LockService Committed POs', share: '88%' },
      { segment: 'Over-Budget Auto-Rejected', share: '9%' },
      { segment: 'AI Forensic Split-Order Flag', share: '3%' },
    ],
    ledgerTitle: 'Concurrent Budget Lock & PO Audit Ledger',
    ledgerHeaders: ['PO / Req ID', 'Procurement Item', 'Budget Check', 'Fiscal Action'],
    ledgerRows: [
      ['PO-2027-00412', 'Lab Reagents Supply', 'Vote Balance OK', 'FUNDS LOCKED & PDF'],
      ['REQ-2027-0891', 'Duplicate IT Hardware', 'Over Vote Line', 'AUTO-REJECTED'],
      ['AUD-2027-0019', 'Split-Invoice Check', 'VENDOR_C Token', 'FORENSIC CLEARED'],
    ],
    footerNote: 'Data Source: Procurement_Master_Register + Budget_Ledger · ISO 37001',
  },
  'Figure 10.3': {
    bannerTitle: 'Chapter 10 · Research Grants, Clinical & WCAG Inclusion',
    filters: ['Portfolio: $29M USD', 'Status: Active', 'IRB Risk: 0–100', 'WCAG: 2.2 AA'],
    kpis: [
      { label: 'IRB Clearance', value: '8 days', delta: 'Down from 60 days', tone: 'forest' },
      { label: 'Grant Freeze', value: '0.8%', delta: 'Down from 15.0%', tone: 'forest' },
      { label: 'Inclusion Triage', value: '4 mins', delta: 'Down from 45 mins', tone: 'navy' },
      { label: 'Portfolio Gain', value: '$35,000 USD', delta: 'Verified $/yr Saved', tone: 'terracotta' },
    ],
    leftPanelTitle: 'Weighted IRB Ethics Risk Split',
    leftBars: [
      { label: 'Exped (<50)', bar: '██████████  ', metric: '68%' },
      { label: 'Full (≥50) ', bar: '█████       ', metric: '32%' },
    ],
    rightPanelTitle: 'PHI Privacy & SLA Ring Mix',
    rightRingLegend: [
      { segment: 'Inclusion Met <48h SLA', share: '98%' },
      { segment: 'PHI Email Scan Clean (0 Leaks)', share: '100%' },
      { segment: 'Full Board Ethics Review', share: '32%' },
    ],
    ledgerTitle: 'IRB Grant & Clinical Inclusion SLA Ledger',
    ledgerHeaders: ['Protocol / Case', 'Track & Scope', 'Risk / SLA', 'Governance Status'],
    ledgerRows: [
      ['GRT-2027-0118', 'Equipment Grant', 'Score 30 (<50)', 'EXPEDITED (3 DAYS)'],
      ['ACC-2027-0092', 'Screen-Reader Aid', 'WCAG 2.2 AA', 'MET < 48h SLA'],
      ['ISO-27799-001', 'Clinical Email Body', 'PHI Redaction', '0 PHI EXPOSED'],
    ],
    footerNote: 'Data Source: Master_Admin_Tracker ($29M USD Portfolio) · ISO/IEC 40500',
  },
};

export function renderArchitecturalDiagramTable(
  figureHeading: string,
  headers: string[],
  rows: string[][]
): (Paragraph | Table)[] | null {
  if (!/^Figure\s+\d+\.\d+/i.test(figureHeading.trim())) return null;
  if (!headers || headers.length !== 2 || rows.length === 0) return null;

  const isContrastWorkflow =
    /(?:CURRENT STATE|LEGACY|As-Is)/i.test(headers[0]) &&
    /(?:FUTURE STATE|MODERN|AUTOMATED|To-Be)/i.test(headers[1]);

  if (isContrastWorkflow) {
    const legacySteps = rows.map((r) => (r[0] || '').trim()).filter(Boolean);
    const futureSteps = rows.map((r) => (r[1] || '').trim()).filter(Boolean);
    const maxPerLane = Math.max(legacySteps.length, futureSteps.length, 1);

    const renderSwimlaneRow = (
      poolLabel: string,
      actorRole: string,
      badgeGlyph: string,
      steps: string[],
      laneFill: string,
      accentHex: string,
      nodeFill: string,
      endGlyph: string
    ): Table => {
      const n = Math.min(Math.max(steps.length, 1), 5);
      const actorW = 1150;
      const arrowW = n >= 5 ? 250 : 320;
      const stepW = Math.floor((FULL_WIDTH_TWIPS - actorW - arrowW * n) / n);
      const colWidths: number[] = [actorW];
      for (let i = 0; i < n; i += 1) {
        colWidths.push(stepW);
        colWidths.push(arrowW);
      }
      const sum = colWidths.reduce((a, b) => a + b, 0);
      if (sum !== FULL_WIDTH_TWIPS) {
        colWidths[1] += FULL_WIDTH_TWIPS - sum;
      }

      const cells: TableCell[] = [
        new TableCell({
          width: { size: actorW, type: WidthType.DXA },
          shading: { fill: accentHex, type: ShadingType.CLEAR },
          borders: CARD_BORDERS,
          margins: { top: 80, bottom: 80, left: 70, right: 70 },
          children: [
            txt(poolLabel, {
              bold: true,
              color: 'FFFFFF',
              size: 14,
              align: AlignmentType.CENTER,
              after: 25,
              line: 200,
            }),
            txt(actorRole, {
              italic: true,
              color: 'E2E8F0',
              size: 13,
              align: AlignmentType.CENTER,
              after: 25,
              line: 190,
            }),
            txt(badgeGlyph, {
              bold: true,
              color: 'FFFFFF',
              size: 16,
              align: AlignmentType.CENTER,
              after: 0,
            }),
          ],
        }),
      ];

      const visibleSteps = steps.slice(0, n);
      if (steps.length > n) {
        visibleSteps[n - 1] = `${visibleSteps[n - 1]} | ${steps.slice(n).join(' → ')}`;
      }

      visibleSteps.forEach((stepText, idx) => {
        const colonIdx = stepText.indexOf(':');
        const stepTag = colonIdx !== -1 && colonIdx < 36 ? stepText.slice(0, colonIdx) : `Stage ${idx + 1}`;
        const stepBody = colonIdx !== -1 && colonIdx < 36 ? stepText.slice(colonIdx + 1).trim() : stepText;
        cells.push(
          new TableCell({
            width: { size: colWidths[1 + idx * 2], type: WidthType.DXA },
            shading: { fill: nodeFill, type: ShadingType.CLEAR },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 8, color: accentHex },
              bottom: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
              left: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
              right: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
            },
            margins: { top: 75, bottom: 75, left: 70, right: 70 },
            children: [
              txt(stepTag.toUpperCase(), {
                bold: true,
                color: accentHex,
                size: 13,
                after: 20,
                line: 195,
              }),
              txt(stepBody, {
                color: SLATE_DARK,
                size: 14,
                after: 0,
                line: 205,
              }),
            ],
          })
        );
        cells.push(
          new TableCell({
            width: { size: arrowW, type: WidthType.DXA },
            shading: { fill: laneFill, type: ShadingType.CLEAR },
            borders: CARD_BORDERS,
            margins: { top: 80, bottom: 80, left: 15, right: 15 },
            children: [
              txt(idx === visibleSteps.length - 1 ? endGlyph : '──▶', {
                bold: true,
                color: accentHex,
                size: 15,
                align: AlignmentType.CENTER,
                after: 0,
              }),
            ],
          })
        );
      });

      return new Table({
        width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
        columnWidths: colWidths,
        rows: [
          new TableRow({
            cantSplit: true,
            children: cells,
          }),
        ],
      });
    };

    const banner = new Table({
      width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
      columnWidths: [FULL_WIDTH_TWIPS],
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
              shading: { fill: NAVY, type: ShadingType.CLEAR },
              borders: NAVY_FRAME_BORDERS,
              margins: { top: 80, bottom: 80, left: 130, right: 130 },
              children: [
                txt(`BPMN 2.0 SWIMLANE PROCESS TRANSFORMATION  ·  ${maxPerLane}-STAGE ARCHITECTURE`, {
                  bold: true,
                  color: 'FFFFFF',
                  size: 17,
                  after: 20,
                }),
                txt(`AS-IS: ${headers[0]}   vs.   TO-BE: ${headers[1]}`, {
                  color: 'CBD5E1',
                  size: 14,
                  after: 0,
                }),
              ],
            }),
          ],
        }),
      ],
    });

    const footerBar = new Table({
      width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
      columnWidths: [FULL_WIDTH_TWIPS],
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
              shading: { fill: MINT_BG, type: ShadingType.CLEAR },
              borders: CARD_BORDERS,
              margins: { top: 60, bottom: 60, left: 120, right: 120 },
              children: [
                txt(
                  `BPMN TRANSFORMATION DELTA: Legacy Manual Bottlenecks Eliminated  ──▶  LockService + PropertiesService Atomic Control + Zero-Copy Audit Output`,
                  {
                    bold: true,
                    color: FOREST,
                    size: 14,
                    align: AlignmentType.CENTER,
                    after: 0,
                  }
                ),
              ],
            }),
          ],
        }),
      ],
    });

    const legacyLane = renderSwimlaneRow(
      'POOL 1: AS-IS',
      'Manual Actors',
      '○ → ⚠',
      legacySteps,
      'FEF2F2',
      CRIMSON,
      'FFFFFF',
      '⚠ LAG'
    );
    const futureLane = renderSwimlaneRow(
      'POOL 2: TO-BE',
      'AIT Cloud Engine',
      '⏱ → ◇',
      futureSteps,
      BLUE_BG,
      NAVY,
      PAPER,
      '◉ PDF'
    );

    return [banner, legacyLane, futureLane, footerBar];
  }

  // Pattern 2: Layered Vector Architecture Schematic (Figure X.2, 0.4, 6.1, 6.2, 6.3, 7.1, 8.1, 9.1, 10.2)
  const tierColW = 1050;
  const stageColW = 2850;
  const arrowColW = 420;
  const controlColW = FULL_WIDTH_TWIPS - tierColW - stageColW - arrowColW;
  const tierColors = [NAVY, STEEL_BLUE, FOREST, TERRACOTTA, SLATE_DARK];

  return [
    new Table({
      width: { size: FULL_WIDTH_TWIPS, type: WidthType.DXA },
      columnWidths: [tierColW, stageColW, arrowColW, controlColW],
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              columnSpan: 4,
              shading: { fill: NAVY, type: ShadingType.CLEAR },
              borders: NAVY_FRAME_BORDERS,
              margins: { top: 80, bottom: 80, left: 130, right: 130 },
              children: [
                txt(`LAYERED SYSTEM TOPOLOGY & GOVERNANCE SCHEMATIC  ·  ${rows.length}-TIER VECTOR FLOW`, {
                  bold: true,
                  color: 'FFFFFF',
                  size: 17,
                  after: 15,
                }),
                txt(`${headers[0]}   ──▶   ${headers[1]}`, {
                  color: 'CBD5E1',
                  size: 14,
                  after: 0,
                }),
              ],
            }),
          ],
        }),
        ...rows.map((r, rIdx) => {
          const tierHex = tierColors[rIdx % tierColors.length];
          const leftText = (r[0] || '').trim();
          const rightText = (r[1] || '').trim();
          return new TableRow({
            cantSplit: true,
            children: [
              new TableCell({
                width: { size: tierColW, type: WidthType.DXA },
                shading: { fill: tierHex, type: ShadingType.CLEAR },
                borders: CARD_BORDERS,
                margins: { top: 75, bottom: 75, left: 70, right: 70 },
                children: [
                  txt(`LAYER 0${rIdx + 1}`, {
                    bold: true,
                    color: 'FFFFFF',
                    size: 15,
                    align: AlignmentType.CENTER,
                    after: 15,
                  }),
                  txt(rIdx === 0 ? 'INGEST ◇' : rIdx === rows.length - 1 ? 'AUDIT ◉' : 'GATE ──▶', {
                    color: 'E2E8F0',
                    size: 13,
                    align: AlignmentType.CENTER,
                    after: 0,
                  }),
                ],
              }),
              new TableCell({
                width: { size: stageColW, type: WidthType.DXA },
                shading: { fill: rIdx % 2 === 1 ? PAPER : 'FFFFFF', type: ShadingType.CLEAR },
                borders: CARD_BORDERS,
                margins: { top: 75, bottom: 75, left: 95, right: 95 },
                children: [
                  txt(leftText, {
                    bold: true,
                    color: tierHex,
                    size: 15,
                    after: 0,
                    line: 220,
                  }),
                ],
              }),
              new TableCell({
                width: { size: arrowColW, type: WidthType.DXA },
                shading: { fill: SLATE_BG, type: ShadingType.CLEAR },
                borders: CARD_BORDERS,
                margins: { top: 75, bottom: 75, left: 20, right: 20 },
                children: [
                  txt('──▶', {
                    bold: true,
                    color: tierHex,
                    size: 16,
                    align: AlignmentType.CENTER,
                    after: 0,
                  }),
                ],
              }),
              new TableCell({
                width: { size: controlColW, type: WidthType.DXA },
                shading: { fill: rIdx % 2 === 1 ? SLATE_BG : 'FFFFFF', type: ShadingType.CLEAR },
                borders: CARD_BORDERS,
                margins: { top: 75, bottom: 75, left: 100, right: 100 },
                children: [
                  txt(rightText, {
                    color: SLATE_DARK,
                    size: 15,
                    after: 0,
                    line: 220,
                  }),
                ],
              }),
            ],
          });
        }),
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              columnSpan: 4,
              shading: { fill: LIMESTONE, type: ShadingType.CLEAR },
              borders: CARD_BORDERS,
              margins: { top: 55, bottom: 55, left: 120, right: 120 },
              children: [
                txt(
                  'Zero-Trust Flow Control: Atomic Script Lock · Parameterised Merge Guard · Immutable PDF Vault + Live Telemetry',
                  { italic: true, size: 14, color: '44403C', align: AlignmentType.CENTER, after: 0 }
                ),
              ],
            }),
          ],
        }),
      ],
    }),
  ];
}

export function renderFigureVisualBlock(headingText: string): (Paragraph | Table)[] {
  const match = /^(Figure\s+\d+\.\d+)/i.exec(headingText.trim());
  if (!match) return [];
  const figKey = match[1];

  if (figKey === 'Figure 0.5') {
    return [buildAutoCratPdfSampleCard()];
  }
  if (figKey === 'Figure 3.2') {
    return [buildAppSheetMobileMockup()];
  }
  if (figKey === 'Figure 4.2') {
    return [buildAgatsSidebarMockup()];
  }
  if (figKey === 'Figure 6.4') {
    return [
      buildTokenPortalCard({
        chromeUrl: 'https://script.google.com/macros/s/AKfycb.../exec?action=review&id=LV-0001001',
        banner: 'HR LEAVE ENDORSEMENT PORTAL (BOT-IMMUNE doGet → doPost)',
        tokenBadge: 'ONE-TIME UUID TOKEN',
        refId: 'LV-0001001 · Adaobi Nwosu (Academic Registry)',
        summaryLines: [
          'Leave Type: Annual Statutory Leave (15 Working Days)  |  Dates: 12 May – 30 May 2027',
          'Email Scanner Shield: GET view is strictly read-only. Safelinks/Defender bots cannot mutate Column Status.',
        ],
        approveLabel: 'CONFIRM & APPROVE',
        declineLabel: 'REJECT REQUEST',
        securityFoot: 'Consumes TOKEN_ once on POST and merges signed PDF certificate.',
      }),
    ];
  }
  if (figKey === 'Figure 7.3') {
    return [buildAdmissionsMonitorCard()];
  }
  if (figKey === 'Figure 9.3') {
    return [
      buildTokenPortalCard({
        chromeUrl: 'https://script.google.com/macros/s/AKfycb.../exec?action=po_auth&req=REQ-2027-0042',
        banner: 'PURCHASE ORDER AUTHORISATION PORTAL (ATOMIC LOCK + POST GUARD)',
        tokenBadge: 'TIER 2 DEPT HEAD SIGN-OFF',
        refId: 'REQ-2027-0042 → PO-2027-00018',
        summaryLines: [
          'Vendor: Meridian Scientific Supplies  |  Requested Spend: $6,200 USD',
          'Live Budget Ledger Check: Available Before = $24,500 USD -> PASS',
        ],
        approveLabel: 'CONFIRM & ISSUE PO',
        declineLabel: 'REJECT / RETURN',
        securityFoot: 'Executes commitBudgetSpend() inside LockService before emitting PO PDF.',
      }),
    ];
  }
  if (LOOKER_SPECS[figKey]) {
    return [buildLookerDashboardTable(LOOKER_SPECS[figKey])];
  }
  return [];
}
