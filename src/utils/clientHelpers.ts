import QRCode from 'qrcode';
import type { CalibrationConfig } from '../types/book.ts';

export const DEFAULT_PUBLIC_PORTAL_URL = 'https://ait.com.ng';

export type ClientQrTargetMode = 'portal' | 'github';

export interface ClientQrConfig {
  mode: ClientQrTargetMode;
  baseUrl: string;
  chapterTokens?: Record<number, string>;
}

export const CLIENT_DEFAULT_CALIBRATION: CalibrationConfig = {
  organisationName: 'Your Institution',
  adminEmail: 'registry-admin@institution.org',
  currencyCode: 'USD',
  currencySymbol: '$',
  localeString: 'en-US',
  yearPrefix: '2027',
};

export function sanitizeClientPortalBaseUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, '');
  if (!trimmed) return DEFAULT_PUBLIC_PORTAL_URL;
  const lower = trimmed.toLowerCase();
  if (
    lower.includes('localhost') ||
    lower.includes('127.0.0.1') ||
    lower.includes('0.0.0.0') ||
    lower.includes('ait-handbook.org') ||
    lower.includes('.run.app') ||
    lower.includes('your-custom-domain.org')
  ) {
    return DEFAULT_PUBLIC_PORTAL_URL;
  }
  return trimmed;
}

export function resolveClientPublicPortalUrl(): string {
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return sanitizeClientPortalBaseUrl(window.location.origin);
  }
  return DEFAULT_PUBLIC_PORTAL_URL;
}

export function padChapterNum(chapterNumber: number): string {
  return String(chapterNumber).padStart(2, '0');
}

export function buildSignedChapterQrUrl(
  baseUrl: string,
  chapterNumber: number,
  mode: ClientQrTargetMode,
  folder?: string,
  scriptFilename?: string,
  signedToken?: string
): string {
  const cleanBase =
    mode === 'portal'
      ? sanitizeClientPortalBaseUrl(baseUrl)
      : baseUrl.trim().replace(/\/+$/, '');
  if (mode === 'github' && folder && scriptFilename) {
    return `${cleanBase}/blob/main/${folder}/${scriptFilename}`;
  }
  if (cleanBase === DEFAULT_PUBLIC_PORTAL_URL) {
    return `${cleanBase}/kit/ch${padChapterNum(chapterNumber)}`;
  }
  if (signedToken) {
    return `${cleanBase}/?k=${encodeURIComponent(signedToken)}`;
  }
  return `${cleanBase}/kit/ch${padChapterNum(chapterNumber)}`;
}

export function calibrateSingleScriptText(
  rawScriptContent: string,
  config: CalibrationConfig
): string {
  const domain = config.adminEmail.includes('@')
    ? config.adminEmail.split('@')[1].trim() || 'institution.org'
    : 'institution.org';

  let updated = rawScriptContent;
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
  updated = updated.replace(
    /\/\/ Organisation:\s*[^\n]*/g,
    `// Organisation: ${config.organisationName}`
  );
  updated = updated.replace(
    /\/\/ Administrator Email:\s*[^\n]*/g,
    `// Administrator Email: ${config.adminEmail}`
  );
  updated = updated.replace(
    /\/\/ Currency \/ Locale:\s*[^\n]*/g,
    `// Currency / Locale: ${config.currencyCode} (${config.currencySymbol}) · ${config.localeString}`
  );
  return updated;
}

export async function renderQrDataUrl(url: string): Promise<string> {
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

export async function renderQrPngBytes(url: string): Promise<Uint8Array> {
  const dataUrl = await renderQrDataUrl(url);
  const commaIdx = dataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  const binary = window.atob(base64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function downloadBlobOrBytes(
  data: Uint8Array | Blob | string,
  filename: string,
  mimeType: string
): void {
  const blob =
    data instanceof Blob
      ? data
      : typeof data === 'string'
      ? new Blob([data], { type: mimeType })
      : new Blob([new Uint8Array(data)], { type: mimeType });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
