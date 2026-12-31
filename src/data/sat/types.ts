export const SAT_SECTION_IDS = ["reading-writing", "math", "overview"] as const;

export type SatSectionId = (typeof SAT_SECTION_IDS)[number];

export type SatQuestionType = "mcq" | "spr";

export type SatSection = {
  id: SatSectionId;
  titleEn: string;
  titleId: string;
  ledeEn: string;
  ledeId: string;
};

export type SatGuide = {
  id: string;
  sectionId: SatSectionId;
  titleEn: string;
  titleId: string;
  summaryEn: string;
  summaryId: string;
  bodyEn: string[];
  bodyId: string[];
};

export type SatQuestion = {
  id: string;
  type: SatQuestionType;
  stem: string;
  passage?: string;
  choices?: string[];
  answer: string | number;
  accepted?: string[];
  explanationEn: string;
  explanationId: string;
};

export type SatPracticeSet = {
  id: string;
  sectionId: SatSectionId;
  titleEn: string;
  titleId: string;
  ledeEn: string;
  ledeId: string;
  questions: SatQuestion[];
};

export type SatOfficialResource = {
  id: string;
  url: string;
  titleEn: string;
  titleId: string;
  blurbEn: string;
  blurbId: string;
};

export function isSatSectionId(value: string): value is SatSectionId {
  return (SAT_SECTION_IDS as readonly string[]).includes(value);
}
