import { describe, expect, it } from "vitest";
import {
  SAT_GUIDES,
  SAT_OFFICIAL_RESOURCES,
  SAT_PRACTICE_SETS,
  SAT_SECTIONS,
  guideById,
  guidesForSection,
  practiceById,
  practiceForSection,
  sectionById,
} from "./bank";
import { gradeSatQuestion } from "@/lib/sat/scoring";

const REQUIRED_GUIDE_IDS = [
  "rw-words-in-context",
  "rw-text-structure",
  "rw-cross-text",
  "rw-central-ideas",
  "rw-command-evidence",
  "rw-inferences",
  "rw-boundaries",
  "rw-form-structure",
  "rw-rhetorical-synthesis",
  "rw-transitions",
  "math-linear",
  "math-advanced",
  "math-data",
  "math-geometry",
  "overview-format",
  "overview-scoring",
  "overview-timing",
  "overview-desmos",
] as const;

const OFFICIAL_URLS = [
  "https://satsuite.collegeboard.org/sat/practice-preparation",
  "https://satsuitequestionbank.collegeboard.org/",
  "https://www.khanacademy.org/digital-sat",
  "https://www.desmos.com/calculator",
];

describe("sat catalog", () => {
  it("opens Reading & Writing, Math, and Test Overview", () => {
    expect(SAT_SECTIONS.map((s) => s.id)).toEqual([
      "reading-writing",
      "math",
      "overview",
    ]);
    for (const section of SAT_SECTIONS) {
      expect(sectionById(section.id)?.titleEn.length).toBeGreaterThan(3);
      expect(guidesForSection(section.id).length).toBeGreaterThan(0);
      expect(practiceForSection(section.id).length).toBeGreaterThan(0);
    }
  });

  it("covers every required Digital SAT strategy guide", () => {
    const ids = SAT_GUIDES.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of REQUIRED_GUIDE_IDS) {
      const guide = guideById(id);
      expect(guide, id).toBeTruthy();
      expect(guide!.bodyEn.length).toBeGreaterThanOrEqual(4);
      expect(guide!.bodyId.length).toBe(guide!.bodyEn.length);
      expect(guide!.bodyEn.join(" ").length).toBeGreaterThan(350);
    }
  });

  it("keeps unique practice ids and valid keys", () => {
    const ids = SAT_PRACTICE_SETS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(SAT_PRACTICE_SETS.length).toBeGreaterThanOrEqual(6);

    for (const set of SAT_PRACTICE_SETS) {
      expect(set.questions.length).toBeGreaterThanOrEqual(6);
      for (const q of set.questions) {
        expect(q.explanationEn.length).toBeGreaterThan(20);
        expect(q.explanationId.length).toBeGreaterThan(20);
        if (q.type === "mcq") {
          expect(q.choices).toHaveLength(4);
          expect(typeof q.answer).toBe("number");
          expect(gradeSatQuestion(q, q.answer)).toBe(true);
        } else {
          expect(q.type).toBe("spr");
          expect(typeof q.answer).toBe("string");
          expect(gradeSatQuestion(q, String(q.answer))).toBe(true);
        }
      }
    }
  });

  it("ships original Reading & Writing passages and Math items", () => {
    const rw = practiceForSection("reading-writing");
    expect(rw.length).toBeGreaterThanOrEqual(4);
    for (const set of rw) {
      expect(set.questions.every((q) => q.type === "mcq")).toBe(true);
      expect(set.questions.some((q) => (q.passage?.length ?? 0) > 80)).toBe(true);
    }

    const math = practiceForSection("math");
    expect(math.length).toBeGreaterThanOrEqual(4);
    expect(math.some((s) => s.questions.some((q) => q.type === "mcq"))).toBe(true);
    expect(math.some((s) => s.questions.some((q) => q.type === "spr"))).toBe(true);
  });

  it("links only the canonical official free Digital SAT resources", () => {
    expect(SAT_OFFICIAL_RESOURCES.map((r) => r.url)).toEqual(OFFICIAL_URLS);
    for (const resource of SAT_OFFICIAL_RESOURCES) {
      expect(resource.url.startsWith("https://")).toBe(true);
      expect(resource.titleEn.length).toBeGreaterThan(8);
      expect(resource.titleId.length).toBeGreaterThan(8);
    }
  });

  it("rejects unknown ids", () => {
    expect(sectionById("ielts")).toBeUndefined();
    expect(guideById("missing")).toBeUndefined();
    expect(practiceById("missing")).toBeUndefined();
  });
});
