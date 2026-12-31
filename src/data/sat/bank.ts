import { SAT_GUIDES } from "./guides";
import { SAT_MATH_SETS } from "./math";
import { SAT_OVERVIEW_SETS } from "./overview";
import { SAT_RW_SETS } from "./reading-writing";
import { SAT_OFFICIAL_RESOURCES, SAT_SECTIONS } from "./catalog";
import type { SatGuide, SatPracticeSet, SatSection } from "./types";
import { isSatSectionId } from "./types";

export { SAT_GUIDES, SAT_OFFICIAL_RESOURCES, SAT_SECTIONS, isSatSectionId };
export type { SatGuide, SatPracticeSet, SatSection };

export const SAT_PRACTICE_SETS: SatPracticeSet[] = [
  ...SAT_RW_SETS,
  ...SAT_MATH_SETS,
  ...SAT_OVERVIEW_SETS,
];

export function sectionById(id: string): SatSection | undefined {
  return SAT_SECTIONS.find((s) => s.id === id);
}

export function guideById(id: string): SatGuide | undefined {
  return SAT_GUIDES.find((g) => g.id === id);
}

export function practiceById(id: string): SatPracticeSet | undefined {
  return SAT_PRACTICE_SETS.find((s) => s.id === id);
}

export function guidesForSection(sectionId: string): SatGuide[] {
  return SAT_GUIDES.filter((g) => g.sectionId === sectionId);
}

export function practiceForSection(sectionId: string): SatPracticeSet[] {
  return SAT_PRACTICE_SETS.filter((s) => s.sectionId === sectionId);
}
