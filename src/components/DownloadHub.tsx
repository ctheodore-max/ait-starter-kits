import React, { useState } from 'react';
import {
  BookCopy,
  CheckCircle2,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Loader2,
} from 'lucide-react';
import type { ClientQrConfig } from '../utils/clientHelpers.ts';
import { downloadBlobOrBytes } from '../utils/clientHelpers.ts';

interface DownloadHubProps {
  authToken: string;
  onDownloadStarterKit: () => void;
  isZippingKit: boolean;
  qrConfig: ClientQrConfig;
}

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const MASTER_DOCX_FILENAME = 'AIT_Complete_Handbook_2027_Edition.docx';
const MASTER_PORTAL_URL = 'https://ait.com.ng';

export const DownloadHub: React.FC<DownloadHubProps> = ({
  authToken,
  onDownloadStarterKit,
  isZippingKit,
  qrConfig,
}) => {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleDownloadUnifiedDocx = async () => {
    setErrorMessage('');
    setBusyId('docx-complete');
    try {
      setStatusMessage(`Preparing Microsoft Word download: ${MASTER_DOCX_FILENAME}...`);
      const resp = await fetch('/api/author/docx', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          scope: 'complete',
          mode: qrConfig.mode,
          baseUrl: qrConfig.baseUrl,
        }),
      });
      if (!resp.ok) {
        const errBody = (await resp.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || `Unable to download ${MASTER_DOCX_FILENAME}.`);
      }
      const blob = await resp.blob();
      downloadBlobOrBytes(blob, MASTER_DOCX_FILENAME, DOCX_MIME);
      setStatusMessage(
        `Downloaded ${MASTER_DOCX_FILENAME} with Zero-Cost Digital Office (Volume 1) branding, End Matter Unified Master Glossary, 41 300-DPI figures, and 12 clickable QR codes.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to export Word (.docx) document.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDownloadMarkdown = async () => {
    setErrorMessage('');
    setBusyId('md-complete');
    try {
      const resp = await fetch('/api/author/markdown', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ scope: 'complete' }),
      });
      if (!resp.ok) {
        throw new Error('Unable to export structured Markdown.');
      }
      const mdText = await resp.text();
      const filename = 'AIT_Complete_Handbook_Ch0_to_Ch10.md';
      downloadBlobOrBytes(mdText, filename, 'text/markdown;charset=utf-8');
      setStatusMessage(`Downloaded structured plain-text backup: ${filename}`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to export Markdown.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-300 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
          Zero-Cost Digital Office (Volume 1) · Unified Master Word (.docx) Edition
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
          Download Master Word (.docx) Handbook &amp; Companion Starter Kit
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700">
          Consolidated publication-grade Word manuscript in formal British English (APA 7th Edition) integrating Front Matter, Part I (Chapters 0–5), Part II (Chapters 6–10), Back Matter (Master Quick-Reference Index Tables BM.1–BM.7), End Matter (Unified Master Glossary Table EM.1), 41 300-DPI figures, and 12 clickable high-contrast QR codes (<span className="font-mono-code">{MASTER_PORTAL_URL}/kit/ch00–ch10</span>).
        </p>
      </div>

      {statusMessage && !errorMessage && (
        <div
          role="status"
          className="mt-6 flex items-center gap-3 border border-stone-300 bg-[#F3EFE8] px-4 py-3 text-sm text-[#0F2942]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div
          role="alert"
          className="mt-6 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {errorMessage}
        </div>
      )}

      {/* Single Unified Master Word (.docx) Deliverable */}
      <section className="mt-6" aria-label="Unified Master Microsoft Word Handbook">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Single Unified Press-Ready Microsoft Word Deliverable (.docx Only · PDF Exports Retired)
        </p>

        <div className="border-2 border-[#0F2942] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                <BookCopy className="h-4 w-4" aria-hidden="true" />
                <span>Zero-Cost Digital Office (Volume 1) · 2027 Edition (Complete Chapters 0–10)</span>
              </div>
              <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#0F2942]">
                Administrative Information Technology (AIT) — Unified Master Handbook (.docx)
              </h2>
              <p className="mt-1 text-sm font-medium text-stone-600">
                Single Cohesive Master Volume · Front Matter, Part I (Ch. 0–5), Part II (Ch. 6–10), Back Matter &amp; End Matter Glossary
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                Contains unified Front Matter, Handbook Directory &amp; auto-updating Word TOC, Companion Access Card FM.1 (+ Beginner CSV Paste Guide), identical 16-section chapters with 18-part Build Labs (A–R), Ch. 4 <span className="font-mono-code">AGATS_Console.gs + Sidebar.html</span>, 12 clickable pure-black 300-DPI QR codes, Back Matter Master Quick-Reference Index (Tables BM.1–BM.7), and End Matter Unified Master Glossary (117 A–Z entries consolidated strictly at the end of the book).
              </p>
              <p className="font-mono-code mt-2.5 text-xs font-medium text-stone-500">
                File: {MASTER_DOCX_FILENAME}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:min-w-[290px]">
              <button
                type="button"
                onClick={handleDownloadUnifiedDocx}
                disabled={busyId !== null}
                className="inline-flex items-center justify-center gap-2 bg-[#0F2942] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#193d5f] disabled:opacity-60"
              >
                {busyId === 'docx-complete' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {busyId === 'docx-complete'
                    ? 'Preparing Word File...'
                    : 'Download Master Handbook (.docx)'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                disabled={busyId !== null}
                className="inline-flex items-center justify-center gap-2 border border-stone-300 bg-[#FBF9F5] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:border-[#0F2942] hover:text-[#0F2942] disabled:opacity-60"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Plain Text Backup (.md)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Companion Repository Bundle */}
      <section className="mt-8">
        <div className="flex flex-col justify-between gap-6 border border-stone-300 bg-[#F3EFE8] p-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2942]">
              Author Companion Archive · Canonical Code &amp; Templates
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
              /AIT_Companion_Starter_Kit/ (.zip Archive)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              Author backup archive containing all 11 syntax-verified Google Apps Script engines (<span className="font-mono-code">.gs</span>), Ch. 4 <span className="font-mono-code">Sidebar.html</span>, Google Docs AutoCrat templates, Row 1 Sheet CSV schemas, and 4-Gate Privacy Shield Gemini prompt packs. Handbook readers unlock each chapter individually via QR scan (<span className="font-mono-code">/kit/ch00–ch10</span>) with zero password.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onDownloadStarterKit}
              disabled={isZippingKit}
              className="inline-flex items-center justify-center gap-2 bg-[#9A3412] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c290d] disabled:opacity-60"
            >
              <FileCode2 className="h-4 w-4" aria-hidden="true" />
              <span>{isZippingKit ? 'Generating ZIP...' : 'Download Starter Kit (.zip)'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
