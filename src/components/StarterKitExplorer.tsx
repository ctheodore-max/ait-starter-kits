import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Copy, Download, FileCode2, Folder, FolderOpen, Layers, Loader2 } from 'lucide-react';
import type {
  CalibrationConfig,
  ChapterBestsellerEnhancement,
  ChapterData,
  CurrencyPreset,
  StarterKitFile,
} from '../types/book.ts';
import { calibrateSingleScriptText, downloadBlobOrBytes } from '../utils/clientHelpers.ts';

interface StarterKitExplorerProps {
  chapters: ChapterData[];
  enhancements: Record<number, ChapterBestsellerEnhancement>;
  currencyPresets: CurrencyPreset[];
  baseFiles: StarterKitFile[];
  calibration: CalibrationConfig;
  onChangeCalibration: (next: CalibrationConfig) => void;
  selectedFolderChapter: number | 'root';
  onSelectFolderChapter: (folder: number | 'root') => void;
  focusedChapterOnly?: boolean;
  onToggleFocusedChapter?: (focused: boolean) => void;
  onDownloadZip: () => void;
  isZipping: boolean;
}

export const StarterKitExplorer: React.FC<StarterKitExplorerProps> = ({
  chapters,
  enhancements,
  currencyPresets,
  baseFiles,
  calibration,
  onChangeCalibration,
  selectedFolderChapter,
  onSelectFolderChapter,
  focusedChapterOnly = false,
  onToggleFocusedChapter,
  onDownloadZip,
  isZipping,
}) => {
  const [selectedRelativePath, setSelectedRelativePath] = useState<string>(
    'Ch00_Registry_Requests/generateReferenceID.gs'
  );
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const allFiles = useMemo(
    () =>
      baseFiles.map((f) =>
        f.category === 'script' && f.filename.toLowerCase().endsWith('.gs')
          ? { ...f, content: calibrateSingleScriptText(f.content, calibration) }
          : f
      ),
    [baseFiles, calibration]
  );

  const visibleFiles = useMemo(() => {
    if (selectedFolderChapter === 'root') {
      return allFiles.filter((f) => f.chapterNumber === null);
    }
    return allFiles.filter((f) => f.chapterNumber === selectedFolderChapter);
  }, [allFiles, selectedFolderChapter]);

  useEffect(() => {
    const belongsToFolder = visibleFiles.some((f) => f.relativePath === selectedRelativePath);
    if (!belongsToFolder && visibleFiles.length > 0) {
      setSelectedRelativePath(visibleFiles[0].relativePath);
    }
  }, [selectedFolderChapter, visibleFiles, selectedRelativePath]);

  const activeFile: StarterKitFile | undefined =
    visibleFiles.find((f) => f.relativePath === selectedRelativePath) ||
    visibleFiles[0] ||
    allFiles[0];

  const focusedChapterData =
    typeof selectedFolderChapter === 'number'
      ? chapters.find((c) => c.chapterNumber === selectedFolderChapter) || null
      : null;

  const focusedEnhancement =
    focusedChapterData !== null ? enhancements[focusedChapterData.chapterNumber] || null : null;

  const focusedScriptFile = visibleFiles.find((f) => f.category === 'script') || activeFile;

  const handleSelectFolder = (chapterNum: number | 'root') => {
    onSelectFolderChapter(chapterNum);
    const firstMatch =
      chapterNum === 'root'
        ? allFiles.find((f) => f.chapterNumber === null)
        : allFiles.find((f) => f.chapterNumber === chapterNum);
    if (firstMatch) {
      setSelectedRelativePath(firstMatch.relativePath);
    }
  };

  const handlePresetChange = (presetId: string) => {
    const found = currencyPresets.find((p) => p.id === presetId);
    if (!found) return;
    onChangeCalibration({
      ...calibration,
      currencyCode: found.currencyCode,
      currencySymbol: found.currencySymbol,
      localeString: found.localeString,
    });
  };

  const handleCopyFile = async (file: StarterKitFile) => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopiedPath(file.relativePath);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Clipboard fallback omitted in locked iframes
    }
  };

  const activePresetId =
    currencyPresets.find((p) => p.currencyCode === calibration.currencyCode)?.id || 'usd';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Dedicated Single-Chapter Preview Banner */}
      {focusedChapterOnly && focusedChapterData && focusedScriptFile ? (
        <div className="border-2 border-[#0F2942] bg-white p-6">
          <div className="flex flex-col gap-4 border-b border-stone-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                Author Preview · Chapter {focusedChapterData.chapterNumber} Exclusive QR View
              </p>
              <h1 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942] sm:text-3xl">
                Chapter {focusedChapterData.chapterNumber}: {focusedChapterData.title}
              </h1>
              <p className="mt-1 text-xs text-stone-600">
                Dedicated companion package containing only Chapter {focusedChapterData.chapterNumber}&apos;s clean{' '}
                <span className="font-mono-code font-semibold text-[#0F2942]">
                  {focusedChapterData.scriptFilename}
                </span>{' '}
                script, Google Docs template, and Sheet Row 1 CSV schema.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopyFile(focusedScriptFile)}
                className="inline-flex items-center gap-1.5 bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#193d5f]"
              >
                {copiedPath === focusedScriptFile.relativePath ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {copiedPath === focusedScriptFile.relativePath
                    ? `Copied ${focusedChapterData.scriptFilename}!`
                    : `Copy ${focusedChapterData.scriptFilename}`}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadBlobOrBytes(
                    focusedScriptFile.content,
                    focusedScriptFile.filename,
                    'text/plain;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 border border-[#0F2942] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2942] hover:bg-[#F3EFE8]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .gs</span>
              </button>
              {onToggleFocusedChapter && (
                <button
                  type="button"
                  onClick={() => onToggleFocusedChapter(false)}
                  className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-3 py-2.5 text-xs font-semibold text-stone-700 hover:border-[#0F2942]"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Browse All Chapters (0–10)</span>
                </button>
              )}
            </div>
          </div>

          {focusedEnhancement && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {focusedEnhancement.executiveFlowchart.map((node, index) => (
                <div
                  key={node.step}
                  className="border border-stone-200 bg-[#FBF9F5] p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold uppercase tracking-wider text-[#9A3412]">
                    <span>
                      Step 0{node.step} · {node.stageLabel}
                    </span>
                    {index < focusedEnhancement.executiveFlowchart.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-stone-400 lg:block" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 font-semibold text-[#0F2942]">{node.plainEnglishTitle}</p>
                  <p className="mt-0.5 text-stone-600">{node.executiveSummary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Standard Full Kit Header */
        <div className="flex flex-col gap-5 border-b border-stone-300 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              Author Studio · /AIT_Companion_Starter_Kit/ Generator
            </p>
            <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
              AIT Companion Starter Kit Builder
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-700">
              Calibrate your organisation name, administrator email, and regional currency (Table BM.4), inspect every Chapter 0–10 artifact, and export the complete directory as a turnkey <span className="font-mono-code">.zip</span> package.
            </p>
          </div>

          <button
            type="button"
            onClick={onDownloadZip}
            disabled={isZipping}
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#193d5f] disabled:opacity-60"
          >
            {isZipping ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {isZipping
                ? 'Packaging ZIP Archive...'
                : `Download Complete Kit (${allFiles.length} Files .zip)`}
            </span>
          </button>
        </div>
      )}

      {/* Institutional & Currency Calibration Form */}
      <section
        aria-label="Starter kit calibration controls"
        className="mt-6 border border-stone-200 bg-white p-5"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Step 1 · Institutional &amp; Regional Calibration (Table BM.4)
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="calib-org-name"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Institution / Organisation Name
            </label>
            <input
              id="calib-org-name"
              type="text"
              value={calibration.organisationName}
              onChange={(e) =>
                onChangeCalibration({ ...calibration, organisationName: e.target.value })
              }
              className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calib-admin-email"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Default Secretariat / Domain Email
            </label>
            <input
              id="calib-admin-email"
              type="email"
              value={calibration.adminEmail}
              onChange={(e) =>
                onChangeCalibration({ ...calibration, adminEmail: e.target.value })
              }
              className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="calib-currency"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Jurisdiction &amp; Currency Preset
            </label>
            <select
              id="calib-currency"
              value={activePresetId}
              onChange={(e) => handlePresetChange(e.target.value)}
              className="mt-1 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#0F2942] focus:outline-none"
            >
              {currencyPresets.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.countryOrRegion} ({preset.currencyCode} · {preset.currencySymbol})
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Explorer Layout (Full 11-Folder Sidebar OR Dedicated Single-Chapter View) */}
      <section className={`mt-8 grid gap-6 ${focusedChapterOnly ? '' : 'lg:grid-cols-12 lg:items-start'}`}>
        {!focusedChapterOnly && (
          <aside className="border border-stone-200 bg-white p-3 lg:col-span-4">
            <p className="border-b border-stone-200 px-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              /AIT_Companion_Starter_Kit/
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectFolder('root')}
                  className={`flex w-full items-center gap-2 px-2.5 py-2 text-left transition-colors ${
                    selectedFolderChapter === 'root'
                      ? 'bg-[#0F2942] font-semibold text-white'
                      : 'text-stone-700 hover:bg-[#F3EFE8]'
                  }`}
                >
                  {selectedFolderChapter === 'root' ? (
                    <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Folder className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>Root Guides &amp; Access Card FM.1</span>
                </button>
              </li>
              {chapters.map((ch) => {
                const isSelected = selectedFolderChapter === ch.chapterNumber;
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectFolder(ch.chapterNumber)}
                      className={`flex w-full items-center gap-2 px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#0F2942] font-semibold text-white'
                          : 'text-stone-700 hover:bg-[#F3EFE8]'
                      }`}
                    >
                      {isSelected ? (
                        <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Folder className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-mono-code truncate">{ch.starterKitFolder}/</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        {/* Folder Contents + Live Code/Template Inspector */}
        <div className={`space-y-4 ${focusedChapterOnly ? '' : 'lg:col-span-8'}`}>
          <div className="border border-stone-200 bg-white">
            <div className="border-b border-stone-200 bg-[#F3EFE8] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F2942]">
              Files in{' '}
              <span className="font-mono-code">
                {selectedFolderChapter === 'root'
                  ? '/AIT_Companion_Starter_Kit/'
                  : `/AIT_Companion_Starter_Kit/${
                      chapters.find((c) => c.chapterNumber === selectedFolderChapter)
                        ?.starterKitFolder || ''
                    }/`}
              </span>
            </div>
            <div className="divide-y divide-stone-200">
              {visibleFiles.map((file) => {
                const active = activeFile?.relativePath === file.relativePath;
                return (
                  <button
                    key={file.relativePath}
                    type="button"
                    onClick={() => setSelectedRelativePath(file.relativePath)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-xs transition-colors ${
                      active ? 'bg-[#FBF9F5] font-semibold text-[#0F2942]' : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileCode2 className="h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
                      <span className="font-mono-code truncate">{file.filename}</span>
                    </span>
                    <span className="shrink-0 uppercase tracking-wider text-stone-500">
                      {file.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeFile && (
            <div className="border border-stone-300 bg-[#0F2942] text-stone-100">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-4 py-3 md:flex-nowrap">
                <div className="min-w-0 flex-1">
                  <p className="font-mono-code truncate text-xs font-semibold text-white">
                    AIT_Companion_Starter_Kit/{activeFile.relativePath}
                  </p>
                  <p className="truncate text-[11px] text-slate-300">
                    Calibrated for {calibration.organisationName} ({calibration.currencyCode}{' '}
                    {calibration.currencySymbol})
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyFile(activeFile)}
                    className="inline-flex items-center gap-1.5 border border-slate-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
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
                    className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:bg-stone-200"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download File</span>
                  </button>
                </div>
              </div>
              <pre className="font-mono-code max-h-[480px] overflow-auto p-4 text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                <code>{activeFile.content}</code>
              </pre>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
