import fs from 'node:fs';
import path from 'node:path';
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableOfContents,
  TableRow,
  TextRun,
  UnderlineType,
  WidthType,
} from 'docx';
import { CHAPTER_ENHANCEMENTS } from '../data/bestsellerEnhancements.ts';
import { BOOK_METADATA } from '../data/frontAndBackMatter.ts';
import type { ChapterData } from '../types/book.ts';
import {
  buildAccessCardFm1Visual,
  renderArchitecturalDiagramTable,
  renderFigureVisualBlock,
} from './figureVisuals.ts';
import {
  buildPortalChapterUrl,
  generateChapterQrPngBytes,
  resolveDefaultPublicPortalUrl,
} from './qrPortalHelper.ts';
import type { QrStudioConfig } from './qrPortalHelper.ts';

export type DocxBookScope = 'complete';

type DocChild = Paragraph | Table | TableOfContents;

type PdfBlock =
  | { type: 'paragraph'; text: string; bold?: boolean; italic?: boolean }
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'numbered'; text: string }
  | { type: 'table'; rows: string[][] }
  | { type: 'callout'; lines: string[] }
  | { type: 'code'; title: string; lines: string[] };

interface FullPdfBookPayload {
  frontMatter: PdfBlock[];
  chapters: Record<string, PdfBlock[]>;
  backMatter: PdfBlock[];
  endMatter?: PdfBlock[];
}

let cachedFullPdfBook: FullPdfBookPayload | null = null;

function getFullPdfBook(): FullPdfBookPayload {
  if (!cachedFullPdfBook) {
    const jsonPath = path.resolve(process.cwd(), 'src/data/fullPdfBook.json');
    const raw = fs.readFileSync(jsonPath, 'utf8');
    cachedFullPdfBook = JSON.parse(raw) as FullPdfBookPayload;
  }
  return cachedFullPdfBook;
}

const NAVY = '0F2942';
const STEEL_BLUE = '1E3A5F';
const TERRACOTTA = '9A3412';
const CRIMSON = '991B1B';
const FOREST = '14532D';
const AMBER = '92400E';
const LIMESTONE_SHADE = 'F3EFE8';
const ZEBRA_SHADE = 'F8FAFC';
const BLUE_CALLOUT_SHADE = 'EFF6FF';
const SLATE_Philosophy_SHADE = 'EEF3F8';
const CRIMSON_CALLOUT_SHADE = 'FEF2F2';
const GREEN_CALLOUT_SHADE = 'F0FDF4';
const PROMPT_SHADE = 'F1F5F9';
const TEMPLATE_SHADE = 'FFFBEB';
const CODE_SHADE = 'F8FAFC';
const BORDER_HEX = 'CBD5E1';

// A4 (11906 twips) minus left+right margins (2 * 1150 = 2300 twips) = 9606 twips
const PRINT_WIDTH_TWIPS = 9606;

const HAIRLINE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
};

const A4_PAGE_PROPERTIES = {
  size: {
    width: 11906, // A4 210mm in twips
    height: 16838, // A4 297mm in twips
  },
  margin: {
    top: 1150,
    right: 1150,
    bottom: 1150,
    left: 1150,
    header: 620,
    footer: 620,
  },
};

const LIVE_QR_VERIFIED_NOTE = 'Live Static Companion Portal: https://ait.com.ng (Zero Password)';

function sanitizeProse(text: string): string {
  if (!text) return '';
  return text
    .replace(/<\/?(?:td|tr|table|tbody|thead|th)\b[^>]*>/gi, ' ')
    .replace(/<(?:td|tr)\b[^>]*/gi, ' ')
    .replace(/\bcolspan\s*=\s*["']?\d+["']?/gi, ' ')
    .replace(/\s*\/>\s*/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function safeHyperlinkUri(url: string): string {
  return url.replace('[YOUR-CUSTOM-DOMAIN.ORG]', 'ait.com.ng');
}

function findFmSplitIdx(bookData: FullPdfBookPayload): number {
  const idx = bookData.frontMatter.findIndex(
    (b) => b.type === 'heading' && b.text.trim().toUpperCase() === 'FRONT MATTER'
  );
  return idx >= 0 ? idx : 15;
}

function p(
  text: string,
  options: {
    bold?: boolean;
    italic?: boolean;
    color?: string;
    size?: number;
    spacingBefore?: number;
    spacingAfter?: number;
    line?: number;
    font?: string;
    keepNext?: boolean;
    indentLeft?: number;
    borderBottomColor?: string;
    borderBottomSize?: number;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
  } = {}
): Paragraph {
  return new Paragraph({
    alignment: options.alignment,
    keepNext: options.keepNext,
    indent: options.indentLeft ? { left: options.indentLeft } : undefined,
    border: options.borderBottomColor
      ? {
          bottom: {
            style: BorderStyle.SINGLE,
            size: options.borderBottomSize ?? 8,
            color: options.borderBottomColor,
            space: 6,
          },
        }
      : undefined,
    spacing: {
      before: options.spacingBefore ?? 0,
      after: options.spacingAfter ?? 120,
      line: options.line ?? 285,
    },
    children: [
      new TextRun({
        text,
        bold: options.bold,
        italics: options.italic,
        color: options.color ?? '1C1917',
        size: options.size ?? 22, // 11pt print-grade body
        font: options.font ?? 'Calibri',
      }),
    ],
  });
}

function h1(text: string, size = 38): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    keepNext: true,
    spacing: { before: 120, after: 110 },
    children: [
      new TextRun({
        text,
        bold: true,
        color: NAVY,
        size,
        font: 'Georgia',
      }),
    ],
  });
}

function h2(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    keepNext: true,
    spacing: { before: 210, after: 95 },
    children: [
      new TextRun({
        text,
        bold: true,
        color: NAVY,
        size: 27, // 13.5pt
        font: 'Georgia',
      }),
    ],
  });
}

function h3(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    keepNext: true,
    spacing: { before: 150, after: 75 },
    children: [
      new TextRun({
        text,
        bold: true,
        color: NAVY,
        size: 23, // 11.5pt
        font: 'Calibri',
      }),
    ],
  });
}

function bullet(text: string, size = 21): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 75, line: 270 },
    children: [
      new TextRun({
        text,
        size,
        color: '1C1917',
        font: 'Calibri',
      }),
    ],
  });
}

function computeColumnWidths(headers: string[], rows: string[][]): number[] {
  const colCount = Math.max(headers.length, ...rows.map((r) => r.length), 1);
  if (colCount === 1) return [PRINT_WIDTH_TWIPS];

  const weights = Array.from({ length: colCount }, (_, colIdx) => {
    const headerLen = (headers[colIdx] || '').length;
    let maxBody = 0;
    for (const r of rows) {
      const len = (r[colIdx] || '').length;
      if (len > maxBody) maxBody = len;
    }
    const effLen = Math.max(headerLen * 1.15, Math.min(maxBody, 110), 10);
    return Math.sqrt(effLen);
  });

  const sumWeights = weights.reduce((a, b) => a + b, 0) || colCount;
  const minCol = Math.min(1150, Math.floor(PRINT_WIDTH_TWIPS / (colCount * 1.5)));
  const raw = weights.map((w) => Math.max(minCol, Math.round((w / sumWeights) * PRINT_WIDTH_TWIPS)));
  const total = raw.reduce((a, b) => a + b, 0);

  if (total !== PRINT_WIDTH_TWIPS) {
    let maxIdx = 0;
    for (let i = 1; i < raw.length; i += 1) {
      if (raw[i] > raw[maxIdx]) maxIdx = i;
    }
    raw[maxIdx] += PRINT_WIDTH_TWIPS - total;
  }
  return raw;
}

function makeCalloutBox(
  kicker: string,
  title: string,
  paragraphs: string[],
  fillHex: string,
  accentHex: string,
  inlineHeader = true
): Table {
  const headerPara = inlineHeader && title && title !== kicker
    ? new Paragraph({
        spacing: { after: 65, line: 265 },
        children: [
          new TextRun({
            text: `${kicker.toUpperCase()} — `,
            bold: true,
            size: 18,
            color: accentHex,
            font: 'Calibri',
          }),
          new TextRun({
            text: title,
            bold: true,
            size: 20,
            color: NAVY,
            font: 'Georgia',
          }),
        ],
      })
    : new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: kicker.toUpperCase(),
            bold: true,
            size: 18,
            color: accentHex,
            font: 'Calibri',
          }),
        ],
      });

  return new Table({
    width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [PRINT_WIDTH_TWIPS],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
            shading: { fill: fillHex, type: ShadingType.CLEAR },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
              left: { style: BorderStyle.SINGLE, size: 28, color: accentHex },
              right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
            },
            margins: { top: 120, bottom: 120, left: 175, right: 165 },
            children: [
              headerPara,
              ...paragraphs.map(
                (line) =>
                  new Paragraph({
                    spacing: { after: 60, line: 265 },
                    children: [
                      new TextRun({
                        text: line,
                        size: 20,
                        color: '1C1917',
                        font: 'Calibri',
                      }),
                    ],
                  })
              ),
            ],
          }),
        ],
      }),
    ],
  });
}

function makeCodeBlockBox(title: string, lines: string[]): Table {
  const safeLines = lines.length > 0 ? lines : [' '];
  const isTemplate = /^DOCUMENT TEMPLATE/i.test(title);
  const isPrompt = /^AI SYSTEM PROMPT/i.test(title);

  if (isTemplate || isPrompt) {
    const accentHex = isTemplate ? AMBER : STEEL_BLUE;
    const fillHex = isTemplate ? TEMPLATE_SHADE : PROMPT_SHADE;
    return new Table({
      width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
      columnWidths: [PRINT_WIDTH_TWIPS],
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
              shading: { fill: fillHex, type: ShadingType.CLEAR },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
                left: { style: BorderStyle.SINGLE, size: 28, color: accentHex },
                right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
              },
              margins: { top: 105, bottom: 105, left: 155, right: 145 },
              children: [
                p(title, {
                  bold: true,
                  color: accentHex,
                  size: 18,
                  spacingAfter: 65,
                  font: 'Calibri',
                }),
                ...safeLines.map((line) =>
                  p(line || ' ', {
                    font: 'Consolas',
                    size: 16,
                    spacingAfter: 18,
                    line: 215,
                    color: '1E293B',
                  })
                ),
              ],
            }),
          ],
        }),
      ],
    });
  }

  // GOOGLE APPS SCRIPT box: Dark Navy header banner + crisp Consolas unwrapped-friendly code listing
  return new Table({
    width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [PRINT_WIDTH_TWIPS],
    rows: [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
            shading: { fill: NAVY, type: ShadingType.CLEAR },
            borders: HAIRLINE_BORDERS,
            margins: { top: 80, bottom: 80, left: 150, right: 150 },
            children: [
              p(title, {
                bold: true,
                color: 'FFFFFF',
                size: 17,
                spacingAfter: 0,
                font: 'Consolas',
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
            shading: { fill: CODE_SHADE, type: ShadingType.CLEAR },
            borders: {
              ...HAIRLINE_BORDERS,
              left: { style: BorderStyle.SINGLE, size: 18, color: NAVY },
            },
            margins: { top: 100, bottom: 100, left: 130, right: 120 },
            children: safeLines.map((line) =>
              p(line || ' ', {
                font: 'Consolas',
                size: 15, // 7.5pt crisp Consolas ensures 95+ char production lines stay unbroken
                spacingAfter: 14,
                line: 205,
                color: '0F172A',
              })
            ),
          }),
        ],
      }),
    ],
  });
}

function makeSimpleTable(headers: string[], rows: string[][]): Table {
  // Special case matching PDF p.5: 90-Day Phased Roadmap 3-column blue-tinted Phase grid
  if (
    rows.length === 0 &&
    headers.length === 3 &&
    /^PHASE 1:/i.test(headers[0].trim())
  ) {
    const colW = Math.floor(PRINT_WIDTH_TWIPS / 3);
    const colWidths = [colW, colW, PRINT_WIDTH_TWIPS - colW * 2];
    return new Table({
      width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
      columnWidths: colWidths,
      rows: [
        new TableRow({
          cantSplit: true,
          children: headers.map((cellText, idx) => {
            const dotIdx = cellText.indexOf('. ');
            const headingLine = dotIdx !== -1 ? cellText.slice(0, dotIdx + 1) : cellText;
            const detailLine = dotIdx !== -1 ? cellText.slice(dotIdx + 2) : '';
            return new TableCell({
              width: { size: colWidths[idx], type: WidthType.DXA },
              shading: { fill: SLATE_Philosophy_SHADE, type: ShadingType.CLEAR },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 14, color: NAVY },
                bottom: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
                left: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
                right: { style: BorderStyle.SINGLE, size: 6, color: BORDER_HEX },
              },
              margins: { top: 95, bottom: 95, left: 110, right: 110 },
              children: [
                p(headingLine, {
                  bold: true,
                  color: NAVY,
                  size: 17,
                  spacingAfter: detailLine ? 45 : 0,
                  line: 235,
                }),
                ...(detailLine
                  ? [
                      p(detailLine, {
                        color: '334155',
                        size: 17,
                        spacingAfter: 0,
                        line: 235,
                      }),
                    ]
                  : []),
              ],
            });
          }),
        }),
      ],
    });
  }

  const colCount = Math.max(headers.length, ...rows.map((r) => r.length), 1);
  const padRow = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] ?? '');

  const normHeaders = padRow(headers);
  const normRows = rows.map(padRow);
  const colWidths = computeColumnWidths(normHeaders, normRows);
  const compactFontSize = colCount >= 7 ? 15 : colCount >= 5 ? 16 : 18;
  const cellSidePad = colCount >= 7 ? 65 : 100;

  return new Table({
    width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [
      new TableRow({
        tableHeader: true,
        cantSplit: true,
        children: normHeaders.map(
          (header, cIdx) =>
            new TableCell({
              width: { size: colWidths[cIdx], type: WidthType.DXA },
              shading: { fill: NAVY, type: ShadingType.CLEAR },
              borders: HAIRLINE_BORDERS,
              margins: { top: 85, bottom: 85, left: cellSidePad, right: cellSidePad },
              children: [
                new Paragraph({
                  spacing: { after: 10, line: 230 },
                  children: [
                    new TextRun({
                      text: header,
                      bold: true,
                      size: compactFontSize,
                      color: 'FFFFFF',
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            })
        ),
      }),
      ...normRows.map((r, rowIdx) =>
        new TableRow({
          cantSplit: true,
          children: r.map(
            (cellText, cIdx) =>
              new TableCell({
                width: { size: colWidths[cIdx], type: WidthType.DXA },
                shading:
                  rowIdx % 2 === 1
                    ? { fill: ZEBRA_SHADE, type: ShadingType.CLEAR }
                    : undefined,
                borders: HAIRLINE_BORDERS,
                margins: { top: 75, bottom: 75, left: cellSidePad, right: cellSidePad },
                children: [
                  new Paragraph({
                    spacing: { after: 10, line: 240 },
                    children: [
                      new TextRun({
                        text: cellText,
                        bold: cIdx === 0 && colCount <= 3,
                        size: compactFontSize,
                        color: '1C1917',
                        font: 'Calibri',
                      }),
                    ],
                  }),
                ],
              })
          ),
        })
      ),
    ],
  });
}

function renderPdfCalloutBlock(lines: string[]): Table {
  const safeLines = lines.filter((l) => l.trim().length > 0);
  const firstLine = safeLines[0] || 'AIT STRATEGIC INSIGHT';
  const restLines = safeLines.slice(1);

  const dashIdx = firstLine.indexOf(' — ');
  const kicker = dashIdx !== -1 ? firstLine.slice(0, dashIdx) : firstLine;
  const title =
    dashIdx !== -1
      ? firstLine.slice(dashIdx + 3)
      : '';
  const body = dashIdx !== -1 ? restLines : restLines;

  let fillHex = BLUE_CALLOUT_SHADE;
  let accentHex = NAVY;
  if (/CORE PHILOSOPHY|PORTFOLIO TOTALS/i.test(kicker)) {
    fillHex = SLATE_Philosophy_SHADE;
    accentHex = NAVY;
  } else if (/GOVERNANCE|COMPLIANCE|WARNING|TRAP|SAFEGUARD/i.test(kicker)) {
    fillHex = CRIMSON_CALLOUT_SHADE;
    accentHex = CRIMSON;
  } else if (/OPERATIONAL EFFICIENCY|COMPANION|TURNKEY/i.test(kicker)) {
    fillHex = GREEN_CALLOUT_SHADE;
    accentHex = FOREST;
  }

  return makeCalloutBox(
    kicker,
    title,
    body.length > 0 ? body : [kicker],
    fillHex,
    accentHex,
    Boolean(title)
  );
}

function renderSinglePdfBlock(block: PdfBlock, contextHeading = ''): (Paragraph | Table)[] {
  switch (block.type) {
    case 'heading': {
      const txt = sanitizeProse(block.text);
      if (block.level === 1) return [h1(txt)];
      if (block.level === 2) return [h2(txt)];
      return [h3(txt)];
    }
    case 'paragraph':
      return [
        p(sanitizeProse(block.text), {
          bold: block.bold,
          italic: block.italic,
        }),
      ];
    case 'bullet':
      return [bullet(sanitizeProse(block.text))];
    case 'numbered':
      return [
        p(sanitizeProse(block.text), {
          spacingAfter: 80,
          line: 270,
        }),
      ];
    case 'table': {
      if (!block.rows || block.rows.length === 0) return [];
      const cleanRows = block.rows.map((r) => r.map((c) => sanitizeProse(c)));
      const [headers, ...rows] = cleanRows;
      if (contextHeading && /^Figure\s+\d+\.\d+/i.test(contextHeading.trim())) {
        const archDiagram = renderArchitecturalDiagramTable(contextHeading, headers, rows);
        if (archDiagram) {
          return [...archDiagram, p(' ', { spacingAfter: 55 })];
        }
      }
      return [makeSimpleTable(headers, rows), p(' ', { spacingAfter: 45 })];
    }
    case 'callout':
      return [renderPdfCalloutBlock(block.lines.map((l) => sanitizeProse(l))), p(' ', { spacingAfter: 45 })];
    case 'code':
      return [makeCodeBlockBox(block.title, block.lines), p(' ', { spacingAfter: 55 })];
  }
}

/**
 * Splits Chapter opening subtitle+epigraph line (`pdfBlocks[2]`) into:
 * 1) Subtitle paragraph (with thin rule beneath)
 * 2) Quoted epigraph blockquotes (matching PDF pp. 22, 49, 73, ...)
 */
function renderChapterSubtitleAndEpigraph(rawText: string): Paragraph[] {
  const quoteIdx = rawText.indexOf('“');
  if (quoteIdx === -1) {
    return [
      p(rawText, {
        italic: true,
        color: '44403C',
        size: 22,
        spacingAfter: 140,
        borderBottomColor: BORDER_HEX,
      }),
    ];
  }
  const subtitle = rawText.slice(0, quoteIdx).trim();
  const epigraph = rawText.slice(quoteIdx).trim();
  return [
    p(subtitle, {
      italic: true,
      color: '44403C',
      size: 22,
      spacingAfter: 130,
      borderBottomColor: BORDER_HEX,
    }),
    p(epigraph, {
      italic: true,
      color: '57534E',
      size: 21,
      indentLeft: 280,
      spacingAfter: 150,
    }),
  ];
}

function buildHalfAndFullTitleSectionChildren(): DocChild[] {
  return [
    // Half-Title Page
    p('ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT)  •  VOLUME 1', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: TERRACOTTA,
      size: 21,
      spacingBefore: 3200,
      spacingAfter: 120,
    }),
    p('THE ZERO-COST DIGITAL OFFICE', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: NAVY,
      font: 'Georgia',
      size: 36,
      spacingAfter: 80,
    }),
    p('Administrative Information Technology (AIT)', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: TERRACOTTA,
      font: 'Calibri',
      size: 24,
      spacingAfter: 180,
    }),
    p(`${BOOK_METADATA.author}  •  Administrative Information Technology Researcher`, {
      alignment: AlignmentType.CENTER,
      italic: true,
      color: '57534E',
      size: 22,
      spacingAfter: 0,
    }),
    new Paragraph({ children: [new PageBreak()] }),

    // Full Title Page
    p('ADMINISTRATIVE INFORMATION TECHNOLOGY (AIT)  •  VOLUME 1', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: NAVY,
      size: 21,
      spacingBefore: 2200,
      spacingAfter: 60,
    }),
    p('INTERNATIONAL TEXTBOOK & PRACTICAL IMPLEMENTATION HANDBOOK', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: TERRACOTTA,
      size: 20,
      spacingAfter: 140,
    }),
    p(BOOK_METADATA.title, {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: NAVY,
      font: 'Georgia',
      size: 56, // 28pt
      spacingAfter: 160,
    }),
    p(BOOK_METADATA.subtitle, {
      alignment: AlignmentType.CENTER,
      italic: true,
      color: '44403C',
      size: 26,
      spacingAfter: 240,
      borderBottomColor: TERRACOTTA,
      borderBottomSize: 16,
    }),
    p(BOOK_METADATA.author, {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: NAVY,
      size: 28,
      spacingBefore: 260,
      spacingAfter: 60,
    }),
    p('Administrative Information Technology Researcher', {
      alignment: AlignmentType.CENTER,
      italic: true,
      color: '57534E',
      size: 22,
      spacingAfter: 2400,
    }),
    p('2027 EDITION (COMPLETE CHAPTERS 0–10)  •  ZERO-COST DIGITAL OFFICE (VOLUME 1)', {
      alignment: AlignmentType.CENTER,
      bold: true,
      color: NAVY,
      size: 20,
      spacingAfter: 60,
    }),
    p('Formal British English  •  APA 7th Edition Citations  •  Zero-Cost Cloud Implementation Labs', {
      alignment: AlignmentType.CENTER,
      italic: true,
      color: '57534E',
      size: 20,
      spacingAfter: 0,
    }),
  ];
}

function buildPreliminariesAndTocChildren(bookData: FullPdfBookPayload): DocChild[] {
  const elements: DocChild[] = [];
  const splitIdx = findFmSplitIdx(bookData);
  const fmHead = bookData.frontMatter.slice(0, splitIdx);

  // Page breaks keyed to content sections rather than brittle indices
  for (let i = 0; i < fmHead.length; i += 1) {
    const block = fmHead[i];
    if (
      block.type === 'heading' &&
      (block.text.startsWith('Executive Manifesto:') ||
        block.text.startsWith('Quick-Start Problem Selector:'))
    ) {
      elements.push(new Paragraph({ children: [new PageBreak()] }));
    }
    if (block.type === 'paragraph' && block.text.startsWith('EXECUTIVE ROI CHEAT SHEET')) {
      elements.push(new Paragraph({ children: [new PageBreak()] }));
      elements.push(
        p(block.text, {
          bold: true,
          color: TERRACOTTA,
          size: 19,
          spacingAfter: 60,
          keepNext: true,
        })
      );
      continue;
    }
    if (
      block.type === 'paragraph' &&
      block.text.startsWith('90-DAY PHASED IMPLEMENTATION ROADMAP')
    ) {
      elements.push(new Paragraph({ children: [new PageBreak()] }));
      elements.push(
        p(block.text, {
          bold: true,
          color: NAVY,
          size: 19,
          spacingAfter: 65,
          keepNext: true,
        })
      );
      continue;
    }
    elements.push(...renderSinglePdfBlock(block));
  }

  // PDF Pages 7–8: Table of Contents
  elements.push(
    new Paragraph({ children: [new PageBreak()] }),
    p('HANDBOOK DIRECTORY & CHAPTER ARCHITECTURE', {
      bold: true,
      color: TERRACOTTA,
      size: 19,
      keepNext: true,
      spacingAfter: 45,
    }),
    h1('Table of Contents'),
    p(
      'Live Microsoft Word navigation index. Right-click anywhere in the Table of Contents below and select "Update Field" (or press F9) to refresh print page numbers.',
      { italic: true, color: '57534E', spacingAfter: 120 }
    ),
    new TableOfContents('Table of Contents', {
      hyperlink: true,
      headingStyleRange: '1-2',
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  return elements;
}

async function buildFrontMatterChildren(
  bookData: FullPdfBookPayload,
  qrConfig: QrStudioConfig
): Promise<(Paragraph | Table)[]> {
  const masterUrl = qrConfig.baseUrl.trim().replace(/\/+$/, '');
  const masterQrBytes = await generateChapterQrPngBytes(masterUrl);
  const elements: (Paragraph | Table)[] = [];
  const fmRest = bookData.frontMatter.slice(findFmSplitIdx(bookData));
  let insertedAccessCard = false;

  for (let i = 0; i < fmRest.length; i += 1) {
    const block = fmRest[i];

    // PDF p.9 Front Matter opener: Terracotta kicker "FRONT MATTER" + Navy Georgia H1 "Administrative Information Technology (AIT)"
    if (
      i === 0 &&
      block.type === 'heading' &&
      /^FRONT MATTER$/i.test(block.text.trim())
    ) {
      elements.push(
        p('FRONT MATTER', {
          bold: true,
          color: TERRACOTTA,
          size: 19,
          keepNext: true,
          spacingAfter: 45,
        })
      );
      continue;
    }

    if (i === 1 && block.type === 'heading') {
      elements.push(h1(block.text, 44));
      continue;
    }

    if (i === 2 && block.type === 'paragraph') {
      elements.push(
        p(block.text, {
          italic: true,
          color: '44403C',
          size: 22,
          spacingAfter: 140,
          borderBottomColor: BORDER_HEX,
        })
      );
      continue;
    }

    if (block.type === 'heading' && block.level === 1) {
      elements.push(h2(block.text));
    } else {
      elements.push(...renderSinglePdfBlock(block));
    }

    // PDF p.17: Native dark-navy 3-column Companion Access Card FM.1 immediately under its subtitle
    if (
      !insertedAccessCard &&
      block.type === 'paragraph' &&
      block.text.includes('One-click Google Drive /copy')
    ) {
      elements.push(
        buildAccessCardFm1Visual(masterUrl, masterQrBytes),
        p(' ', { spacingAfter: 65 })
      );
      insertedAccessCard = true;
    }
  }

  if (!insertedAccessCard) {
    elements.push(
      buildAccessCardFm1Visual(masterUrl, masterQrBytes),
      p(' ', { spacingAfter: 65 })
    );
  }

  elements.push(new Paragraph({ children: [new PageBreak()] }));
  return elements;
}

function buildPartDivider(partNum: 1 | 2): (Paragraph | Table)[] {
  const isPart1 = partNum === 1;
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 3200, after: 140 },
      children: [
        new TextRun({
          text: isPart1 ? 'PART I' : 'PART II',
          bold: true,
          color: TERRACOTTA,
          size: 28,
          font: 'Calibri',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: {
        bottom: {
          style: BorderStyle.SINGLE,
          size: 18,
          color: NAVY,
          space: 14,
        },
      },
      spacing: { after: 240 },
      children: [
        new TextRun({
          text: isPart1
            ? 'FOUNDATIONS & CORE WORKFLOW ARCHITECTURE'
            : 'ENTERPRISE, SECTORAL & SPECIALISED OPERATIONS',
          bold: true,
          color: NAVY,
          size: 44,
          font: 'Georgia',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 400 },
      children: [
        new TextRun({
          text: isPart1
            ? 'Chapters 0 through 5 · Registry Requests, HR Onboarding, Digital Archives, Field Task Routing, Governance Action Tracking (AGATS) & Classified Correspondence'
            : 'Chapters 6 through 10 · HR Leave Lifecycle, Admissions Queue Throttling, Service Desk SLAs, Fiscal Procurement Control & Healthcare/Inclusion Engines',
          italics: true,
          color: '57534E',
          size: 23,
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] }),
  ];
}

/**
 * Full-page framed Closing Sheet matching PDF pp. 48, 72, 95, 117, 144, 171, 204, 227, 247, 274, 295:
 * "CHAPTER N BEGINNER STARTER KIT & QR SHEET - NO PASSWORD NEEDED"
 */
function buildClosingChapterQrSheet(
  ch: ChapterData,
  chapterQrUrl: string,
  chapterQrBytes: Uint8Array
): Table {
  const enh = CHAPTER_ENHANCEMENTS[ch.chapterNumber];
  const innerWidth = PRINT_WIDTH_TWIPS - 360;
  const qrBoxColW = 2250;
  const infoBoxColW = innerWidth - qrBoxColW;

  const qrInnerBox = new Table({
    width: { size: innerWidth, type: WidthType.DXA },
    columnWidths: [qrBoxColW, infoBoxColW],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: qrBoxColW, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: HAIRLINE_BORDERS,
            margins: { top: 90, bottom: 90, left: 85, right: 85 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 35 },
                children: [
                  new ImageRun({
                    type: 'png',
                    data: chapterQrBytes,
                    transformation: { width: 108, height: 108 },
                  }),
                ],
              }),
              p('NO LOGIN NEEDED', {
                alignment: AlignmentType.CENTER,
                bold: true,
                color: FOREST,
                size: 15,
                spacingAfter: 0,
              }),
            ],
          }),
          new TableCell({
            width: { size: infoBoxColW, type: WidthType.DXA },
            shading: { fill: ZEBRA_SHADE, type: ShadingType.CLEAR },
            borders: HAIRLINE_BORDERS,
            margins: { top: 95, bottom: 95, left: 130, right: 130 },
            children: [
              p(`OPEN ONLY CHAPTER ${ch.chapterNumber} STARTER KIT (1-CLICK COPY)`, {
                bold: true,
                color: NAVY,
                size: 19,
                spacingAfter: 40,
              }),
              p(
                '3 Easy Steps - Zero Coding Required:  1) Scan QR or click link  ->  2) Tap Copy Script / Copy Row 1 Headers (Cell A1 -> Data -> Split text to columns: Detect automatically, Comma, Semicolon, or Custom)  ->  3) Paste directly into Google Apps Script.',
                {
                  bold: true,
                  color: FOREST,
                  size: 17,
                  spacingAfter: 45,
                  line: 235,
                }
              ),
              p(
                `Clickable Signed Link (opens Chapter ${ch.chapterNumber} only):`,
                {
                  bold: true,
                  color: '57534E',
                  size: 16,
                  spacingAfter: 18,
                }
              ),
              new Paragraph({
                spacing: { after: 20, line: 215 },
                children: [
                  new ExternalHyperlink({
                    link: safeHyperlinkUri(chapterQrUrl),
                    children: [
                      new TextRun({
                        text: chapterQrUrl,
                        font: 'Consolas',
                        size: 15,
                        color: NAVY,
                        underline: { type: UnderlineType.SINGLE, color: NAVY },
                      }),
                    ],
                  }),
                ],
              }),
              p(LIVE_QR_VERIFIED_NOTE, {
                italic: true,
                color: FOREST,
                size: 14,
                spacingAfter: 0,
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const goldenRuleBox = makeCalloutBox(
    `AIT GOLDEN RULE - CHAPTER ${ch.chapterNumber}`,
    enh ? enh.bestsellerGoldenRule : ch.scriptDescription,
    enh ? [`15-Min First Win: ${enh.quickWinChallenge}`] : [],
    LIMESTONE_SHADE,
    NAVY,
    false
  );

  const flowStepCards: (Paragraph | Table)[] = enh
    ? [
        p('NO-CODE EXECUTIVE OVERVIEW FLOWCHART (HOW THIS SYSTEM WORKS)', {
          bold: true,
          color: NAVY,
          size: 17,
          spacingBefore: 85,
          spacingAfter: 55,
        }),
        ...enh.executiveFlowchart.flatMap((step) => [
          new Table({
            width: { size: innerWidth, type: WidthType.DXA },
            columnWidths: [innerWidth],
            rows: [
              new TableRow({
                cantSplit: true,
                children: [
                  new TableCell({
                    width: { size: innerWidth, type: WidthType.DXA },
                    shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
                      left: { style: BorderStyle.SINGLE, size: 18, color: TERRACOTTA },
                      right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
                    },
                    margins: { top: 65, bottom: 65, left: 115, right: 115 },
                    children: [
                      new Paragraph({
                        spacing: { after: 18, line: 220 },
                        children: [
                          new TextRun({
                            text: `Step 0${step.step}  ·  ${step.stageLabel.toUpperCase()}  —  `,
                            bold: true,
                            color: TERRACOTTA,
                            size: 16,
                            font: 'Calibri',
                          }),
                          new TextRun({
                            text: step.plainEnglishTitle,
                            bold: true,
                            color: NAVY,
                            size: 17,
                            font: 'Calibri',
                          }),
                        ],
                      }),
                      p(step.executiveSummary, {
                        size: 16,
                        color: '334155',
                        spacingAfter: 0,
                        line: 220,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          p(' ', { spacingAfter: 25, line: 120 }),
        ]),
      ]
    : [];

  return new Table({
    width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
    columnWidths: [PRINT_WIDTH_TWIPS],
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          new TableCell({
            width: { size: PRINT_WIDTH_TWIPS, type: WidthType.DXA },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 18, color: NAVY },
              bottom: { style: BorderStyle.SINGLE, size: 18, color: NAVY },
              left: { style: BorderStyle.SINGLE, size: 18, color: NAVY },
              right: { style: BorderStyle.SINGLE, size: 18, color: NAVY },
            },
            margins: { top: 150, bottom: 130, left: 180, right: 180 },
            children: [
              p(`CHAPTER ${ch.chapterNumber} BEGINNER STARTER KIT & QR SHEET - NO PASSWORD NEEDED`, {
                bold: true,
                color: TERRACOTTA,
                size: 18,
                spacingAfter: 35,
              }),
              p(`Chapter ${ch.chapterNumber}: ${ch.title}`, {
                bold: true,
                color: NAVY,
                font: 'Georgia',
                size: 30,
                spacingAfter: 45,
              }),
              p(
                `Scan or click to open ONLY Chapter ${ch.chapterNumber} scripts, spreadsheets, templates, and prompts (/AIT_Companion_Starter_Kit/${ch.starterKitFolder}/). Zero password or login required; other chapters remain locked.`,
                {
                  italic: true,
                  color: '44403C',
                  size: 18,
                  spacingAfter: 90,
                  line: 240,
                }
              ),
              qrInnerBox,
              p(' ', { spacingAfter: 40, line: 140 }),
              goldenRuleBox,
              ...flowStepCards,
              p(
                `Drive Folder: ${ch.starterKitFolder}  |  Primary Script: ${ch.scriptFilename}  |  Workbook: ${ch.workbookName}  |  ID Format: ${ch.idFormat}`,
                {
                  color: '57534E',
                  size: 15,
                  spacingBefore: 55,
                  spacingAfter: 0,
                  borderBottomColor: BORDER_HEX,
                  borderBottomSize: 4,
                }
              ),
            ],
          }),
        ],
      }),
    ],
  });
}

async function buildChapterChildren(
  ch: ChapterData,
  bookData: FullPdfBookPayload,
  qrConfig: QrStudioConfig
): Promise<(Paragraph | Table)[]> {
  const pdfBlocks = bookData.chapters[String(ch.chapterNumber)] || [];
  const elements: (Paragraph | Table)[] = [];
  const chapterQrUrl = buildPortalChapterUrl(
    qrConfig.baseUrl,
    ch.chapterNumber,
    qrConfig.mode,
    ch.starterKitFolder,
    ch.scriptFilename,
    qrConfig.chapterTokens?.[ch.chapterNumber]
  );
  const chapterQrBytes = await generateChapterQrPngBytes(chapterQrUrl);

  // Exact PDF Chapter Header: Terracotta "CHAPTER N" kicker + Georgia Navy H1 Title
  elements.push(
    p(`CHAPTER ${ch.chapterNumber}`, {
      bold: true,
      color: TERRACOTTA,
      size: 20,
      keepNext: true,
      spacingAfter: 45,
    }),
    h1(ch.title, 44)
  );

  let activeFigureHeading = '';

  for (let i = 0; i < pdfBlocks.length; i += 1) {
    const block = pdfBlocks[i];

    // Skip raw "CHAPTER N" H1 and raw Chapter Title H3 (rendered canonically right above)
    if (
      i <= 1 &&
      block.type === 'heading' &&
      /^CHAPTER\s+\d+$/i.test(block.text.trim())
    ) {
      continue;
    }
    if (
      i <= 2 &&
      block.type === 'heading' &&
      block.level === 3 &&
      block.text.startsWith(ch.title.split('—')[0].trim().slice(0, 18))
    ) {
      continue;
    }

    // Split subtitle + epigraph blockquote at index 2 cleanly
    if (i === 2 && block.type === 'paragraph') {
      elements.push(...renderChapterSubtitleAndEpigraph(block.text));
      continue;
    }

    // Bold "CHAPTER N At a Glance" kicker
    if (
      i === 3 &&
      block.type === 'paragraph' &&
      /At a Glance/i.test(block.text)
    ) {
      elements.push(
        p(block.text, {
          bold: true,
          color: NAVY,
          size: 20,
          keepNext: true,
          spacingAfter: 65,
        })
      );
      continue;
    }

    if (block.type === 'heading') {
      activeFigureHeading = /^Figure\s+\d+\.\d+/i.test(block.text.trim()) ? block.text.trim() : '';
      if (block.level === 1) {
        elements.push(h2(block.text));
        continue;
      }
    }

    elements.push(...renderSinglePdfBlock(block, activeFigureHeading));

    if (block.type === 'table') {
      activeFigureHeading = '';
    }

    // Render crisp native figure mockup right after caption + 1-line subtitle for the 17 visual figures
    if (
      block.type === 'heading' &&
      /^Figure\s+\d+\.\d+/i.test(block.text.trim()) &&
      pdfBlocks[i + 1]?.type === 'paragraph' &&
      pdfBlocks[i + 2]?.type !== 'table'
    ) {
      const figVisuals = renderFigureVisualBlock(block.text);
      if (figVisuals.length > 0) {
        elements.push(...renderSinglePdfBlock(pdfBlocks[i + 1]));
        elements.push(...figVisuals, p(' ', { spacingAfter: 55 }));
        activeFigureHeading = '';
        i += 1;
        continue;
      }
    }
  }

  // Exact Full-Page Closing QR Sheet matching PDF pp. 48, 72, 95, 117, 144, 171, 204, 227, 247, 274, 295
  elements.push(
    new Paragraph({ children: [new PageBreak()] }),
    buildClosingChapterQrSheet(ch, chapterQrUrl, chapterQrBytes),
    new Paragraph({ children: [new PageBreak()] })
  );

  return elements;
}

function buildBackMatterChildren(bookData: FullPdfBookPayload): (Paragraph | Table)[] {
  const elements: (Paragraph | Table)[] = [];
  const bm = bookData.backMatter;

  for (let i = 0; i < bm.length; i += 1) {
    const block = bm[i];

    if (
      i === 0 &&
      block.type === 'heading' &&
      /^BACK MATTER$/i.test(block.text.trim())
    ) {
      elements.push(
        p('BACK MATTER', {
          bold: true,
          color: TERRACOTTA,
          size: 20,
          keepNext: true,
          spacingAfter: 45,
        })
      );
      continue;
    }

    if (i === 1 && block.type === 'heading') {
      elements.push(h1(block.text, 44));
      continue;
    }

    if (i === 2 && block.type === 'paragraph') {
      elements.push(
        p(block.text, {
          italic: true,
          color: '44403C',
          size: 22,
          spacingAfter: 140,
          borderBottomColor: BORDER_HEX,
        })
      );
      continue;
    }

    if (block.type === 'heading' && block.level === 1) {
      elements.push(h2(block.text));
      continue;
    }

    elements.push(...renderSinglePdfBlock(block));
  }

  return elements;
}

function buildEndMatterChildren(bookData: FullPdfBookPayload): (Paragraph | Table)[] {
  const elements: (Paragraph | Table)[] = [];
  const em = bookData.endMatter || [];
  if (em.length === 0) return elements;
  elements.push(new Paragraph({ children: [new PageBreak()] }));
  for (let i = 0; i < em.length; i += 1) {
    const block = em[i];
    if (i === 0 && block.type === 'heading' && /^END MATTER$/i.test(block.text.trim())) {
      elements.push(
        p('END MATTER', {
          bold: true,
          color: TERRACOTTA,
          size: 20,
          keepNext: true,
          spacingAfter: 45,
        })
      );
      continue;
    }
    if (i === 1 && block.type === 'heading') {
      elements.push(h1(`END MATTER: ${block.text}`, 44));
      continue;
    }
    if (i === 2 && block.type === 'paragraph') {
      elements.push(
        p(block.text, {
          italic: true,
          color: '44403C',
          size: 22,
          spacingAfter: 140,
          borderBottomColor: BORDER_HEX,
        })
      );
      continue;
    }
    elements.push(...renderSinglePdfBlock(block));
  }
  return elements;
}

export async function createMonographDocument(
  chapters: ChapterData[],
  _scope: DocxBookScope = 'complete',
  qrConfigInput?: Partial<QrStudioConfig>
): Promise<Document> {
  const bookData = getFullPdfBook();
  const qrConfig: QrStudioConfig = {
    mode: qrConfigInput?.mode ?? 'portal',
    baseUrl: qrConfigInput?.baseUrl?.trim() || resolveDefaultPublicPortalUrl(),
    chapterTokens: qrConfigInput?.chapterTokens,
  };

  const titleSectionChildren = buildHalfAndFullTitleSectionChildren();
  const bodyChildren: DocChild[] = [];

  bodyChildren.push(...buildPreliminariesAndTocChildren(bookData));
  bodyChildren.push(...(await buildFrontMatterChildren(bookData, qrConfig)));
  bodyChildren.push(...buildPartDivider(1));

  let addedPart2Divider = false;
  for (const ch of chapters) {
    if (ch.part === 2 && !addedPart2Divider) {
      bodyChildren.push(...buildPartDivider(2));
      addedPart2Divider = true;
    }
    bodyChildren.push(...(await buildChapterChildren(ch, bookData, qrConfig)));
  }

  bodyChildren.push(...buildBackMatterChildren(bookData));
  bodyChildren.push(...buildEndMatterChildren(bookData));

  const emptyHeader = new Header({ children: [] });
  const emptyFooter = new Footer({ children: [] });

  const runningHeader = new Header({
    children: [
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        border: {
          bottom: {
            style: BorderStyle.SINGLE,
            size: 4,
            color: BORDER_HEX,
            space: 4,
          },
        },
        children: [
          new TextRun({
            text: `${BOOK_METADATA.title}  •  ${BOOK_METADATA.author}`,
            italics: true,
            size: 16,
            color: '78716C',
            font: 'Calibri',
          }),
        ],
      }),
    ],
  });

  const runningFooter = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: 'Administrative Information Technology (AIT)  •  Chapter-Locked Zero-Password QR Companion  •  Page ',
            size: 16,
            color: '78716C',
            font: 'Calibri',
          }),
          new TextRun({
            children: [PageNumber.CURRENT],
            bold: true,
            size: 16,
            color: NAVY,
          }),
          new TextRun({
            text: ' of ',
            size: 16,
            color: '78716C',
          }),
          new TextRun({
            children: [PageNumber.TOTAL_PAGES],
            bold: true,
            size: 16,
            color: NAVY,
          }),
        ],
      }),
    ],
  });

  return new Document({
    features: {
      updateFields: true,
    },
    creator: BOOK_METADATA.author,
    title: `${BOOK_METADATA.title} — Complete Edition (Front Matter, Chapters 0–10 & Index)`,
    description: BOOK_METADATA.subtitle,
    sections: [
      {
        properties: { page: A4_PAGE_PROPERTIES },
        headers: { default: emptyHeader },
        footers: { default: emptyFooter },
        children: titleSectionChildren,
      },
      {
        properties: { page: A4_PAGE_PROPERTIES },
        headers: { default: runningHeader },
        footers: { default: runningFooter },
        children: bodyChildren,
      },
    ],
  });
}

export async function exportDocxBlob(doc: Document): Promise<Blob> {
  return Packer.toBlob(doc);
}

export async function exportDocxBytes(doc: Document): Promise<Uint8Array> {
  return Packer.toBuffer(doc);
}
