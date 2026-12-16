import { CHAPTERS_PART_1 } from './chaptersPart1.ts';
import { CHAPTERS_PART_2 } from './chaptersPart2.ts';
import type { ChapterData } from '../types/book.ts';

export const ALL_CHAPTERS: ChapterData[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];
