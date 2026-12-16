import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  Clock,
  Download,
  FileSpreadsheet,
  HelpCircle,
  Loader2,
  RotateCcw,
  Square,
} from 'lucide-react';
import type { AuthorWorkspacePayload } from '../types/book.ts';
import { downloadBlobOrBytes } from '../utils/clientHelpers.ts';

const STORAGE_KEY = 'ait_implementation_checklist_v1';
const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

interface ImplementationGuideProps {
  steps: AuthorWorkspacePayload['implementationSteps'];
  quickConcepts: AuthorWorkspacePayload['beginnerQuickConcepts'];
  safeguards: AuthorWorkspacePayload['tables']['bm5'];
  authToken: string;
}

export const ImplementationGuide: React.FC<ImplementationGuideProps> = ({
  steps,
  quickConcepts,
  safeguards,
  authToken,
}) => {
  const [isBuildingDocx, setIsBuildingDocx] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedItems));
    } catch {
      // Storage unavailable
    }
  }, [completedItems]);

  const totalCheckboxes = steps.reduce((sum, s) => sum + s.checklistItems.length, 0);
  const completedCount = Object.values(completedItems).filter(Boolean).length;
  const percentComplete = totalCheckboxes
    ? Math.round((completedCount / totalCheckboxes) * 100)
    : 0;

  const toggleItem = (key: string) => {
    setCompletedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetProgress = () => {
    setCompletedItems({});
  };

  const exportWordImplementationGuide = async () => {
    setIsBuildingDocx(true);
    setErrorMsg(null);
    try {
      const resp = await fetch('/api/author/docx', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ scope: 'complete' }),
      });
      if (!resp.ok) {
        throw new Error('Unable to generate unified Word (.docx) handbook.');
      }
      const blob = await resp.blob();
      downloadBlobOrBytes(
        blob,
        'AIT_Complete_Handbook_Ch0_to_Ch10_With_QR.docx',
        DOCX_MIME
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to export Word book.');
    } finally {
      setIsBuildingDocx(false);
    }
  };

  const exportImplementationPlaybook = () => {
    const lines = [
      '# AIT Companion Starter Kit — Beginner Step-by-Step User Implementation Guide',
      '',
      ...steps.flatMap((s) => [
        `## ${s.stepNumber}: ${s.title} (${s.phase}${s.estimatedMinutes ? ` · ${s.estimatedMinutes}` : ''})`,
        `CRITICAL RULE: ${s.criticalRule}`,
        s.beginnerWhyItMatters ? `Why This Matters: ${s.beginnerWhyItMatters}` : s.description,
        ...s.checklistItems.map((c, idx) => {
          const checked = completedItems[`${s.id}-${idx}`] ? 'x' : ' ';
          return `- [${checked}] ${c}`;
        }),
        s.whatSuccessLooksLike ? `What Success Looks Like: ${s.whatSuccessLooksLike}` : '',
        `If Something Goes Wrong: ${s.troubleshootingTip}`,
        '',
      ]),
      '## Table BM.5 Permanent Safeguards',
      ...safeguards.map((g) => `- ${g.safeguard}: ${g.failurePrevented}`),
    ];
    downloadBlobOrBytes(
      lines.join('\n'),
      'AIT_User_Implementation_Playbook.md',
      'text/markdown;charset=utf-8'
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-stone-300 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A3412]">
            Beginner-First Zero-Coding Deployment Playbook (~30 Minutes Total)
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-semibold text-[#0F2942] sm:text-4xl">
            Step-by-Step Starter Kit Implementation Guide
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700">
            Written for complete beginners with zero programming experience. Follow these seven plain-English stages in exact order so your readers and office team enjoy a smooth, error-free launch across Google Drive, Forms, Sheets, Docs AutoCrat, Apps Script, and Gemini.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={exportWordImplementationGuide}
            disabled={isBuildingDocx}
            className="inline-flex items-center gap-2 bg-[#0F2942] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#193d5f] disabled:opacity-60"
          >
            {isBuildingDocx ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Download Unified Book (Word .docx)</span>
          </button>
          <button
            type="button"
            onClick={exportImplementationPlaybook}
            className="inline-flex items-center gap-2 border border-[#0F2942] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F2942] hover:bg-[#F3EFE8]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Playbook (.md)</span>
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex items-center gap-1.5 border border-stone-300 bg-white px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-700 hover:border-[#0F2942]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div role="alert" className="mt-4 border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-900">
          {errorMsg}
        </div>
      )}

      {/* Before You Start: Zero-Coding Quick Answers */}
      <section aria-label="Before you start quick answers" className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Before You Start · Zero-Coding Quick Answers
        </p>
        <div className="mt-2.5 grid gap-4 md:grid-cols-3">
          {quickConcepts.map((concept) => (
            <div
              key={concept.label}
              className="border border-stone-300 border-t-2 border-t-[#0F2942] bg-[#FBF9F5] p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
                <span className="tabular-nums text-[11px] font-semibold uppercase tracking-wider text-[#0F2942]">
                  {concept.timeRequired}
                </span>
              </div>
              <h2 className="mt-2 text-sm font-semibold text-[#0F2942]">{concept.label}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
                {concept.plainEnglish}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Readiness Progress Bar */}
      <div className="mt-6 border border-stone-200 bg-white p-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-wider">
          <span className="font-semibold text-[#0F2942]">
            Interactive Beginner Setup Checklist Progress
          </span>
          <span className="tabular-nums font-semibold text-[#9A3412]">
            {completedCount} of {totalCheckboxes} Tasks Verified ({percentComplete}%)
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full bg-stone-200">
          <div
            className="h-2 bg-[#0F2942] transition-all duration-300"
            style={{ width: `${percentComplete}%` }}
          />
        </div>
      </div>

      {/* Step-by-Step Cards */}
      <div className="mt-8 space-y-6">
        {steps.map((step) => (
          <section key={step.id} className="border border-stone-300 bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
                  {step.stepNumber} · {step.phase}
                </p>
                <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
                  {step.title}
                </h2>
              </div>
              {step.estimatedMinutes && (
                <span className="tabular-nums inline-flex items-center gap-1.5 border border-stone-200 bg-[#FBF9F5] px-2.5 py-1 text-xs font-semibold text-[#0F2942]">
                  <Clock className="h-3.5 w-3.5 text-[#9A3412]" aria-hidden="true" />
                  <span>{step.estimatedMinutes}</span>
                </span>
              )}
            </div>

            <p className="mt-3 border-y border-stone-200 bg-[#F3EFE8] px-4 py-2.5 text-xs font-semibold text-[#0F2942]">
              {step.criticalRule}
            </p>

            {step.beginnerWhyItMatters && (
              <div className="mt-3 border border-stone-200 bg-[#FBF9F5] p-3.5 text-xs leading-relaxed text-stone-700">
                <strong className="uppercase tracking-wider text-[#0F2942]">
                  Why This Matters:{' '}
                </strong>
                {step.beginnerWhyItMatters}
              </div>
            )}

            <p className="mt-3 text-sm leading-relaxed text-stone-700">{step.description}</p>

            <ul className="mt-4 space-y-2.5">
              {step.checklistItems.map((item, idx) => {
                const key = `${step.id}-${idx}`;
                const checked = !!completedItems[key];
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => toggleItem(key)}
                      className={`flex w-full items-start gap-3 border p-3 text-left text-sm transition-colors ${
                        checked
                          ? 'border-stone-300 bg-[#FBF9F5] text-stone-500 line-through'
                          : 'border-stone-200 bg-white text-[#1C1917] hover:border-[#0F2942]'
                      }`}
                      aria-pressed={checked}
                    >
                      {checked ? (
                        <CheckSquare
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="mt-0.5 h-4 w-4 shrink-0 text-stone-400"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        <strong className="tabular-nums text-xs uppercase tracking-wider text-[#0F2942]">
                          Click {idx + 1}:{' '}
                        </strong>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {step.whatSuccessLooksLike && (
                <div className="border border-stone-200 bg-[#F0FDF4] p-3 text-xs leading-relaxed text-stone-800">
                  <div className="flex items-center gap-1.5 font-semibold text-[#14532D]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>What Success Looks Like</span>
                  </div>
                  <p className="mt-1">{step.whatSuccessLooksLike}</p>
                </div>
              )}
              <div className="border border-stone-200 bg-[#FFF7ED] p-3 text-xs leading-relaxed text-stone-800">
                <p className="font-semibold text-[#9A3412]">If Something Goes Wrong</p>
                <p className="mt-1">{step.troubleshootingTip}</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Author / Trainer Publishing Playbook */}
      <section className="mt-10 border border-stone-300 border-t-2 border-t-[#9A3412] bg-white p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A3412]">
          For Authors &amp; Publishers · Print &amp; Digital Handbook Launch Playbook
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2942]">
          How Your Chapter-Locked QR System Protects Your Handbook Editions
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">
          Every chapter QR code inside your printed paperback or digital handbook points only to that chapter&apos;s isolated route (<span className="font-mono-code">/kit/ch00–ch10</span> or signed <span className="font-mono-code">/?k=c0....</span>), ensuring readers access that chapter&apos;s exact Starter Kit with zero cross-chapter clutter.
        </p>

        <ol className="mt-4 grid gap-4 md:grid-cols-4">
          {[
            {
              step: 'Step 1',
              title: 'Set Secrets Before Print',
              detail:
                'Add QR_SIGNING_SECRET and AUTHOR_ADMIN_PASSCODE in AI Studio Secrets so all 11 chapter QR signatures remain permanent across updates.',
            },
            {
              step: 'Step 2',
              title: 'Export Unified Word Book',
              detail:
                'Use Downloads or Access Card FM.1 to download AIT_Complete_Handbook_2027_Edition.docx—already merging the academic monograph, Beginner Playbook, and chapter QR codes.',
            },
            {
              step: 'Step 3',
              title: 'Turn On Public Share',
              detail:
                'Publish / Share your portal app so print and digital handbook readers can scan their phones at any chapter.',
            },
            {
              step: 'Step 4',
              title: 'Verify Single-Chapter Lock',
              detail:
                'Scan Chapter 0 in a signed-out browser: it unlocks ONLY Chapter 0’s Starter Kit with zero links to Chapters 1–10 or book downloads.',
            },
          ].map((item) => (
            <li
              key={item.step}
              className="border border-stone-200 bg-[#FBF9F5] p-4 text-xs leading-relaxed text-stone-700"
            >
              <p className="font-semibold uppercase tracking-wider text-[#9A3412]">{item.step}</p>
              <p className="mt-1 text-sm font-semibold text-[#0F2942]">{item.title}</p>
              <p className="mt-1.5">{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Table BM.5 Permanent Operational Safeguards */}
      <section className="mt-10 border border-stone-300 bg-[#F3EFE8] p-6">
        <h2 className="font-editorial text-xl font-semibold text-[#0F2942]">
          Four Permanent Production Safeguards (Table BM.5)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {safeguards.map((s) => (
            <div key={s.safeguard} className="border border-stone-200 bg-white p-4">
              <p className="text-sm font-semibold text-[#0F2942]">{s.safeguard}</p>
              <p className="mt-1 text-xs leading-relaxed text-stone-700">{s.failurePrevented}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
