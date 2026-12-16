import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import type { AuthorWorkspacePayload, ChapterData } from '../types/book.ts';
import type { ClientQrConfig } from '../utils/clientHelpers.ts';
import {
  buildSignedChapterQrUrl,
  downloadBlobOrBytes,
  padChapterNum,
  renderQrDataUrl,
  renderQrPngBytes,
} from '../utils/clientHelpers.ts';

export type ReaderSectionKey = 'front' | 'back' | number;

interface BookReaderProps {
  chapters: ChapterData[];
  enhancements: AuthorWorkspacePayload['enhancements'];
  bookMetadata: AuthorWorkspacePayload['bookMetadata'];
  tables: AuthorWorkspacePayload['tables'];
  selectedNode: ReaderSectionKey;
  onSelectNode: (node: ReaderSectionKey) => void;
  onJumpToStarterKitChapter: (chapterNum: number) => void;
  qrConfig: ClientQrConfig;
}

export const BookReader: React.FC<BookReaderProps> = ({
  chapters,
  enhancements,
  bookMetadata,
  tables,
  selectedNode,
  onSelectNode,
  onJumpToStarterKitChapter,
  qrConfig,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandAllLabs, setExpandAllLabs] = useState(false);
  const [openLabCodes, setOpenLabCodes] = useState<Record<string, boolean>>({ A: true, G: true });
  const [expandedScriptChapters, setExpandedScriptChapters] = useState<Record<number, boolean>>({});

  const filteredChapters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter(
      (c) =>
        `chapter ${c.chapterNumber}`.includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.sectorDomain.toLowerCase().includes(q) ||
        c.scriptFilename.toLowerCase().includes(q)
    );
  }, [chapters, searchTerm]);

  const activeChapter: ChapterData | null =
    typeof selectedNode === 'number'
      ? chapters.find((c) => c.chapterNumber === selectedNode) || chapters[0] || null
      : null;

  const activeEnhancement = activeChapter ? enhancements[activeChapter.chapterNumber] || null : null;
  const isRawScriptVisible = activeChapter ? !!expandedScriptChapters[activeChapter.chapterNumber] : false;
  const [chapterQrDataUrl, setChapterQrDataUrl] = useState<string>('');

  const activeSignedToken = activeChapter
    ? qrConfig.chapterTokens?.[activeChapter.chapterNumber]
    : undefined;

  const activeChapterPortalUrl = activeChapter
    ? buildSignedChapterQrUrl(
        qrConfig.baseUrl,
        activeChapter.chapterNumber,
        qrConfig.mode,
        activeChapter.starterKitFolder,
        activeChapter.scriptFilename,
        activeSignedToken
      )
    : '';

  useEffect(() => {
    if (!activeChapterPortalUrl) return;
    let mounted = true;
    renderQrDataUrl(activeChapterPortalUrl)
      .then((url) => {
        if (mounted) setChapterQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [activeChapterPortalUrl]);

  const handleDownloadChapterQrPng = async () => {
    if (!activeChapter || !activeChapterPortalUrl) return;
    const pngBytes = await renderQrPngBytes(activeChapterPortalUrl);
    const padded = padChapterNum(activeChapter.chapterNumber);
    const cleanScript = activeChapter.scriptFilename.replace(/\.gs$/i, '');
    downloadBlobOrBytes(pngBytes, `QR_Ch${padded}_${cleanScript}.png`, 'image/png');
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored in locked frames
    }
  };

  const toggleLabCode = (code: string) => {
    setOpenLabCodes((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const readingProgressPercent =
    selectedNode === 'front'
      ? 5
      : selectedNode === 'back'
      ? 100
      : Math.round(((Number(selectedNode) + 1) / 11) * 90 + 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Slim Editorial Reading Depth Rule */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-stone-500">
          <span>
            {selectedNode === 'front'
              ? 'Preliminary & Front Matter (pp. i–xiii)'
              : selectedNode === 'back'
              ? 'Back Matter · Master Quick-Reference Index (pp. 265–273)'
              : `Part ${activeChapter?.part === 1 ? 'I' : 'II'} · Chapter ${activeChapter?.chapterNumber} of 10 (${activeChapter?.bookPages})`}
          </span>
          <span className="tabular-nums font-medium">{readingProgressPercent}% Book Depth</span>
        </div>
        <div className="mt-2 h-1 w-full bg-stone-200">
          <div
            className="h-1 bg-[#0F2942] transition-all duration-300"
            style={{ width: `${readingProgressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Outline Navigation Sidebar */}
        <aside className="border border-stone-200 bg-white p-4 lg:sticky lg:top-20 lg:col-span-4 xl:col-span-3">
          <label htmlFor="book-chapter-search" className="sr-only">
            Filter chapters by topic, script, or number
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="book-chapter-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter chapters or scripts..."
              className="w-full border border-stone-300 bg-[#FBF9F5] py-2 pl-9 pr-3 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#0F2942] focus:outline-none"
            />
          </div>

          <div className="mt-4 space-y-4 text-xs">
            <div>
              <p className="px-2 pb-1 font-semibold uppercase tracking-[0.12em] text-stone-500">
                Preliminaries
              </p>
              <button
                type="button"
                onClick={() => onSelectNode('front')}
                className={`w-full px-2.5 py-2 text-left transition-colors ${
                  selectedNode === 'front'
                    ? 'bg-[#0F2942] font-semibold text-white'
                    : 'text-stone-700 hover:bg-[#F3EFE8]'
                }`}
              >
                Front Matter · Philosophy, 12 Pillars &amp; Maturity Model
              </button>
            </div>

            <div>
              <p className="px-2 pb-1 font-semibold uppercase tracking-[0.12em] text-stone-500">
                Part I · Core Systems (Ch. 0–5)
              </p>
              <ul className="space-y-1">
                {filteredChapters
                  .filter((c) => c.part === 1)
                  .map((ch) => (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => onSelectNode(ch.chapterNumber)}
                        className={`w-full px-2.5 py-2 text-left transition-colors ${
                          selectedNode === ch.chapterNumber
                            ? 'bg-[#0F2942] font-semibold text-white'
                            : 'text-stone-700 hover:bg-[#F3EFE8]'
                        }`}
                      >
                        <span className="tabular-nums font-semibold">Ch. {ch.chapterNumber}:</span>{' '}
                        {ch.title}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <p className="px-2 pb-1 font-semibold uppercase tracking-[0.12em] text-stone-500">
                Part II · Applied Engines (Ch. 6–10)
              </p>
              <ul className="space-y-1">
                {filteredChapters
                  .filter((c) => c.part === 2)
                  .map((ch) => (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => onSelectNode(ch.chapterNumber)}
                        className={`w-full px-2.5 py-2 text-left transition-colors ${
                          selectedNode === ch.chapterNumber
                            ? 'bg-[#0F2942] font-semibold text-white'
                            : 'text-stone-700 hover:bg-[#F3EFE8]'
                        }`}
                      >
                        <span className="tabular-nums font-semibold">Ch. {ch.chapterNumber}:</span>{' '}
                        {ch.title}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <p className="px-2 pb-1 font-semibold uppercase tracking-[0.12em] text-stone-500">
                Reference Index
              </p>
              <button
                type="button"
                onClick={() => onSelectNode('back')}
                className={`w-full px-2.5 py-2 text-left transition-colors ${
                  selectedNode === 'back'
                    ? 'bg-[#0F2942] font-semibold text-white'
                    : 'text-stone-700 hover:bg-[#F3EFE8]'
                }`}
              >
                Back Matter · Master Quick-Reference Index (BM.1–BM.8)
              </button>
            </div>
          </div>
        </aside>

        {/* Main Editorial Reading Column */}
        <article className="border border-stone-200 bg-white p-6 sm:p-10 lg:col-span-8 xl:col-span-9">
          {selectedNode === 'front' && (
            <div className="mx-auto max-w-3xl space-y-8">
              <header className="border-b border-stone-300 pb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                  Preliminary &amp; Front Matter · Copyright &copy; 2027 {bookMetadata.author}
                </p>
                <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
                  Foundational Philosophy, Twelve Pillars &amp; Standards Architecture
                </h1>
              </header>

              <p className="drop-cap text-base leading-[1.8] text-stone-800">
                {bookMetadata.formalDefinition} Rather than forcing underfunded offices into expensive proprietary enterprise software, Administrative Information Technology proves that deterministic workflow engineering built upon zero-cost cloud tools delivers verifiable 86.7% to 99.9% cycle-time compression while maintaining strict statutory accountability.
              </p>

              <div className="border-l-2 border-[#9A3412] bg-[#FBF9F5] p-4 text-sm leading-relaxed text-stone-700">
                <p className="font-semibold text-[#0F2942]">{bookMetadata.publisherPromise}</p>
                <p className="mt-2 text-xs text-stone-600">{bookMetadata.roiBenchmarkNote}</p>
              </div>

              <section>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F2942]">
                  Five Core Organisational Capabilities
                </h2>
                <ul className="mt-3 space-y-2 border-y border-stone-200 py-4 text-sm text-stone-700">
                  {bookMetadata.fiveCoreCapabilities.map((cap, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="tabular-nums font-semibold text-[#0F2942]">0{idx + 1}. </span>
                      {cap}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F2942]">
                  Twelve Interconnected Pillars (Table FM.2)
                </h2>
                <div className="mt-4 overflow-x-auto border border-stone-200">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#F3EFE8] text-stone-600">
                      <tr className="border-b border-stone-200">
                        <th className="px-3 py-2.5 font-semibold">#</th>
                        <th className="px-3 py-2.5 font-semibold">Cluster</th>
                        <th className="px-3 py-2.5 font-semibold">Pillar</th>
                        <th className="px-3 py-2.5 font-semibold">Operational Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {tables.fm2.map((row) => (
                        <tr key={row.number}>
                          <td className="tabular-nums px-3 py-2.5 font-semibold text-[#0F2942]">{row.number}</td>
                          <td className="px-3 py-2.5 text-stone-500">{row.group}</td>
                          <td className="px-3 py-2.5 font-semibold text-[#1C1917]">{row.pillar}</td>
                          <td className="px-3 py-2.5 text-stone-700">{row.focus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="font-editorial text-2xl font-semibold text-[#0F2942]">
                  5-Level AIT Maturity Model (Table FM.3)
                </h2>
                <div className="mt-4 divide-y divide-stone-200 border border-stone-200">
                  {tables.fm3.map((m) => (
                    <div key={m.level} className="p-4">
                      <p className="font-semibold text-[#0F2942]">{m.level}</p>
                      <p className="mt-1 text-sm text-stone-700">{m.characteristics}</p>
                      <p className="mt-1 text-xs font-medium text-[#9A3412]">{m.controlPosture}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex justify-end border-t border-stone-200 pt-6">
                <button
                  type="button"
                  onClick={() => onSelectNode(0)}
                  className="inline-flex items-center gap-2 bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#193d5f]"
                >
                  <span>Begin Chapter 0: The Administrative Revolution</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {selectedNode === 'back' && (
            <div className="mx-auto max-w-4xl space-y-10">
              <header className="border-b border-stone-300 pb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                  Back Matter · Unified 2027 Word Edition
                </p>
                <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
                  Master Quick-Reference Index (Tables BM.1–BM.8)
                </h1>
              </header>

              <section>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Table BM.1 — Production Apps Script Engines &amp; Trigger Schedules
                </h2>
                <div className="mt-3 overflow-x-auto border border-stone-200">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#F3EFE8] text-stone-600">
                      <tr className="border-b border-stone-200">
                        <th className="px-3 py-2 font-semibold">Chapter</th>
                        <th className="px-3 py-2 font-semibold">Script Engine</th>
                        <th className="px-3 py-2 font-semibold">Trigger Schedule</th>
                        <th className="px-3 py-2 font-semibold">Atomic Sequence Key</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {tables.bm1.map((r) => (
                        <tr key={r.chapter}>
                          <td className="tabular-nums px-3 py-2 font-semibold text-[#0F2942]">{r.chapter}</td>
                          <td className="font-mono-code px-3 py-2 text-xs text-[#1C1917]">{r.script}</td>
                          <td className="px-3 py-2 text-stone-700">{r.trigger}</td>
                          <td className="font-mono-code px-3 py-2 text-xs text-stone-600">{r.sequenceKey}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Table BM.2 — Prompt Engineering Frameworks &amp; Privacy Redaction Reference
                </h2>
                <div className="mt-3 overflow-x-auto border border-stone-200">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#F3EFE8] text-stone-600">
                      <tr className="border-b border-stone-200">
                        <th className="px-3 py-2 font-semibold">Framework</th>
                        <th className="px-3 py-2 font-semibold">Structure</th>
                        <th className="px-3 py-2 font-semibold">Chapters</th>
                        <th className="px-3 py-2 font-semibold">Primary Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {tables.bm2.map((r) => (
                        <tr key={r.framework}>
                          <td className="px-3 py-2 font-semibold text-[#0F2942]">{r.framework}</td>
                          <td className="px-3 py-2 font-medium text-[#1C1917]">{r.expansion}</td>
                          <td className="px-3 py-2 text-stone-600">{r.chapters}</td>
                          <td className="px-3 py-2 text-stone-700">{r.focus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Table BM.3 — Statutory &amp; ISO Compliance Control Crosswalk
                </h2>
                <div className="mt-3 overflow-x-auto border border-stone-200">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#F3EFE8] text-stone-600">
                      <tr className="border-b border-stone-200">
                        <th className="px-3 py-2 font-semibold">Standard / Statute</th>
                        <th className="px-3 py-2 font-semibold">Domain</th>
                        <th className="px-3 py-2 font-semibold">Chapters</th>
                        <th className="px-3 py-2 font-semibold">Enforced Cloud Control</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {tables.bm3.map((r) => (
                        <tr key={r.standard}>
                          <td className="px-3 py-2 font-semibold text-[#0F2942]">{r.standard}</td>
                          <td className="px-3 py-2 text-stone-700">{r.domain}</td>
                          <td className="px-3 py-2 text-stone-600">{r.chapters}</td>
                          <td className="px-3 py-2 text-stone-700">{r.control}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  Table BM.5 — Four Permanent Safeguards Against Multi-Account &amp; Permission Crashes
                </h2>
                <div className="mt-3 divide-y divide-stone-200 border border-stone-200">
                  {tables.bm5.map((s) => (
                    <div key={s.safeguard} className="p-4">
                      <p className="font-semibold text-[#0F2942]">{s.safeguard}</p>
                      <p className="mt-1 text-sm text-stone-700">{s.failurePrevented}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex justify-start border-t border-stone-200 pt-6">
                <button
                  type="button"
                  onClick={() => onSelectNode(10)}
                  className="inline-flex items-center gap-2 border border-stone-300 px-4 py-2 text-sm font-semibold text-[#0F2942] hover:border-[#0F2942]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Chapter 10</span>
                </button>
              </div>
            </div>
          )}

          {activeChapter && (
            <div className="mx-auto max-w-4xl space-y-10">
              {/* Chapter Title Masthead */}
              <header className="border-b border-stone-300 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
                    Part {activeChapter.part === 1 ? 'I' : 'II'} · Chapter {activeChapter.chapterNumber} ·{' '}
                    {activeChapter.bookPages}
                  </p>
                  <button
                    type="button"
                    onClick={() => onJumpToStarterKitChapter(activeChapter.chapterNumber)}
                    className="border border-[#0F2942] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:bg-[#0F2942] hover:text-white"
                  >
                    Open Chapter {activeChapter.chapterNumber} in Starter Kit
                  </button>
                </div>

                <h1 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#0F2942] sm:text-4xl">
                  Chapter {activeChapter.chapterNumber}: {activeChapter.title}
                </h1>
                <p className="mt-2 text-base font-medium text-stone-600">{activeChapter.subtitle}</p>

                <dl className="mt-5 grid gap-5 border-t border-stone-200 pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="uppercase tracking-wider text-stone-500">Case Study</dt>
                    <dd className="mt-0.5 font-semibold text-[#1C1917]">{activeChapter.caseStudyOrg}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-stone-500">Primary Outcome</dt>
                    <dd className="tabular-nums mt-0.5 font-semibold text-[#9A3412]">
                      {activeChapter.annualSavingsHeadline}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-stone-500">Atomic ID</dt>
                    <dd className="font-mono-code mt-0.5 font-semibold text-[#0F2942]">
                      {activeChapter.idFormat}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-stone-500">ISO / Statutory Scope</dt>
                    <dd className="mt-0.5 font-medium text-stone-700">
                      {activeChapter.isoStandards.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </header>

              {/* Bestseller Narrative Hook + Time-Saved + Before/After + Golden Rule + Compliance Trap */}
              {activeEnhancement && (
                <section aria-label="Executive chapter pacing overview" className="space-y-4">
                  {/* Vivid Opening Story Hook */}
                  <div className="border-l-4 border-[#9A3412] bg-[#FBF9F5] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                      Real Office Opening Story
                    </p>
                    <p className="mt-2 font-editorial text-lg leading-relaxed text-[#0F2942]">
                      {activeEnhancement.openingStoryHook}
                    </p>
                  </div>

                  {/* Callout 1: Time-Saved & ROI Highlight */}
                  <div className="border border-stone-300 border-t-2 border-t-[#0F2942] bg-[#FBF9F5] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2942]">
                        <Clock className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
                        <span>Time-Saved &amp; USD-Verified ROI Snapshot</span>
                      </div>
                      <span className="tabular-nums text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                        {activeChapter.annualSavingsHeadline}
                      </span>
                    </div>
                    <p className="tabular-nums mt-2 text-base font-semibold text-[#0F2942] sm:text-lg">
                      {activeEnhancement.timeSavedMetric}
                    </p>
                  </div>

                  {/* Golden Rule + 15-Min Quick-Win Challenge */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border border-stone-300 bg-white p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2942]">
                        AIT Golden Rule · Chapter {activeChapter.chapterNumber}
                      </p>
                      <p className="mt-2 text-sm font-semibold leading-relaxed text-[#0F2942]">
                        {activeEnhancement.bestsellerGoldenRule}
                      </p>
                    </div>
                    <div className="border border-stone-300 bg-[#F0FDF4] p-4">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14532D]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Your 15-Minute First Win</span>
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-stone-800">
                        {activeEnhancement.quickWinChallenge}
                      </p>
                    </div>
                  </div>

                  {/* Callout 2: Before vs After Workflow Snapshot */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="border border-stone-300 border-t-2 border-t-[#9A3412] bg-[#FEF2F2] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                        Before AIT · Manual Office State
                      </p>
                      <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-stone-800">
                        {activeEnhancement.beforeSnapshot.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="tabular-nums font-semibold text-[#9A3412]">0{idx + 1}.</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="border border-stone-300 border-t-2 border-t-[#14532D] bg-[#F0FDF4] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532D]">
                        After AIT · Automated Cloud Workflow
                      </p>
                      <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-stone-800">
                        {activeEnhancement.afterSnapshot.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="tabular-nums font-semibold text-[#14532D]">0{idx + 1}.</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Callout 3: Compliance Trap Warning */}
                  <div className="border border-stone-300 border-t-2 border-t-[#9A3412] bg-[#FFF7ED] p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{activeEnhancement.complianceTrapTitle}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-800">
                      {activeEnhancement.complianceTrapDetail}
                    </p>
                    <p className="mt-2 border-t border-orange-200 pt-2 text-xs font-semibold text-[#0F2942]">
                      Deterministic Fix: <span className="font-normal text-stone-800">{activeEnhancement.complianceTrapFix}</span>
                    </p>
                  </div>
                </section>
              )}

              {/* Section 1: Learning Objectives */}
              <section>
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  1. Chapter Learning Objectives
                </h2>
                <ul className="mt-3 space-y-2 border-y border-stone-200 bg-[#FBF9F5] p-4 text-sm text-stone-800">
                  {activeChapter.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="tabular-nums font-semibold text-[#0F2942]">LO-{idx + 1}. </span>
                      {obj}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Section 2 & 3: Introduction & Conceptual Foundations */}
              <section className="space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  2–3. Introduction &amp; Conceptual Foundations
                </h2>
                {activeChapter.introduction.map((para, i) => (
                  <p
                    key={i}
                    className={`text-base leading-[1.8] text-stone-800 ${i === 0 ? 'drop-cap' : ''}`}
                  >
                    {para}
                  </p>
                ))}
                <div className="mt-4 space-y-4 border border-stone-200 bg-[#FBF9F5] p-5">
                  {activeChapter.conceptualFoundations.map((cf) => (
                    <div key={cf.heading}>
                      <h3 className="text-sm font-semibold text-[#0F2942]">{cf.heading}</h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-stone-700">
                        {cf.points.map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4 & 5: Manual Bottlenecks & Case Study ROI */}
              <section className="space-y-5">
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  4–5. Traditional Bottlenecks vs Automated Case Outcomes ({activeChapter.caseStudyOrg})
                </h2>

                <div className="grid gap-4 md:grid-cols-2">
                  {activeChapter.manualVsDigital.map((mv, i) => (
                    <div key={i} className="border border-stone-200 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                        Bottleneck · {mv.bottleneck}
                      </p>
                      <p className="mt-2 text-xs text-stone-700">
                        <strong className="text-[#9A3412]">Manual Failure:</strong> {mv.manualFailure}
                      </p>
                      <p className="mt-2 text-xs text-stone-800">
                        <strong className="text-[#14532D]">AIT Cloud State:</strong> {mv.aitSolution}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="overflow-x-auto border border-stone-200">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#F3EFE8] text-stone-600">
                      <tr className="border-b border-stone-200">
                        <th className="px-3 py-2.5 font-semibold">Performance Indicator</th>
                        <th className="px-3 py-2.5 font-semibold">Baseline Manual</th>
                        <th className="px-3 py-2.5 font-semibold">Post-AIT Automated</th>
                        <th className="px-3 py-2.5 font-semibold">Verified Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {activeChapter.roiMetrics.map((m) => (
                        <tr key={m.metric}>
                          <td className="px-3 py-2.5 font-medium text-[#1C1917]">{m.metric}</td>
                          <td className="tabular-nums px-3 py-2.5 text-stone-600">{m.baselineManual}</td>
                          <td className="tabular-nums px-3 py-2.5 font-semibold text-[#14532D]">
                            {m.postAitAutomated}
                          </td>
                          <td className="tabular-nums px-3 py-2.5 font-medium text-[#9A3412]">
                            {m.impactDelta}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Section 6 & 7: Drive Skeleton & Relational Sheet Schemas */}
              <section className="space-y-4">
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  6–7. Canonical Drive Skeleton &amp; Relational Sheet Schema
                </h2>
                <div className="border border-stone-200 bg-[#F3EFE8] p-4 font-mono-code text-xs text-[#0F2942]">
                  <p className="font-semibold">{activeChapter.driveRootFolder}</p>
                  <p className="mt-1 text-stone-700">
                    ├── 01_Forms/ &nbsp; ├── 02_Databases/ ({activeChapter.workbookName}) &nbsp; ├── 03_Templates/ ({activeChapter.docTemplateName}) &nbsp; ├── 04_Generated_Documents/ &nbsp; └── 05_Dashboards/
                  </p>
                </div>

                {activeChapter.sheetSchemas.map((tab) => (
                  <div key={tab.tabName} className="border border-stone-200">
                    <div className="border-b border-stone-200 bg-[#FBF9F5] px-4 py-2.5">
                      <p className="text-xs font-semibold text-[#0F2942]">
                        Workbook: <span className="font-mono-code">{activeChapter.workbookName}</span> · Tab:{' '}
                        <span className="font-mono-code">{tab.tabName}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-stone-600">{tab.purpose}</p>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead className="border-b border-stone-200 bg-stone-50 text-stone-600">
                          <tr>
                            <th className="px-3 py-2 font-semibold">Col</th>
                            <th className="px-3 py-2 font-semibold">Exact Row 1 Header</th>
                            <th className="px-3 py-2 font-semibold">Data Type &amp; Validation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200">
                          {tab.columns.map((c) => (
                            <tr key={c.col}>
                              <td className="font-mono-code px-3 py-1.5 font-semibold text-[#0F2942]">
                                {c.col}
                              </td>
                              <td className="font-mono-code px-3 py-1.5 text-[#1C1917]">{c.header}</td>
                              <td className="px-3 py-1.5 text-stone-600">{c.typeAndValidation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </section>

              {/* Section 8: Production Apps Script, Signed Chapter QR, AutoCrat Template & 18-Part Build Lab */}
              <section className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                    8. Standardised 18-Part Build Lab (Subsections A–R) &amp; Verified Code
                  </h2>
                  <button
                    type="button"
                    onClick={() => setExpandAllLabs((v) => !v)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#0F2942] underline-offset-4 hover:underline"
                  >
                    {expandAllLabs ? 'Collapse A–R Checklist' : 'Expand All A–R Subsections'}
                  </button>
                </div>

                {/* No-Code Executive Overview Flowchart & Chapter-Locked QR */}
                {activeEnhancement && (
                  <div className="border border-stone-300 border-t-2 border-t-[#0F2942] bg-[#FBF9F5] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                          No-Code Executive Overview Flowchart
                        </p>
                        <h3 className="font-editorial mt-1 text-lg font-semibold text-[#0F2942]">
                          How {activeChapter.scriptFilename} Works Without Reading Code
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToStarterKitChapter(activeChapter.chapterNumber)}
                        className="inline-flex items-center gap-1.5 border border-[#0F2942] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942] hover:bg-[#0F2942] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Clean File in Starter Kit</span>
                      </button>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {activeEnhancement.executiveFlowchart.map((node, index) => (
                        <div
                          key={node.step}
                          className="relative flex flex-col justify-between border border-stone-200 bg-white p-3.5"
                        >
                          <div>
                            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A3412]">
                              <span>
                                Stage 0{node.step} · {node.stageLabel}
                              </span>
                              {index < activeEnhancement.executiveFlowchart.length - 1 && (
                                <ArrowRight className="hidden h-3.5 w-3.5 text-stone-400 lg:block" aria-hidden="true" />
                              )}
                            </div>
                            <p className="mt-1.5 text-sm font-semibold text-[#0F2942]">
                              {node.plainEnglishTitle}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-stone-700">
                              {node.executiveSummary}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-col gap-4 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="shrink-0 border border-stone-300 bg-white p-1.5">
                          {chapterQrDataUrl ? (
                            <img
                              src={chapterQrDataUrl}
                              alt={`Signed QR Code unlocking Chapter ${activeChapter.chapterNumber} Starter Kit`}
                              className="h-20 w-20"
                            />
                          ) : (
                            <div className="flex h-20 w-20 items-center justify-center text-[10px] text-stone-400">
                              QR...
                            </div>
                          )}
                        </div>
                        <div className="text-xs text-stone-700">
                          <p className="font-semibold uppercase tracking-wider text-[#0F2942]">
                            Signed Single-Chapter QR · Zero Book Leaks
                          </p>
                          <p className="mt-1 leading-relaxed text-stone-600">
                            Handbook readers scanning this QR unlock <strong>only Chapter {activeChapter.chapterNumber}</strong>&apos;s{' '}
                            <span className="font-mono-code font-medium text-[#0F2942]">
                              {activeChapter.scriptFilename}
                            </span>{' '}
                            Starter Kit package.
                          </p>
                          <p className="font-mono-code mt-1 break-all text-[11px] text-stone-500">
                            {activeChapterPortalUrl}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleDownloadChapterQrPng}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download QR (.png)</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Collapsible Full Verified Google Apps Script Engine */}
                <div className="border border-stone-300 bg-[#0F2942] text-stone-100">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 px-4 py-3">
                    <div>
                      <p className="font-mono-code text-xs font-semibold text-white">
                        {activeChapter.starterKitFolder}/{activeChapter.scriptFilename}
                      </p>
                      <p className="text-[11px] text-slate-300">
                        {activeChapter.triggerType} · Collapsed by default for non-technical executives
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedScriptChapters((prev) => ({
                            ...prev,
                            [activeChapter.chapterNumber]: !prev[activeChapter.chapterNumber],
                          }))
                        }
                        aria-expanded={isRawScriptVisible}
                        className="inline-flex items-center gap-1.5 border border-slate-400 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-700"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isRawScriptVisible
                            ? 'Hide Raw Apps Script Code'
                            : 'Show Raw Apps Script Code (.gs)'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(`script-${activeChapter.id}`, activeChapter.scriptCode)}
                        className="inline-flex items-center gap-1.5 border border-slate-500 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800"
                      >
                        {copiedId === `script-${activeChapter.id}` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedId === `script-${activeChapter.id}` ? 'Copied' : 'Copy .gs'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadBlobOrBytes(
                            activeChapter.scriptCode,
                            activeChapter.scriptFilename,
                            'text/plain;charset=utf-8'
                          )
                        }
                        className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F2942] hover:bg-stone-200"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download .gs</span>
                      </button>
                    </div>
                  </div>
                  {isRawScriptVisible ? (
                    <pre className="font-mono-code max-h-96 overflow-auto p-4 text-xs leading-relaxed text-slate-100">
                      <code>{activeChapter.scriptCode}</code>
                    </pre>
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-300">
                      Raw JavaScript source code is hidden to keep executive reading focused. Use{' '}
                      <strong className="text-white">Download .gs</strong> or{' '}
                      <strong className="text-white">Copy .gs</strong> above when deploying to Google Apps Script, or click{' '}
                      <strong className="text-white">Show Raw Apps Script Code (.gs)</strong> to inspect the engine inline.
                    </div>
                  )}
                </div>

                {/* Verified AutoCrat Google Docs Merge Template */}
                <div className="border border-stone-300 bg-[#FBF9F5]">
                  <div className="flex items-center justify-between border-b border-stone-200 bg-[#F3EFE8] px-4 py-2.5">
                    <span className="font-mono-code text-xs font-semibold text-[#0F2942]">
                      Google Docs AutoCrat Template: {activeChapter.docTemplateName}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(`tpl-${activeChapter.id}`, activeChapter.docTemplateContent)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:text-[#9A3412]"
                    >
                      {copiedId === `tpl-${activeChapter.id}` ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedId === `tpl-${activeChapter.id}` ? 'Copied Template' : 'Copy Template'}</span>
                    </button>
                  </div>
                  <pre className="font-mono-code overflow-x-auto p-4 text-xs leading-relaxed text-stone-800 whitespace-pre-wrap">
                    {activeChapter.docTemplateContent}
                  </pre>
                </div>

                {/* Subsections A-R Accordion */}
                <div className="divide-y divide-stone-200 border border-stone-200">
                  {activeChapter.buildLabSubsections.map((sub) => {
                    const isOpen = expandAllLabs || !!openLabCodes[sub.code];
                    return (
                      <div key={sub.code}>
                        <button
                          type="button"
                          onClick={() => toggleLabCode(sub.code)}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#FBF9F5]"
                          aria-expanded={isOpen}
                        >
                          <div>
                            <span className="font-mono-code text-xs font-semibold text-[#9A3412]">
                              [{sub.code}]
                            </span>{' '}
                            <span className="text-sm font-semibold text-[#0F2942]">{sub.title}</span>
                          </div>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="border-t border-stone-100 bg-[#FBF9F5] px-4 py-3 text-xs leading-relaxed text-stone-700">
                            <p className="font-medium text-[#1C1917]">{sub.summary}</p>
                            <ul className="mt-2 list-disc space-y-1 pl-5">
                              {sub.instructions.map((ins, i) => (
                                <li key={i}>{ins}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Section 9 & 10: Responsible AI Prompts & 4-Gate Privacy Shield */}
              <section className="space-y-5">
                <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
                  9–10. Responsible AI Prompt Lab &amp; The AIT 4-Gate Privacy Shield
                </h2>

                <div className="grid gap-3 sm:grid-cols-2">
                  {activeChapter.privacyShield.map((g) => (
                    <div key={g.gateNumber} className="border border-stone-200 bg-[#FBF9F5] p-4 text-xs">
                      <p className="font-semibold text-[#0F2942]">{g.gateName}</p>
                      <p className="mt-1 text-stone-700">{g.protocolAction}</p>
                      <p className="mt-1.5 font-medium text-[#9A3412]">{g.chapterExample}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  {activeChapter.aiPrompts.map((prompt) => (
                    <div key={prompt.id} className="border border-stone-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-[#F3EFE8] px-4 py-2.5">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#9A3412]">
                            Framework: {prompt.framework}
                          </p>
                          <p className="text-sm font-semibold text-[#0F2942]">{prompt.title}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(prompt.id, prompt.promptText)}
                          className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F2942] hover:border-[#0F2942]"
                        >
                          {copiedId === prompt.id ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedId === prompt.id ? 'Copied' : 'Copy Prompt'}</span>
                        </button>
                      </div>
                      <div className="p-4 text-xs">
                        <p className="text-stone-600">
                          <strong>Redaction Targets:</strong>{' '}
                          <span className="font-mono-code text-[#1C1917]">
                            {prompt.redactionTargets.join(', ')}
                          </span>
                        </p>
                        <pre className="font-mono-code mt-2 overflow-x-auto border border-stone-200 bg-[#FBF9F5] p-3 text-xs leading-relaxed text-stone-800 whitespace-pre-wrap">
                          {prompt.promptText}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 11–17 */}
              <section className="space-y-6 border-t border-stone-300 pt-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="border border-stone-200 p-4">
                    <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                      11. Build Your Own System Capstone
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      {activeChapter.capstoneChallenge}
                    </p>
                  </div>
                  <div className="border border-stone-200 p-4">
                    <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                      12. Chapter Laboratory Exercises
                    </h3>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm text-stone-700">
                      {activeChapter.exercises.map((ex, i) => (
                        <li key={i}>{ex}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#0F2942]">
                    13–15. Maturity Assessment &amp; Key Takeaways
                  </h3>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {activeChapter.maturityBenchmark.map((mb) => (
                      <div key={mb.level} className="border border-stone-200 bg-[#FBF9F5] p-3 text-xs">
                        <p className="font-semibold text-[#0F2942]">{mb.level}</p>
                        <p className="mt-1 text-stone-700">{mb.descriptor}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-stone-700">
                    {activeChapter.keyTakeaways.map((kt, i) => (
                      <li key={i}>{kt}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-6 md:grid-cols-2 text-xs">
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#0F2942]">
                      16. References (APA 7th Edition)
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-stone-600">
                      {activeChapter.references.map((r, i) => (
                        <li key={i}>{r.citation}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#0F2942]">
                      17. Key Glossary Terms
                    </h3>
                    <dl className="mt-2 space-y-2">
                      {activeChapter.glossary.map((g) => (
                        <div key={g.term}>
                          <dt className="font-semibold text-[#1C1917]">{g.term}</dt>
                          <dd className="text-stone-600">{g.definition}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </section>

              {/* Chapter Pagination Footer */}
              <footer className="flex items-center justify-between border-t border-stone-300 pt-6">
                <button
                  type="button"
                  onClick={() =>
                    onSelectNode(activeChapter.chapterNumber === 0 ? 'front' : activeChapter.chapterNumber - 1)
                  }
                  className="inline-flex items-center gap-2 border border-stone-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:border-[#0F2942]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {activeChapter.chapterNumber === 0
                      ? 'Front Matter'
                      : `Chapter ${activeChapter.chapterNumber - 1}`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelectNode(activeChapter.chapterNumber === 10 ? 'back' : activeChapter.chapterNumber + 1)
                  }
                  className="inline-flex items-center gap-2 bg-[#0F2942] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#193d5f]"
                >
                  <span>
                    {activeChapter.chapterNumber === 10
                      ? 'Master Quick-Reference Index'
                      : `Chapter ${activeChapter.chapterNumber + 1}`}
                  </span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </footer>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
