import { describe, expect, it } from "vitest";
import {
  IELTS_GUIDES,
  IELTS_OFFICIAL_RESOURCES,
  IELTS_PRACTICE_SETS,
  IELTS_SECTIONS,
  guideById,
  guidesForSection,
  practiceById,
  practiceForSection,
  sectionById,
} from "./bank";
import { gradeIeltsQuestion } from "@/lib/ielts/scoring";

const REQUIRED_GUIDE_IDS = [
  "reading-tfng",
  "reading-ynng",
  "reading-matching-headings",
  "reading-matching-information",
  "reading-matching-sentence-endings",
  "reading-completion",
  "reading-mcq",
  "reading-short-answer",
  "listening-completion",
  "listening-maps",
  "listening-mcq",
  "listening-matching",
  "listening-section-4",
  "writing-task-1",
  "writing-task-2",
  "speaking-part-1",
  "speaking-part-2",
  "speaking-part-3",
  "speaking-discourse",
  "foundations-format",
  "foundations-bands",
  "foundations-grammar",
] as const;

const OFFICIAL_HOSTS = [
  "ielts.org",
  "www.ielts.org",
  "takeielts.britishcouncil.org",
  "ielts.idp.com",
  "www.cambridgeenglish.org",
];

describe("ielts catalog", () => {
  it("opens Listening, Reading, Writing, Speaking, and Foundations", () => {
    expect(IELTS_SECTIONS.map((s) => s.id)).toEqual([
      "listening",
      "reading",
      "writing",
      "speaking",
      "foundations",
    ]);
    for (const section of IELTS_SECTIONS) {
      expect(sectionById(section.id)?.titleEn.length).toBeGreaterThan(3);
      expect(guidesForSection(section.id).length).toBeGreaterThan(0);
      expect(practiceForSection(section.id).length).toBeGreaterThan(0);
    }
  });

  it("covers every required strategy guide with bilingual notes", () => {
    const ids = IELTS_GUIDES.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of REQUIRED_GUIDE_IDS) {
      const guide = guideById(id);
      expect(guide, id).toBeTruthy();
      expect(guide!.bodyEn.length).toBeGreaterThanOrEqual(4);
      expect(guide!.bodyId.length).toBe(guide!.bodyEn.length);
      expect(guide!.bodyEn.join(" ").length).toBeGreaterThan(400);
    }
  });

  it("keeps unique practice ids and valid quiz keys", () => {
    const ids = IELTS_PRACTICE_SETS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);

    const quizzes = IELTS_PRACTICE_SETS.filter((s) => s.kind === "quiz");
    expect(quizzes.length).toBeGreaterThanOrEqual(8);

    for (const set of quizzes) {
      expect(set.questions?.length ?? 0).toBeGreaterThanOrEqual(6);
      for (const q of set.questions ?? []) {
        expect(q.explanationEn.length).toBeGreaterThan(20);
        expect(q.explanationId.length).toBeGreaterThan(20);
        if (q.type === "mcq") {
          expect(q.choices?.length).toBeGreaterThanOrEqual(3);
          expect(typeof q.answer).toBe("number");
          expect(gradeIeltsQuestion(q, q.answer)).toBe(true);
        } else {
          expect(typeof q.answer).toBe("string");
          expect(gradeIeltsQuestion(q, String(q.answer))).toBe(true);
        }
      }
    }
  });

  it("ships original reading passages and transcript-based listening drills", () => {
    const reading = practiceForSection("reading");
    expect(reading.length).toBeGreaterThanOrEqual(3);
    for (const set of reading) {
      expect(set.passage?.body.length ?? 0).toBeGreaterThan(700);
      const types = new Set((set.questions ?? []).map((q) => q.type));
      expect(types.size).toBeGreaterThan(1);
    }
    const readingTypes = new Set(
      reading.flatMap((s) => (s.questions ?? []).map((q) => q.type)),
    );
    expect(readingTypes.has("tfng")).toBe(true);
    expect(readingTypes.has("ynng")).toBe(true);
    expect(readingTypes.has("mcq")).toBe(true);
    expect(readingTypes.has("completion")).toBe(true);

    const listening = practiceForSection("listening");
    expect(listening.length).toBeGreaterThanOrEqual(3);
    for (const set of listening) {
      expect(set.transcriptBased).toBe(true);
      expect(set.transcript?.body.length ?? 0).toBeGreaterThan(500);
    }
  });

  it("includes foundations drills plus writing and speaking self-check sets", () => {
    expect(practiceForSection("foundations").length).toBeGreaterThanOrEqual(4);

    const writing = practiceForSection("writing");
    expect(writing.some((s) => s.writing?.task === 1)).toBe(true);
    expect(writing.some((s) => s.writing?.task === 2)).toBe(true);
    for (const set of writing) {
      expect(set.kind).toBe("writing");
      expect(set.writing?.prompt.length ?? 0).toBeGreaterThan(80);
      expect(set.writing?.outlineEn.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(set.writing?.rubric.length ?? 0).toBeGreaterThanOrEqual(4);
    }

    const speaking = practiceForSection("speaking");
    expect(speaking.some((s) => s.speaking?.part === 1)).toBe(true);
    expect(speaking.some((s) => s.speaking?.part === 2)).toBe(true);
    expect(speaking.some((s) => s.speaking?.part === 3)).toBe(true);
    for (const set of speaking) {
      expect(set.kind).toBe("speaking");
      expect(set.speaking?.prompts.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(set.speaking?.tipsEn.length ?? 0).toBeGreaterThanOrEqual(3);
    }
  });

  it("links only canonical official free IELTS resources", () => {
    expect(IELTS_OFFICIAL_RESOURCES.length).toBeGreaterThanOrEqual(4);
    for (const resource of IELTS_OFFICIAL_RESOURCES) {
      const url = new URL(resource.url);
      expect(url.protocol).toBe("https:");
      expect(OFFICIAL_HOSTS).toContain(url.hostname);
      expect(resource.titleEn.length).toBeGreaterThan(8);
      expect(resource.titleId.length).toBeGreaterThan(8);
    }
    const hrefs = IELTS_OFFICIAL_RESOURCES.map((r) => r.url);
    expect(hrefs).toContain(
      "https://ielts.org/take-a-test/preparation-resources/sample-test-questions",
    );
    expect(hrefs).toContain(
      "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests",
    );
    expect(hrefs).toContain("https://ielts.idp.com/prepare");
  });

  it("rejects unknown ids", () => {
    expect(sectionById("sat")).toBeUndefined();
    expect(guideById("missing")).toBeUndefined();
    expect(practiceById("missing")).toBeUndefined();
  });
});
