import React, { useEffect, useMemo, useState } from 'react';
import JSZip from 'jszip';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileCode2,
  FolderGit2,
  Lock,
  Settings2,
  ShieldCheck,
  Sparkles,
  Square,
} from 'lucide-react';
import type { CalibrationConfig, ReaderUnlockedPayload, StarterKitFile } from '../types/book.ts';
import {
  calibrateSingleScriptText,
  CLIENT_DEFAULT_CALIBRATION,
  downloadBlobOrBytes,
} from '../utils/clientHelpers.ts';

interface ReaderChapterPortalProps {
  data: ReaderUnlockedPayload;
  onOpenAuthorLogin: () => void;
}

function getBeginnerFileMeta(file: StarterKitFile): {
  badge: string;
  plainTitle: string;
  helperText: string;
} {
  if (file.filename.toLowerCase().endsWith('.html')) {
    return {
      badge: 'STEP 3B · UI HTML',
      plainTitle: 'Sidebar HTML Interface (Required for Ch. 4 AGATS Console)',
      helperText:
        'Inside Apps Script click + -> HTML, name it exactly Sidebar, and paste this code.',
    };
  }
  if (file.category === 'script') {
    return {
      badge: 'STEP 3 · CODE',
      plainTitle: 'Ready-Made Automation Script (Just Tap Copy)',
      helperText: 'You do not need to write or understand code—just click Copy and paste into Apps Script.',
    };
  }
  if (file.category === 'schema') {
    return {
      badge: 'STEP 1 · SHEET',
      plainTitle: 'Ready-Made Spreadsheet Columns (CSV)',
      helperText: 'Import into Row 1 of Google Sheets so your column headers match automatically.',
    };
  }
  if (file.category === 'template') {
    return {
      badge: 'STEP 2 · DOCS',
      plainTitle: 'Official Letter / Document Template for Google Docs',
      helperText: 'Copy this clean text into a blank Google Doc for AutoCrat PDF generation.',
    };
  }
  if (file.category === 'prompt') {
    return {
      badge: 'AI PROMPTS',
      plainTitle: 'Safe Privacy-Shielded AI Helper Prompts',
      helperText: 'Use with zero real names or sensitive personal records.',
    };
  }
  return {
    badge: 'GUIDE',
    plainTitle: 'Plain-English Visual Setup Checklist',
    helperText: 'Follow step-by-step instructions tailored for first-time office staff and students.',
  };
}

export const ReaderChapterPortal: React.FC<ReaderChapterPortalProps> = ({
  data,
  onOpenAuthorLogin,
}) => {
  const [calibration, setCalibration] = useState<CalibrationConfig>(CLIENT_DEFAULT_CALIBRATION);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [showBeginnerGuide, setShowBeginnerGuide] = useState(true);
  const [showCalibration, setShowCalibration] = useState(false);
  const [isZippingChapter, setIsZippingChapter] = useState(false);
  const [copiedCsvHeaders, setCopiedCsvHeaders] = useState(false);

  const checklistStorageKey = `ait_reader_checklist_ch${data.chapterNumber}`;
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(checklistStorageKey);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(checklistStorageKey, JSON.stringify(completedSteps));
    } catch {
      // Storage unavailable
    }
  }, [checklistStorageKey, completedSteps]);

  const toggleStepDone = (stepId: string) => {
    setCompletedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const calibratedFiles = useMemo(() => {
    return data.files.map((f) =>
      f.category === 'script' && f.filename.toLowerCase().endsWith('.gs')
        ? { ...f, content: calibrateSingleScriptText(f.content, calibration) }
        : f
    );
  }, [data.files, calibration]);

  const [selectedPath, setSelectedPath] = useState<string>(
    calibratedFiles[0]?.relativePath || ''
  );

  const activeFile: StarterKitFile =
    calibratedFiles.find((f) => f.relativePath === selectedPath) || calibratedFiles[0];
  const primaryScriptFile =
    calibratedFiles.find((f) => f.category === 'script') || calibratedFiles[0];

  const activeCsvRow1 = useMemo(() => {
    if (!activeFile || activeFile.category !== 'schema') return '';
    return activeFile.content.split(/\r?\n/)[0] || '';
  }, [activeFile]);

  const activePresetId =
    data.currencyPresets.find((p) => p.currencyCode === calibration.currencyCode)?.id || 'usd';

  const handlePresetChange = (presetId: string) => {
    const found = data.currencyPresets.find((p) => p.id === presetId);
    if (!found) return;
    setCalibration((prev) => ({
      ...prev,
      currencyCode: found.currencyCode,
      currencySymbol: found.currencySymbol,
      localeString: found.localeString,
    }));
  };

  const handleCopyFile = async (file: StarterKitFile) => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopiedPath(file.relativePath);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Clipboard blocked in restricted browsers
    }
  };

  const handleCopyCsvHeaders = async () => {
    if (!activeCsvRow1) return;
    try {
      await navigator.clipboard.writeText(activeCsvRow1);
      setCopiedCsvHeaders(true);
      setTimeout(() => setCopiedCsvHeaders(false), 1800);
    } catch {
      // Clipboard blocked in restricted browsers
    }
  };

  const handleDownloadChapterZip = async () => {
    setIsZippingChapter(true);
    try {
      const zip = new JSZip();
      for (const file of calibratedFiles) {
        zip.file(file.relativePath, file.content);
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      downloadBlobOrBytes(blob, `${data.starterKitFolder}_Starter_Kit.zip`, 'application/zip');
    } finally {
      setIsZippingChapter(false);
    }
  };

  const enh = data.enhancement;

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      {/* Locked Single-Chapter Header — Zero Passwords & Zero Full-Book Links */}
      <header className="border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              Official Book Companion · No Password Needed
            </p>
            <p className="font-editorial truncate text-base font-semibold text-[#0F2942] sm:text-lg">
              Administrative Information Technology (AIT)
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-stone-300 bg-[#F3EFE8] px-3 py-1.5 text-xs font-semibold text-[#0F2942]">
            <Lock className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>Chapter {data.chapterNumber} Only</span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Exclusive Chapter Masthead + 1-Click Copy/Download Script */}
        <section className="border-2 border-[#0F2942] bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532D]">
                Chapter {data.chapterNumber} Starter Kit Unlocked · Zero Coding Required
              </p>
              <h1 className="font-editorial mt-1 break-words text-2xl font-semibold text-[#0F2942] sm:text-3xl">
                Chapter {data.chapterNumber}: {data.title}
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                Everything you need for Chapter {data.chapterNumber} is unlocked below—including{' '}
                <span className="font-mono-code font-semibold text-[#0F2942]">
                  {data.scriptFilename}
                </span>
                , your Google Docs template, spreadsheet columns, and step-by-step beginner guide.
              </p>
            </div>

            {primaryScriptFile && (
              <div className="flex shrink-0 flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyFile(primaryScriptFile)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#193d5f]"
                >
                  {copiedPath === primaryScriptFile.relativePath ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedPath === primaryScriptFile.relativePath
                      ? `Copied ${data.scriptFilename}!`
                      : `Copy ${data.scriptFilename}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlobOrBytes(
                      primaryScriptFile.content,
                      primaryScriptFile.filename,
                      'text/plain;charset=utf-8'
                    )
                  }
                  className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#0F2942] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] hover:bg-[#F3EFE8]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download .gs</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadChapterZip}
                  disabled={isZippingChapter}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#9A3412] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#7c290d] disabled:opacity-60"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isZippingChapter ? 'Zipping...' : `Ch. ${data.chapterNumber} Kit (.zip)`}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* 3-Step Zero-Coding Quick Launch Strip for Complete Beginners */}
          <div className="mt-5 border border-stone-200 border-t-2 border-t-[#14532D] bg-[#F0FDF4]/60 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532D]">
              New to Technology? Use These Files in 3 Easy Steps
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="min-w-0 border border-stone-200 bg-white p-3 text-xs">
                <p className="font-semibold text-[#0F2942]">1. Set Up Your Sheet Columns</p>
                <p className="mt-1 leading-relaxed text-stone-600">
                  Open the <span className="font-semibold">CSV schema file</span> below and tap{' '}
                  <span className="font-semibold">Copy Row 1 Headers</span> (paste into Cell A1 →{' '}
                  <span className="font-semibold">Data → Split text to columns</span> and choose{' '}
                  <em>Detect automatically</em>, <em>Comma</em>, <em>Semicolon</em>, or{' '}
                  <em>Custom</em>) inside{' '}
                  <span className="font-mono-code break-words text-[#0F2942]">
                    {data.workbookName}
                  </span>
                  .
                </p>
              </div>
              <div className="min-w-0 border border-stone-200 bg-white p-3 text-xs">
                <p className="font-semibold text-[#0F2942]">2. Paste Your Docs Template</p>
                <p className="mt-1 leading-relaxed text-stone-600">
                  Select the <span className="font-semibold">AutoCrat Docs Template</span> file
                  below, copy its plain text, and paste into a Google Doc named{' '}
                  <span className="font-mono-code break-words text-[#0F2942]">
                    {data.docTemplateName}
                  </span>
                  .
                </p>
              </div>
              <div className="min-w-0 border border-stone-200 bg-white p-3 text-xs">
                <p className="font-semibold text-[#0F2942]">3. Copy &amp; Paste Script (No Coding)</p>
                <p className="mt-1 leading-relaxed text-stone-600">
                  Press <span className="font-semibold">Copy {data.scriptFilename}</span> above,
                  open <span className="font-semibold">Extensions → Apps Script</span> inside your
                  Sheet, paste, and press Save.
                  {data.chapterNumber === 4 && (
                    <>
                      {' '}
                      Then click <span className="font-semibold">+ → HTML</span>, name it{' '}
                      <span className="font-mono-code font-semibold text-[#0F2942]">Sidebar</span>,
                      and paste <span className="font-mono-code">Sidebar.html</span>.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Chapter Architecture Spec Bar */}
          <div className="mt-4 grid gap-3 border-b border-stone-200 pb-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0 border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                Drive Root Folder
              </p>
              <p className="font-mono-code mt-1 break-words font-semibold text-[#0F2942]">
                {data.driveRootFolder}
              </p>
            </div>
            <div className="min-w-0 border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                Master Sheet Name
              </p>
              <p className="font-mono-code mt-1 break-words font-semibold text-[#0F2942]">
                {data.workbookName}
              </p>
            </div>
            <div className="min-w-0 border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                AutoCrat Docs Template
              </p>
              <p className="font-mono-code mt-1 break-words font-semibold text-[#0F2942]">
                {data.docTemplateName}
              </p>
            </div>
            <div className="min-w-0 border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                Record ID &amp; Trigger
              </p>
              <p className="mt-1 break-words font-semibold text-[#9A3412]">
                {data.idFormat} · {data.triggerType}
              </p>
            </div>
          </div>

          {enh && (
            <div className="mt-5 space-y-4">
              {/* Golden Rule & 15-Minute First Win */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="min-w-0 border border-stone-200 bg-[#FBF9F5] p-4 text-xs">
                  <p className="font-semibold uppercase tracking-wider text-[#9A3412]">
                    Golden Rule · Chapter {data.chapterNumber}
                  </p>
                  <p className="mt-1.5 font-semibold leading-relaxed text-[#0F2942]">
                    {enh.bestsellerGoldenRule}
                  </p>
                </div>
                <div className="min-w-0 border border-stone-200 bg-[#F0FDF4] p-4 text-xs">
                  <p className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#14532D]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Your 15-Minute Quick Win</span>
                  </p>
                  <p className="mt-1.5 leading-relaxed text-stone-800">{enh.quickWinChallenge}</p>
                </div>
              </div>

              {/* 4-Step Visual Workflow */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {enh.executiveFlowchart.map((node, index) => (
                  <div
                    key={node.step}
                    className="min-w-0 border border-stone-200 bg-white p-3.5 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold uppercase tracking-wider text-[#9A3412]">
                      <span>
                        Step 0{node.step} · {node.stageLabel}
                      </span>
                      {index < enh.executiveFlowchart.length - 1 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-stone-400 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-1 font-semibold text-[#0F2942]">{node.plainEnglishTitle}</p>
                    <p className="mt-1 leading-relaxed text-stone-600">{node.executiveSummary}</p>
                  </div>
                ))}
              </div>

              {/* Compliance Guardrail */}
              <div className="border border-stone-300 border-t-2 border-t-[#9A3412] bg-[#FFF7ED] p-3.5 text-xs">
                <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-[#9A3412]">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{enh.complianceTrapTitle}</span>
                </div>
                <p className="mt-1 text-stone-700">{enh.complianceTrapFix}</p>
              </div>
            </div>
          )}
        </section>

        {/* Chapter N Files Explorer */}
        <section className="mt-6 space-y-4">
          <div className="border border-stone-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-[#F3EFE8] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F2942]">
              <span className="min-w-0 break-words">
                Chapter {data.chapterNumber} Folder:{' '}
                <span className="font-mono-code">
                  /AIT_Companion_Starter_Kit/{data.starterKitFolder}/
                </span>
              </span>
              <span className="shrink-0 text-[11px] font-medium text-stone-600">
                Select any item to view or copy
              </span>
            </div>
            <div className="divide-y divide-stone-200">
              {calibratedFiles.map((file) => {
                const active = activeFile?.relativePath === file.relativePath;
                const meta = getBeginnerFileMeta(file);
                return (
                  <button
                    key={file.relativePath}
                    type="button"
                    onClick={() => setSelectedPath(file.relativePath)}
                    className={`flex w-full items-start justify-between gap-4 px-4 py-3 text-left text-xs transition-colors ${
                      active
                        ? 'bg-[#FBF9F5] font-semibold text-[#0F2942]'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span className="flex min-w-0 items-start gap-2.5">
                      <FileCode2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[#0F2942]">
                          {meta.plainTitle}
                        </span>
                        <span className="font-mono-code mt-0.5 block break-words text-[11px] font-normal text-stone-500">
                          {file.filename} — {meta.helperText}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 whitespace-nowrap border border-stone-200 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0F2942]">
                      {meta.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeFile && (
            <div className="space-y-3">
              {activeFile.category === 'schema' && activeCsvRow1 && (
                <div className="border border-stone-300 border-t-2 border-t-[#14532D] bg-[#F0FDF4] p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-[#14532D]">
                        Beginner CSV Paste Shortcut · No File Download Needed
                      </p>
                      <p className="mt-1 text-stone-700">
                        1) Click <strong>Copy Row 1 Headers</strong> → 2) Open Google Sheets &amp; click Cell <strong>A1</strong> → 3) Paste (<span className="font-mono-code">Ctrl+V</span>) → 4) Click <strong>Data → Split text to columns</strong> (choose <em>Detect automatically</em>, <em>Comma</em>, <em>Semicolon</em>, or <em>Custom</em>).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCsvHeaders}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0f3f22]"
                    >
                      {copiedCsvHeaders ? (
                        <Check className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copiedCsvHeaders ? 'Copied Row 1 Headers!' : 'Copy Row 1 Headers (CSV Paste)'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
              <div className="border border-stone-300 bg-[#0F2942] text-stone-100">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-code truncate text-xs font-semibold text-white">
                      {activeFile.relativePath}
                    </p>
                    <p className="truncate text-[11px] text-slate-300">
                      Tailored for {calibration.organisationName} ({calibration.currencyCode}{' '}
                      {calibration.currencySymbol})
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyFile(activeFile)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap border border-slate-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
                    >
                      {copiedPath === activeFile.relativePath ? (
                        <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedPath === activeFile.relativePath ? 'Copied' : 'Copy File'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadBlobOrBytes(
                          activeFile.content,
                          activeFile.filename,
                          'text/plain;charset=utf-8'
                        )
                      }
                      className="inline-flex items-center gap-1.5 whitespace-nowrap bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:bg-stone-200"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download File</span>
                    </button>
                  </div>
                </div>
                <pre className="font-mono-code max-h-[480px] overflow-auto whitespace-pre-wrap p-4 text-xs leading-relaxed text-slate-100">
                  <code>{activeFile.content}</code>
                </pre>
              </div>
            </div>
          )}
        </section>

        {/* Optional Office Customisation (Collapsed by Default so Beginners Focus on Files First) */}
        <section
          aria-label="Chapter starter kit calibration"
          className="mt-6 border border-stone-200 bg-white"
        >
          <button
            type="button"
            onClick={() => setShowCalibration((v) => !v)}
            className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-xs font-semibold text-[#0F2942] hover:bg-[#FBF9F5]"
          >
            <span className="inline-flex items-center gap-2">
              <Settings2 className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              <span>
                Optional: Insert Your Own Office Name, Email &amp; Currency ({calibration.currencyCode}{' '}
                {calibration.currencySymbol})
              </span>
            </span>
            {showCalibration ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {showCalibration && (
            <div className="grid gap-4 border-t border-stone-200 p-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="reader-org-name"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Institution / Organisation Name
                </label>
                <input
                  id="reader-org-name"
                  type="text"
                  value={calibration.organisationName}
                  onChange={(e) =>
                    setCalibration((prev) => ({ ...prev, organisationName: e.target.value }))
                  }
                  className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reader-admin-email"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Default Secretariat / Domain Email
                </label>
                <input
                  id="reader-admin-email"
                  type="email"
                  value={calibration.adminEmail}
                  onChange={(e) =>
                    setCalibration((prev) => ({ ...prev, adminEmail: e.target.value }))
                  }
                  className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="reader-currency"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Country / Currency Preset
                </label>
                <select
                  id="reader-currency"
                  value={activePresetId}
                  onChange={(e) => handlePresetChange(e.target.value)}
                  className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
                >
                  {data.currencyPresets.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.countryOrRegion} ({preset.currencyCode} · {preset.currencySymbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </section>

        {/* Interactive Beginner Launch Checklist (Persisted per Chapter in localStorage) */}
        <section className="mt-6 border border-stone-200 bg-white">
          <button
            type="button"
            onClick={() => setShowBeginnerGuide((v) => !v)}
            className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-xs font-semibold text-[#0F2942] hover:bg-[#FBF9F5]"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
              <span>
                Step-by-Step Deployment Checklist for Chapter {data.chapterNumber} (No Coding ·
                Zero Password)
              </span>
            </span>
            {showBeginnerGuide ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {showBeginnerGuide && (
            <div className="divide-y divide-stone-200 border-t border-stone-200 p-5 text-xs text-stone-700">
              {data.beginnerSteps.map((step) => {
                const checked = Boolean(completedSteps[step.id]);
                return (
                  <div key={step.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleStepDone(step.id)}
                      aria-pressed={checked}
                      className="mt-0.5 shrink-0 text-[#0F2942] hover:text-[#9A3412]"
                    >
                      {checked ? (
                        <CheckSquare className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                      ) : (
                        <Square className="h-4 w-4 text-stone-400" aria-hidden="true" />
                      )}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={`font-semibold ${
                          checked ? 'text-stone-500 line-through' : 'text-[#0F2942]'
                        }`}
                      >
                        {step.stepNumber}: {step.title}{' '}
                        {step.estimatedMinutes ? `(${step.estimatedMinutes})` : ''}
                      </p>
                      <p className="mt-1 text-stone-600">
                        {step.beginnerWhyItMatters || step.description}
                      </p>
                      {step.whatSuccessLooksLike && (
                        <p className="mt-1 text-[11px] font-medium text-[#14532D]">
                          Done when: {step.whatSuccessLooksLike}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="mt-12 border-t border-stone-200 bg-[#F3EFE8] py-6 text-xs text-stone-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p>
            Administrative Information Technology (AIT) · Companion Starter Kit for Chapter{' '}
            {data.chapterNumber} Only
          </p>
          <button
            type="button"
            onClick={onOpenAuthorLogin}
            className="text-xs font-medium text-stone-500 underline-offset-4 hover:text-[#0F2942] hover:underline"
          >
            Author Studio Sign-In
          </button>
        </div>
      </footer>
    </div>
  );
};

