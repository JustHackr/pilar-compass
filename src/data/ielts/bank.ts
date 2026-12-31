import { IELTS_FOUNDATION_SETS } from "./foundations";
import { IELTS_GUIDES } from "./guides";
import { IELTS_LISTENING_SETS } from "./listening";
import { IELTS_READING_SETS } from "./reading";
import { IELTS_SPEAKING_SETS } from "./speaking";
import { IELTS_WRITING_SETS } from "./writing";
import { IELTS_OFFICIAL_RESOURCES, IELTS_SECTIONS } from "./catalog";
import type { IeltsGuide, IeltsPracticeSet, IeltsSection } from "./types";
import { isIeltsSectionId } from "./types";

export { IELTS_GUIDES, IELTS_OFFICIAL_RESOURCES, IELTS_SECTIONS, isIeltsSectionId };
export type { IeltsGuide, IeltsPracticeSet, IeltsSection };

export const IELTS_PRACTICE_SETS: IeltsPracticeSet[] = [
  ...IELTS_LISTENING_SETS,
  ...IELTS_READING_SETS,
  ...IELTS_WRITING_SETS,
  ...IELTS_SPEAKING_SETS,
  ...IELTS_FOUNDATION_SETS,
];

export function sectionById(id: string): IeltsSection | undefined {
  return IELTS_SECTIONS.find((s) => s.id === id);
}

export function guideById(id: string): IeltsGuide | undefined {
  return IELTS_GUIDES.find((g) => g.id === id);
}

export function practiceById(id: string): IeltsPracticeSet | undefined {
  return IELTS_PRACTICE_SETS.find((s) => s.id === id);
}

export function guidesForSection(sectionId: string): IeltsGuide[] {
  return IELTS_GUIDES.filter((g) => g.sectionId === sectionId);
}

export function practiceForSection(sectionId: string): IeltsPracticeSet[] {
  return IELTS_PRACTICE_SETS.filter((s) => s.sectionId === sectionId);
}
