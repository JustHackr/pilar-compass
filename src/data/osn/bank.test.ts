import { describe, expect, it } from "vitest";
import { OSN_PAPERS, OSN_SUBJECTS, papersForSubject, yearsForSubject } from "./bank";
import { loadOsnQuestions } from "@/lib/osn/loadQuestions";

describe("osn catalog", () => {
  it("has SD, SMP, and SMA fields from the archive", () => {
    const levels = new Set(OSN_SUBJECTS.map((s) => s.level));
    expect(levels).toEqual(new Set(["sd", "smp", "sma"]));
    expect(OSN_PAPERS.length).toBeGreaterThan(300);
  });

  it("lists SMA kimia papers newest year first", () => {
    const papers = papersForSubject("sma", "kimia");
    expect(papers.length).toBeGreaterThan(20);
    const years = papers.map((p) => p.year).filter((y): y is number => y != null);
    expect(years).toEqual([...years].sort((a, b) => b - a));
  });

  it("exposes year filters in descending order", () => {
    const years = yearsForSubject("sma", "kimia");
    expect(years[0]).toBeGreaterThan(years[years.length - 1]!);
  });

  it("loads extracted questions for an archive paper", () => {
    const paper = OSN_PAPERS.find((p) => p.questionCount > 10);
    expect(paper).toBeTruthy();
    const questions = loadOsnQuestions(paper!.id);
    expect(questions.length).toBeGreaterThan(10);
    expect(questions.some((q) => q.type === "pilgan" && q.choices.length >= 4)).toBe(true);
  });

  it("rejects unsafe paper ids", () => {
    expect(loadOsnQuestions("../secret")).toEqual([]);
    expect(loadOsnQuestions("")).toEqual([]);
  });
  it("includes ingested Klorofil Kimia/Fisika (757 Qs) and 18 TOKI Informatika papers", async () => {
    const { loadOsnQuestions } = await import("@/lib/osn/loadQuestions");
    const klorofil = OSN_PAPERS.filter((p) => p.id.startsWith("ks-"));
    const toki = OSN_PAPERS.filter((p) => p.id.startsWith("toki-"));
    expect(klorofil.length).toBe(46);
    expect(klorofil.reduce((s, p) => s + p.questionCount, 0)).toBe(757);
    expect(toki.length).toBe(18);
    expect(toki.reduce((s, p) => s + p.questionCount, 0)).toBeGreaterThanOrEqual(300);

    // Spot check loading JSON from public/osn/questions
    expect(loadOsnQuestions("ks-kim-osk-2024").length).toBeGreaterThan(10);
    expect(loadOsnQuestions("toki-osnk2025").length).toBeGreaterThan(10);
  });
});
