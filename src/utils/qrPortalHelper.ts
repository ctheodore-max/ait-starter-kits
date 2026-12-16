import JSZip from 'jszip';
import QRCode from 'qrcode';
import { BOOK_METADATA } from '../data/frontAndBackMatter.ts';
import type { ChapterData } from '../types/book.ts';

export type QrTargetMode = 'portal' | 'github';

export interface QrStudioConfig {
  mode: QrTargetMode;
  baseUrl: string;
  chapterTokens?: Record<number, string>;
}

export interface ParsedPortalHash {
  tab: 'starter-kit' | 'reader';
  chapterNumber: number;
  focusedChapterOnly?: boolean;
  chapterToken?: string;
}

export function sanitizePublicPortalBaseUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, '');
  if (!trimmed) return BOOK_METADATA.canonicalPortalUrl;
  const lower = trimmed.toLowerCase();
  if (
    lower.includes('localhost') ||
    lower.includes('127.0.0.1') ||
    lower.includes('0.0.0.0') ||
    lower.includes('ait-handbook.org') ||
    lower.includes('.run.app') ||
    lower.includes('your-custom-domain.org')
  ) {
    return BOOK_METADATA.canonicalPortalUrl;
  }
  return trimmed;
}

export function resolveDefaultPublicPortalUrl(): string {
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return sanitizePublicPortalBaseUrl(window.location.origin);
  }
  return BOOK_METADATA.canonicalPortalUrl;
}

export function padChapterNumber(chapterNumber: number): string {
  return String(chapterNumber).padStart(2, '0');
}

export function parsePortalHash(hash: string): ParsedPortalHash | null {
  const clean = hash.trim().replace(/^#/, '');
  const kitMatch = /^kit-ch(\d{1,2})$/i.exec(clean);
  if (kitMatch) {
    const num = Number(kitMatch[1]);
    if (Number.isInteger(num) && num >= 0 && num <= 10) {
      return { tab: 'starter-kit', chapterNumber: num, focusedChapterOnly: true };
    }
  }
  const readerMatch = /^ch(\d{1,2})$/i.exec(clean);
  if (readerMatch) {
    const num = Number(readerMatch[1]);
    if (Number.isInteger(num) && num >= 0 && num <= 10) {
      return { tab: 'reader', chapterNumber: num, focusedChapterOnly: false };
    }
  }
  return null;
}

export function parsePortalLocation(
  search: string,
  hash: string,
  pathname = ''
): ParsedPortalHash | null {
  if (pathname) {
    const pathMatch = /^\/kit\/ch(0[0-9]|10)\/?$/i.exec(pathname.trim());
    if (pathMatch) {
      return {
        tab: 'starter-kit',
        chapterNumber: Number(pathMatch[1]),
        focusedChapterOnly: true,
      };
    }
  }
  if (search) {
    const params = new URLSearchParams(search);
    const kToken = params.get('k');
    if (kToken && /^c\d{1,2}\.[a-f0-9]{12,64}$/i.test(kToken.trim())) {
      const chMatch = /^c(\d{1,2})\./i.exec(kToken.trim());
      const chNum = chMatch ? Number(chMatch[1]) : -1;
      return {
        tab: 'starter-kit',
        chapterNumber: chNum,
        focusedChapterOnly: true,
        chapterToken: kToken.trim(),
      };
    }
    if (kToken && kToken.trim().length > 0) {
      return {
        tab: 'starter-kit',
        chapterNumber: -1,
        focusedChapterOnly: true,
        chapterToken: kToken.trim(),
      };
    }
    const kitParam = params.get('kit');
    if (kitParam !== null && /^\d{1,2}$/.test(kitParam.trim())) {
      const num = Number(kitParam.trim());
      if (Number.isInteger(num) && num >= 0 && num <= 10) {
        return { tab: 'starter-kit', chapterNumber: num, focusedChapterOnly: true };
      }
    }
    const chParam = params.get('ch');
    if (chParam !== null && /^\d{1,2}$/.test(chParam.trim())) {
      const num = Number(chParam.trim());
      if (Number.isInteger(num) && num >= 0 && num <= 10) {
        return { tab: 'reader', chapterNumber: num, focusedChapterOnly: false };
      }
    }
  }
  return parsePortalHash(hash);
}

export function buildPortalChapterUrl(
  baseUrl: string,
  chapterNumber: number,
  mode: QrTargetMode,
  folder?: string,
  scriptFilename?: string,
  signedToken?: string
): string {
  const cleanBase =
    mode === 'portal'
      ? sanitizePublicPortalBaseUrl(baseUrl)
      : baseUrl.trim().replace(/\/+$/, '');
  if (mode === 'github' && folder && scriptFilename) {
    return `${cleanBase}/blob/main/${folder}/${scriptFilename}`;
  }
  if (cleanBase === BOOK_METADATA.canonicalPortalUrl) {
    return `${cleanBase}/kit/ch${padChapterNumber(chapterNumber)}`;
  }
  if (signedToken) {
    return `${cleanBase}/?k=${encodeURIComponent(signedToken)}`;
  }
  return `${cleanBase}/kit/ch${padChapterNumber(chapterNumber)}`;
}

export async function generateQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    width: 360,
    margin: 4,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  });
}

function decodeBase64ToUint8Array(base64: string): Uint8Array {
  if (typeof globalThis.atob === 'function') {
    const binary = globalThis.atob(base64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  }
  return Uint8Array.from(Buffer.from(base64, 'base64'));
}

export async function generateChapterQrPngBytes(url: string): Promise<Uint8Array> {
  const dataUrl = await generateQrDataUrl(url);
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  return decodeBase64ToUint8Array(base64);
}

export async function generateAllChapterQrZip(
  chapters: ChapterData[],
  baseUrl: string,
  mode: QrTargetMode,
  chapterTokens?: Record<number, string>
): Promise<Blob> {
  const zip = new JSZip();
  const lines: string[] = [
    'AIT COMPANION STARTER KIT — CHAPTER-LOCKED SIGNED QR CODE INDEX',
    '=================================================================',
    `Target Mode: ${mode === 'github' ? 'GitHub Repository Raw Script Links' : 'Signed Chapter-Locked Companion Portal'}`,
    `Base URL: ${baseUrl.trim().replace(/\/+$/, '')}`,
    '',
    'SECURITY DESIGN FOR CHAPTER-ISOLATED DISTRIBUTION:',
    '- Each chapter QR code maps strictly to its own chapter endpoint (/kit/ch00 .. /kit/ch10 or ?k=cN.<sig>).',
    '- Scanning Chapter 0 unlocks ONLY Chapter 0 Starter Kit files—readers cannot download',
    '  the book or jump to other chapters from a single scan.',
    '',
    'CHAPTER MAPPING:',
  ];

  for (const ch of chapters) {
    const padded = padChapterNumber(ch.chapterNumber);
    const baseName = ch.scriptFilename.replace(/\.gs$/i, '');
    const pngName = `QR_Ch${padded}_${baseName}.png`;
    const targetUrl = buildPortalChapterUrl(
      baseUrl,
      ch.chapterNumber,
      mode,
      ch.starterKitFolder,
      ch.scriptFilename,
      chapterTokens?.[ch.chapterNumber]
    );
    const pngBytes = await generateChapterQrPngBytes(targetUrl);
    zip.file(pngName, pngBytes);
    lines.push(`- ${pngName} -> Chapter ${ch.chapterNumber} (${ch.scriptFilename}) -> ${targetUrl}`);
  }

  zip.file('QR_PLACEMENT_GUIDE.txt', lines.join('\n'));
  return zip.generateAsync({ type: 'blob' });
}
