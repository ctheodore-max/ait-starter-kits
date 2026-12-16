import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderGit2,
  Globe,
  KeyRound,
  Loader2,
  Lock,
  QrCode,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { AuthorWorkspacePayload, ChapterData } from '../types/book.ts';
import type { ClientQrConfig, ClientQrTargetMode } from '../utils/clientHelpers.ts';
import {
  buildSignedChapterQrUrl,
  downloadBlobOrBytes,
  padChapterNum,
  renderQrDataUrl,
  renderQrPngBytes,
  resolveClientPublicPortalUrl,
} from '../utils/clientHelpers.ts';

interface AccessCardFM1Props {
  chapters: ChapterData[];
  bookMetadata: AuthorWorkspacePayload['bookMetadata'];
  tableFm5: AuthorWorkspacePayload['tables']['fm5'];
  hasSigningSecret: boolean;
  authToken: string;
  qrConfig: ClientQrConfig;
  onChangeQrConfig: (next: ClientQrConfig) => void;
  onOpenChapterInReader: (chapterNum: number) => void;
  onOpenChapterInKit: (chapterNum: number) => void;
  onDownloadStarterKit: () => void;
  onDownloadBookWithQrDocx: () => Promise<void>;
}

export const AccessCardFM1: React.FC<AccessCardFM1Props> = ({
  chapters,
  bookMetadata,
  tableFm5,
  hasSigningSecret,
  authToken,
  qrConfig,
  onChangeQrConfig,
  onOpenChapterInReader,
  onOpenChapterInKit,
  onDownloadStarterKit,
  onDownloadBookWithQrDocx,
}) => {
  const defaultPublicUrl = resolveClientPublicPortalUrl();
  const activeBaseUrl = qrConfig.baseUrl.trim() || defaultPublicUrl;
  const currentOrigin =
    typeof window !== 'undefined' && window.location ? window.location.origin : '';
  const isUnpublishedPreview =
    Boolean(currentOrigin) &&
    qrConfig.mode === 'portal' &&
    (currentOrigin.includes('ais-dev-') || currentOrigin.includes('localhost'));

  const [masterQrDataUrl, setMasterQrDataUrl] = useState<string>('');
  const [chapterQrs, setChapterQrs] = useState<Record<number, string>>({});
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [copiedRowIndex, setCopiedRowIndex] = useState<number | null>(null);
  const [isZippingQr, setIsZippingQr] = useState(false);
  const [isBuildingBookDocx, setIsBuildingBookDocx] = useState(false);
  const [showAdvancedHost, setShowAdvancedHost] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const chapterTokens = qrConfig.chapterTokens || {};

  const handleSwitchMode = (mode: ClientQrTargetMode) => {
    if (mode === 'portal') {
      onChangeQrConfig({
        ...qrConfig,
        mode: 'portal',
        baseUrl: defaultPublicUrl,
      });
    } else {
      onChangeQrConfig({
        ...qrConfig,
        mode: 'github',
        baseUrl: qrConfig.baseUrl.includes('github.com')
          ? qrConfig.baseUrl
          : 'https://github.com/your-organisation/AIT_Companion_Starter_Kit',
      });
    }
  };

  useEffect(() => {
    let active = true;
    const masterQrUrl =
      qrConfig.mode === 'portal' ? `${activeBaseUrl}/starter-kit` : activeBaseUrl;
    QRCode.toDataURL(masterQrUrl, {
      width: 300,
      margin: 4,
      errorCorrectionLevel: 'H',
      color: { dark: '#000000', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setMasterQrDataUrl(url);
      })
      .catch(() => {});

    Promise.all(
      chapters.map(async (ch) => {
        const chapterUrl = buildSignedChapterQrUrl(
          activeBaseUrl,
          ch.chapterNumber,
          qrConfig.mode,
          ch.starterKitFolder,
          ch.scriptFilename,
          chapterTokens[ch.chapterNumber]
        );
        const pngDataUrl = await renderQrDataUrl(chapterUrl);
        return [ch.chapterNumber, pngDataUrl] as const;
      })
    )
      .then((entries) => {
        if (!active) return;
        const nextMap: Record<number, string> = {};
        for (const [num, dataUrl] of entries) {
          nextMap[num] = dataUrl;
        }
        setChapterQrs(nextMap);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [activeBaseUrl, qrConfig.mode, chapters, chapterTokens]);

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(`${activeBaseUrl} | ${bookMetadata.qrPayload}`);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadAllQrZip = async () => {
    setIsZippingQr(true);
    setErrorMsg(null);
    try {
      const resp = await fetch('/api/author/qr-zip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          mode: qrConfig.mode,
          baseUrl: activeBaseUrl,
        }),
      });
      if (!resp.ok) {
        throw new Error('Unable to package QR ZIP archive.');
      }
      const zipBlob = await resp.blob();
      downloadBlobOrBytes(zipBlob, 'AIT_All_11_Chapter_QR_Codes.zip', 'application/zip');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to generate QR ZIP archive.');
    } finally {
      setIsZippingQr(false);
    }
  };

  const handleDownloadSingleQr = async (chapterNumber: number) => {
    const ch = chapters.find((c) => c.chapterNumber === chapterNumber);
    if (!ch) return;
    const url = buildSignedChapterQrUrl(
      activeBaseUrl,
      ch.chapterNumber,
      qrConfig.mode,
      ch.starterKitFolder,
      ch.scriptFilename,
      chapterTokens[ch.chapterNumber]
    );
    const pngBytes = await renderQrPngBytes(url);
    const cleanScript = ch.scriptFilename.replace(/\.gs$/i, '');
    downloadBlobOrBytes(
      pngBytes,
      `QR_Ch${padChapterNum(chapterNumber)}_${cleanScript}.png`,
      'image/png'
    );
  };

  const handleExportWordWithQr = async () => {
    setIsBuildingBookDocx(true);
    setErrorMsg(null);
    try {
      await onDownloadBookWithQrDocx();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to build Word monograph.');
    } finally {
      setIsBuildingBookDocx(false);
    }
  };

  const handleCopyRowUrl = async (idx: number, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedRowIndex(idx);
      setTimeout(() => setCopiedRowIndex(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-stone-300 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
          Signed Chapter-Locked QR Architecture · Print &amp; Digital Publication Safe
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
          Companion Access Card FM.1 &amp; 11 Signed Chapter QR Codes
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700">
          Every chapter receives its own chapter-locked QR destination (<span className="font-mono-code">{activeBaseUrl}/kit/ch00</span> through <span className="font-mono-code">ch10</span>). When a handbook reader scans Chapter 0&apos;s QR code, they unlock <strong>only Chapter 0&apos;s Starter Kit</strong> with zero password—no book PDFs, no Word exports, and no cross-chapter browsing.
        </p>
      </div>

      {/* Optional Signing Secret Advisory Banner */}
      {!hasSigningSecret && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-stone-300 border-t-2 border-t-[#14532D] bg-[#F0FDF4] p-4 text-xs text-stone-800"
        >
          <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" aria-hidden="true" />
          <div>
            <p className="font-semibold uppercase tracking-wider text-[#14532D]">
              Automatic Zero-Password Chapter QR Verification Active
            </p>
            <p className="mt-1 leading-relaxed text-stone-700">
              All 11 chapter QR codes work immediately with zero reader passwords across both your preview and public portal. Optional: before migrating to a separate custom server host, you may also pin{' '}
              <span className="font-mono-code font-semibold text-[#0F2942]">QR_SIGNING_SECRET</span> and{' '}
              <span className="font-mono-code font-semibold text-[#0F2942]">AUTHOR_ADMIN_PASSCODE</span> in AI Studio <strong>Secrets</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Automatic Setup Status Banner */}
      <div
        className={`mt-4 flex flex-wrap items-start justify-between gap-4 border border-stone-300 border-t-2 p-4 ${
          isUnpublishedPreview
            ? 'border-t-[#9A3412] bg-[#FFF7ED]'
            : 'border-t-[#14532D] bg-[#F0FDF4]'
        }`}
      >
        <div className="flex items-start gap-3">
          {isUnpublishedPreview ? (
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" aria-hidden="true" />
          )}
          <div className="max-w-3xl text-xs leading-relaxed text-stone-800">
            <p
              className={`font-semibold uppercase tracking-wider ${
                isUnpublishedPreview ? 'text-[#9A3412]' : 'text-[#14532D]'
              }`}
            >
              {isUnpublishedPreview
                ? 'Verify Public Share Link Before Scanning Printed Codes'
                : 'Signed Chapter-Locked QR Portal Active'}
            </p>
            <p className="mt-1">
              Target public domain encoded in QR badges:{' '}
              <a
                href={activeBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code font-semibold text-[#0F2942] underline hover:text-[#9A3412]"
              >
                {activeBaseUrl}
              </a>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowAdvancedHost((v) => !v)}
          className="inline-flex shrink-0 items-center gap-1.5 border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
        >
          <span>{showAdvancedHost ? 'Hide Host Settings' : 'Change Public URL / GitHub'}</span>
          {showAdvancedHost ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {errorMsg && (
        <div role="alert" className="mt-4 border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-900">
          {errorMsg}
        </div>
      )}

      {/* Optional Advanced Host Drawer */}
      {showAdvancedHost && (
        <div className="mt-4 border border-stone-300 bg-[#FBF9F5] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F2942]">
            Optional · Change Where Your QR Codes Point
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSwitchMode('portal')}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold ${
                qrConfig.mode === 'portal'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-[#0F2942]'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Use Live Companion Portal (Recommended · Chapter-Locked)</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('github')}
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold ${
                qrConfig.mode === 'github'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-[#0F2942]'
              }`}
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Use My GitHub Repository</span>
            </button>
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="qr-base-url-input" className="text-xs font-medium text-stone-600">
                {qrConfig.mode === 'portal'
                  ? 'Public Web App URL:'
                  : 'Your Public GitHub URL:'}
              </label>
              {qrConfig.mode === 'portal' && qrConfig.baseUrl !== defaultPublicUrl && (
                <button
                  type="button"
                  onClick={() =>
                    onChangeQrConfig({ ...qrConfig, mode: 'portal', baseUrl: defaultPublicUrl })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A3412] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset to Public Portal</span>
                </button>
              )}
            </div>
            <input
              id="qr-base-url-input"
              type="url"
              value={qrConfig.baseUrl}
              onChange={(e) => onChangeQrConfig({ ...qrConfig, baseUrl: e.target.value })}
              className="font-mono-code mt-1 w-full border border-stone-300 bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Master Access Card FM.1 & 1-Click Book Export */}
      <section className="mt-6 border-2 border-[#0F2942] bg-white p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-center border border-stone-200 bg-[#FBF9F5] p-5 text-center lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              Front Matter · Portal Reference QR
            </p>
            <div className="mt-3 border border-stone-300 bg-white p-3">
              {masterQrDataUrl ? (
                <img
                  src={masterQrDataUrl}
                  alt="Master QR Code for AIT Companion Starter Kit Portal"
                  className="h-40 w-40"
                />
              ) : (
                <div className="flex h-40 w-40 items-center justify-center text-xs text-stone-500">
                  Generating QR...
                </div>
              )}
            </div>
            <p className="font-mono-code mt-3 text-xs font-semibold text-[#0F2942]">
              {bookMetadata.qrPayload}
            </p>
            <button
              type="button"
              onClick={handleCopyPayload}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
            >
              {copiedPayload ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedPayload ? 'Copied Master Link' : 'Copy Portal Base Link'}</span>
            </button>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                Press-Ready Print &amp; Digital Publishing Export
              </p>
              <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
                Download Your Book With Signed Chapter QR Codes Already Embedded
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Export the complete Microsoft Word manuscript with all <strong>11 cryptographically signed Chapter 0–10 QR codes</strong> placed directly beside each chapter&apos;s No-Code Flowchart. Scanning any printed QR unlocks only that chapter&apos;s Starter Kit—never the full book.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExportWordWithQr}
                disabled={isBuildingBookDocx}
                className="inline-flex items-center gap-2 bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white hover:bg-[#193d5f] disabled:opacity-60"
              >
                {isBuildingBookDocx ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {isBuildingBookDocx
                    ? 'Preparing Unified Master Word Edition...'
                    : 'Download Unified Master Book (.docx)'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleDownloadAllQrZip}
                disabled={isZippingQr}
                className="inline-flex items-center gap-2 bg-[#9A3412] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#7c290d] disabled:opacity-60"
              >
                {isZippingQr ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isZippingQr ? 'Zipping 11 QRs...' : 'All 11 QR PNGs (.zip)'}</span>
              </button>

              <button
                type="button"
                onClick={onDownloadStarterKit}
                className="inline-flex items-center gap-2 border border-[#0F2942] bg-white px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:bg-[#F3EFE8]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Starter Kit (.zip)</span>
              </button>
            </div>

            <div className="border border-stone-300 bg-[#FFF7ED] p-3.5 text-xs text-stone-800">
              <div className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <p>
                  <strong className="text-[#0F2942]">Copyright &amp; Anti-Tampering Protection:</strong>{' '}
                  Each chapter QR contains an HMAC-SHA256 chapter pass (<span className="font-mono-code">?k=cN.&lt;sig&gt;</span>). Modifying the chapter number in a URL invalidates the signature immediately, preventing buyers or outsiders from guessing other chapters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Visual Gallery of All 11 Signed Chapter QR Codes */}
      <section className="mt-12" aria-label="Signed per-chapter QR codes">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
            11 Isolated Signed Destinations · Chapters 0 Through 10
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
            Every Chapter Has Its Own Signed Single-Chapter QR Code
          </h2>
          <p className="mt-1 text-xs text-stone-600">
            Scanning any card below unlocks <strong>only that chapter&apos;s Starter Kit</strong> in a locked reader shell with zero links to other chapters or book downloads.
          </p>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {chapters.map((ch) => {
            const token = chapterTokens[ch.chapterNumber];
            const chapterUrl = buildSignedChapterQrUrl(
              activeBaseUrl,
              ch.chapterNumber,
              qrConfig.mode,
              ch.starterKitFolder,
              ch.scriptFilename,
              token
            );
            const imgSrc = chapterQrs[ch.chapterNumber];
            return (
              <div
                key={ch.id}
                className="flex flex-col justify-between border border-stone-300 border-t-2 border-t-[#0F2942] bg-white p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#9A3412]">
                    <span>Chapter {ch.chapterNumber} Only</span>
                    <span className="font-mono-code text-[#14532D]">
                      {token ? token.slice(0, 9) : `Ch.${ch.chapterNumber}`}...
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-[#0F2942]">{ch.title}</h3>

                  <div className="mt-3 flex justify-center border border-stone-200 bg-[#FBF9F5] p-3">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={`Signed QR code for Chapter ${ch.chapterNumber}: ${ch.title}`}
                        className="h-32 w-32"
                      />
                    ) : (
                      <div className="flex h-32 w-32 items-center justify-center text-xs text-stone-400">
                        Generating...
                      </div>
                    )}
                  </div>

                  <p className="font-mono-code mt-2.5 truncate text-xs font-semibold text-[#0F2942]">
                    {ch.scriptFilename}
                  </p>
                  <p className="font-mono-code mt-0.5 truncate text-[10px] text-stone-500">
                    {chapterUrl}
                  </p>
                </div>

                <div className="mt-3 flex gap-2 border-t border-stone-200 pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenChapterInKit(ch.chapterNumber)}
                    className="inline-flex flex-1 items-center justify-center gap-1 bg-[#0F2942] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#193d5f]"
                  >
                    <span>Preview Ch. {ch.chapterNumber}</span>
                  </button>
                  <a
                    href={
                      qrConfig.mode === 'portal'
                        ? `/kit/ch${padChapterNum(ch.chapterNumber)}`
                        : chapterUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 border border-[#9A3412] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#9A3412] hover:bg-[#FFF7ED]"
                    title={`Open Chapter ${ch.chapterNumber} as a book reader (zero password)`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Scan</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDownloadSingleQr(ch.chapterNumber)}
                    className="inline-flex items-center justify-center gap-1 border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
                    title={`Download Chapter ${ch.chapterNumber} QR PNG`}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PNG</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Table FM.5 — Master Companion Repository Index */}
      <section className="mt-12">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            Table FM.5 · Quick Copy Signed Link Directory (Chapters 0–10)
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
            Master Companion Repository Index (Ch. 0–10)
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE8] text-xs uppercase tracking-wider text-stone-600">
                <th className="px-4 py-3 font-semibold">Directory Folder</th>
                <th className="px-4 py-3 font-semibold">Ch.</th>
                <th className="px-4 py-3 font-semibold">Apps Script Engine</th>
                <th className="px-4 py-3 font-semibold">Signed Chapter QR URL</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {tableFm5.map((row, idx) => {
                const targetUrl = buildSignedChapterQrUrl(
                  activeBaseUrl,
                  idx,
                  qrConfig.mode,
                  row.folder,
                  row.script,
                  chapterTokens[idx]
                );
                return (
                  <tr key={row.folder} className="hover:bg-[#FBF9F5]">
                    <td className="font-mono-code px-4 py-3 text-xs font-semibold text-[#0F2942]">
                      {row.folder}
                    </td>
                    <td className="tabular-nums px-4 py-3 font-medium text-[#1C1917]">{row.chapter}</td>
                    <td className="font-mono-code px-4 py-3 text-xs text-stone-700">{row.script}</td>
                    <td className="font-mono-code max-w-xs truncate px-4 py-3 text-[11px] text-stone-600">
                      {targetUrl}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleCopyRowUrl(idx, targetUrl)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] hover:underline"
                        >
                          {copiedRowIndex === idx ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedRowIndex === idx ? 'Copied' : 'Copy Link'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapterInKit(idx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] hover:text-[#9A3412]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Preview Ch. {idx}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapterInReader(idx)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-[#0F2942]"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Book</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
