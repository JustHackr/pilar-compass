export const IELTS_SECTION_IDS = [
  "listening",
  "reading",
  "writing",
  "speaking",
  "foundations",
] as const;

export type IeltsSectionId = (typeof IELTS_SECTION_IDS)[number];

export type IeltsQuestionType = "mcq" | "tfng" | "ynng" | "short" | "completion";

export type IeltsSection = {
  id: IeltsSectionId;
  titleEn: string;
  titleId: string;
  ledeEn: string;
  ledeId: string;
};

export type IeltsGuide = {
  id: string;
  sectionId: IeltsSectionId;
  titleEn: string;
  titleId: string;
  summaryEn: string;
  summaryId: string;
  bodyEn: string[];
  bodyId: string[];
};

export type IeltsQuestion = {
  id: string;
  type: IeltsQuestionType;
  stem: string;
  choices?: string[];
  answer: string | number;
  accepted?: string[];
  explanationEn: string;
  explanationId: string;
};

export type IeltsWritingTask = {
  task: 1 | 2;
  prompt: string;
  outlineEn: string[];
  outlineId: string[];
  rubric: {
    criterionEn: string;
    criterionId: string;
    bandHintEn: string;
    bandHintId: string;
  }[];
};

export type IeltsSpeakingTask = {
  part: 1 | 2 | 3;
  prompts: { title: string; cue: string; followUps: string[] }[];
  tipsEn: string[];
  tipsId: string[];
};

export type IeltsPracticeSet = {
  id: string;
  sectionId: IeltsSectionId;
  kind: "quiz" | "writing" | "speaking";
  titleEn: string;
  titleId: string;
  ledeEn: string;
  ledeId: string;
  transcriptBased?: boolean;
  passage?: { title: string; body: string };
  transcript?: { title: string; body: string };
  questions?: IeltsQuestion[];
  writing?: IeltsWritingTask;
  speaking?: IeltsSpeakingTask;
};

export type IeltsOfficialResource = {
  id: string;
  url: string;
  titleEn: string;
  titleId: string;
  blurbEn: string;
  blurbId: string;
};

export function isIeltsSectionId(value: string): value is IeltsSectionId {
  return (IELTS_SECTION_IDS as readonly string[]).includes(value);
}
