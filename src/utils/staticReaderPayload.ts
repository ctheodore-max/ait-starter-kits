import { ALL_CHAPTERS } from '../data/allChapters.ts';
import { CHAPTER_ENHANCEMENTS } from '../data/bestsellerEnhancements.ts';
import { CURRENCY_PRESETS, IMPLEMENTATION_STEPS } from '../data/frontAndBackMatter.ts';
import type { ReaderUnlockedPayload } from '../types/book.ts';
import { buildStarterKitFiles, DEFAULT_CALIBRATION } from './starterKitBuilder.ts';

export function buildSingleChapterReaderPayload(
  chapterNum: number
): ReaderUnlockedPayload | null {
  const chapter = ALL_CHAPTERS.find((c) => c.chapterNumber === chapterNum);
  if (!chapter) return null;

  const chapterFiles = buildStarterKitFiles([chapter], DEFAULT_CALIBRATION).filter(
    (f) => f.chapterNumber === chapterNum
  );
  const enhancement = CHAPTER_ENHANCEMENTS[chapterNum] || null;
  const sanitizedEnhancement = enhancement
    ? {
        chapterNumber: enhancement.chapterNumber,
        openingStoryHook: enhancement.openingStoryHook,
        bestsellerGoldenRule: enhancement.bestsellerGoldenRule,
        quickWinChallenge: enhancement.quickWinChallenge,
        timeSavedMetric: enhancement.timeSavedMetric,
        beforeSnapshot: enhancement.beforeSnapshot,
        afterSnapshot: enhancement.afterSnapshot,
        complianceTrapTitle: enhancement.complianceTrapTitle,
        complianceTrapDetail: enhancement.complianceTrapDetail,
        complianceTrapFix: enhancement.complianceTrapFix,
        executiveFlowchart: enhancement.executiveFlowchart,
      }
    : null;

  return {
    chapterNumber: chapter.chapterNumber,
    part: chapter.part,
    title: chapter.title,
    subtitle: chapter.subtitle,
    sectorDomain: chapter.sectorDomain,
    caseStudyOrg: chapter.caseStudyOrg,
    idFormat: chapter.idFormat,
    triggerType: chapter.triggerType,
    driveRootFolder: chapter.driveRootFolder,
    workbookName: chapter.workbookName,
    docTemplateName: chapter.docTemplateName,
    starterKitFolder: chapter.starterKitFolder,
    scriptFilename: chapter.scriptFilename,
    files: chapterFiles,
    enhancement: sanitizedEnhancement,
    currencyPresets: CURRENCY_PRESETS,
    beginnerSteps: IMPLEMENTATION_STEPS,
  };
}
