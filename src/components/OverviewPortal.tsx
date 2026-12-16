import React, { useState } from 'react';
import { ArrowRight, BookOpen, Download, FolderGit2, Layers, ShieldCheck } from 'lucide-react';
import type { AuthorWorkspacePayload } from '../types/book.ts';
import type { ActiveTab } from './TopNav.tsx';

interface OverviewPortalProps {
  bookMetadata: AuthorWorkspacePayload['bookMetadata'];
  tables: AuthorWorkspacePayload['tables'];
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenChapter: (chapterNumber: number) => void;
}

export const OverviewPortal: React.FC<OverviewPortalProps> = ({
  bookMetadata,
  tables,
  onNavigateTab,
  onOpenChapter,
}) => {
  const [selectedPartFilter, setSelectedPartFilter] = useState<'all' | 'part1' | 'part2'>('all');

  const filteredRoi = tables.fm0a.filter((_, index) => {
    if (selectedPartFilter === 'part1') return index <= 5;
    if (selectedPartFilter === 'part2') return index >= 6;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Monograph Hero */}
      <section className="border-b border-stone-300 pb-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
              {bookMetadata.seriesTitle || 'Zero-Cost Digital Office (Volume 1)'} · Unified Master Word (.docx)
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F2942] sm:text-5xl">
              {bookMetadata.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
              {bookMetadata.subtitle}
            </p>
            <p className="mt-3 text-sm font-medium text-stone-600">
              By <span className="text-[#1C1917]">{bookMetadata.author}</span> ·{' '}
              {bookMetadata.publisher} · {bookMetadata.totalBookPages}
            </p>
            <p className="mt-4 border-l-2 border-[#9A3412] pl-4 text-sm leading-relaxed text-stone-700">
              {bookMetadata.publisherPromise}
            </p>

            {/* Quick Operational Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('reader')}
                className="inline-flex items-center gap-2 bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#193d5f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Read Structured Book (Ch. 0–10)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('downloads')}
                className="inline-flex items-center gap-2 border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#0F2942] hover:text-[#0F2942] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Word (.docx) Book</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('starter-kit')}
                className="inline-flex items-center gap-2 border border-stone-300 bg-[#F3EFE8] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#0F2942] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore Starter Kit &amp; Scripts</span>
              </button>
            </div>
          </div>

          {/* Curatorial Edition Accession Panel */}
          <aside className="border border-stone-200 bg-white p-6 lg:col-span-4">
            <p className="border-b border-stone-200 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Edition Provenance &amp; Repository
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
                <dt className="text-stone-500">Unified Book</dt>
                <dd className="tabular-nums font-medium text-[#1C1917]">Single Word (.docx)</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
                <dt className="text-stone-500">Part I Chapters</dt>
                <dd className="tabular-nums font-medium text-[#1C1917]">Ch. 0–5 (Foundations)</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
                <dt className="text-stone-500">Part II Chapters</dt>
                <dd className="tabular-nums font-medium text-[#1C1917]">Ch. 6–10 (Enterprise)</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-stone-100 pb-2">
                <dt className="text-stone-500">Signed QR Passes</dt>
                <dd className="tabular-nums font-medium text-[#1C1917]">11 Chapter-Locked Tokens</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-stone-500">Access Payload</dt>
                <dd className="font-mono-code text-xs font-medium text-[#0F2942]">
                  {bookMetadata.qrPayload}
                </dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => onNavigateTab('access-card')}
              className="mt-5 flex w-full items-center justify-between border-t border-stone-200 pt-3 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:text-[#9A3412]"
            >
              <span>Inspect Companion Access Card FM.1</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </aside>
        </div>

        {/* Core Philosophy Manifesto */}
        <div className="mt-10 border-y border-stone-300 bg-[#F7F4EE] px-6 py-6">
          <div className="grid gap-6 md:grid-cols-3">
            {bookMetadata.manifestoQuotes.map((quote, idx) => (
              <blockquote
                key={idx}
                className="font-editorial text-lg italic leading-snug text-[#0F2942]"
              >
                &ldquo;{quote}&rdquo;
              </blockquote>
            ))}
          </div>
          <p className="mt-5 border-t border-stone-200 pt-4 text-sm leading-relaxed text-stone-700">
            <strong className="font-semibold text-[#1C1917]">Formal Definition: </strong>
            {bookMetadata.formalDefinition}
          </p>
        </div>
      </section>

      {/* Table FM.0 — Executive Quick-Start Bottleneck Selector */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Table FM.0 · Front Matter Navigation
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
              Executive Quick-Start Selector by Operational Bottleneck
            </h2>
          </div>
          <p className="text-xs text-stone-600">
            Select any institutional bottleneck to open its chapter architecture and Build Lab
          </p>
        </div>

        <div className="mt-4 overflow-x-auto border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE8] text-xs uppercase tracking-wider text-stone-600">
                <th className="px-4 py-3 font-semibold">Operational Bottleneck</th>
                <th className="px-4 py-3 font-semibold">Chapter</th>
                <th className="px-4 py-3 font-semibold">Production System Built</th>
                <th className="px-4 py-3 font-semibold">Deploy Time</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {tables.fm0.map((row, idx) => (
                <tr key={row.chapter} className="hover:bg-[#FBF9F5]">
                  <td className="px-4 py-3 font-medium text-[#1C1917]">{row.bottleneck}</td>
                  <td className="tabular-nums px-4 py-3 font-semibold text-[#0F2942]">{row.chapter}</td>
                  <td className="px-4 py-3 text-stone-700">{row.systemBuilt}</td>
                  <td className="tabular-nums px-4 py-3 text-stone-600">{row.timeToDeploy}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(idx)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#0F2942] underline-offset-4 hover:text-[#9A3412] hover:underline"
                    >
                      Open Ch. {idx}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table FM.0A — Executive ROI Portfolio Summary */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Table FM.0A · Global USD-Default Return on Investment
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
              Executive Return on Investment Benchmark (Chapters 0–10)
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedPartFilter('all')}
              className={`border px-3 py-1.5 font-medium ${
                selectedPartFilter === 'all'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
              }`}
            >
              All (Ch. 0–10)
            </button>
            <button
              type="button"
              onClick={() => setSelectedPartFilter('part1')}
              className={`border px-3 py-1.5 font-medium ${
                selectedPartFilter === 'part1'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
              }`}
            >
              Part I (Ch. 0–5)
            </button>
            <button
              type="button"
              onClick={() => setSelectedPartFilter('part2')}
              className={`border px-3 py-1.5 font-medium ${
                selectedPartFilter === 'part2'
                  ? 'border-[#0F2942] bg-[#0F2942] text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400'
              }`}
            >
              Part II (Ch. 6–10)
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-stone-600">{bookMetadata.roiBenchmarkNote}</p>

        <div className="mt-3 overflow-x-auto border border-stone-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE8] text-xs uppercase tracking-wider text-stone-600">
                <th className="px-4 py-3 font-semibold">Chapter</th>
                <th className="px-4 py-3 font-semibold">Case Study Institution</th>
                <th className="px-4 py-3 font-semibold">Manual Baseline</th>
                <th className="px-4 py-3 font-semibold">Post-AIT Cloud State</th>
                <th className="px-4 py-3 font-semibold">Documented Annual Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filteredRoi.map((item) => (
                <tr key={item.chapter} className="hover:bg-[#FBF9F5]">
                  <td className="tabular-nums px-4 py-3 font-semibold text-[#0F2942]">{item.chapter}</td>
                  <td className="px-4 py-3 font-medium text-[#1C1917]">{item.caseInstitution}</td>
                  <td className="tabular-nums px-4 py-3 text-stone-600">{item.baseline}</td>
                  <td className="tabular-nums px-4 py-3 font-medium text-[#14532D]">{item.afterAit}</td>
                  <td className="tabular-nums px-4 py-3 font-medium text-[#9A3412]">{item.savings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Two-Column Curatorial Reference: 12 Pillars (FM.2) & 5-Level Maturity Model (FM.3) */}
      <section className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="border border-stone-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            <Layers className="h-4 w-4 text-[#0F2942]" aria-hidden="true" />
            <span>Table FM.2 · Conceptual Architecture</span>
          </div>
          <h2 className="font-editorial mt-1 text-xl font-semibold text-[#0F2942]">
            Twelve Interconnected AIT Pillars
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {tables.fm2.map((p) => (
              <div key={p.number} className="border border-stone-200 bg-[#FBF9F5] p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  {p.number} · {p.group}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0F2942]">{p.pillar}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">{p.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-stone-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
            <ShieldCheck className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
            <span>Table FM.3 · Diagnostic Progression</span>
          </div>
          <h2 className="font-editorial mt-1 text-xl font-semibold text-[#0F2942]">
            Official 5-Level AIT Maturity Model
          </h2>
          <div className="mt-4 divide-y divide-stone-200 border-t border-stone-200">
            {tables.fm3.map((lvl) => (
              <div key={lvl.level} className="py-3">
                <p className="text-sm font-semibold text-[#0F2942]">{lvl.level}</p>
                <p className="mt-1 text-xs leading-relaxed text-stone-700">{lvl.characteristics}</p>
                <p className="mt-1 text-[11px] font-medium text-[#9A3412]">{lvl.controlPosture}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
