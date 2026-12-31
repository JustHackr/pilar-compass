import { describe, expect, it } from "vitest";
import { gradeSatQuestion, scoreSatSet } from "./scoring";
import type { SatQuestion } from "@/data/sat/types";

const mcq: SatQuestion = {
  id: "sat-mcq",
  type: "mcq",
  stem: "Which choice is correct?",
  choices: ["2", "4", "6", "8"],
  answer: 1,
  explanationEn: "4 is the solution.",
  explanationId: "4 adalah penyelesaiannya.",
};

const spr: SatQuestion = {
  id: "sat-spr",
  type: "spr",
  stem: "What is 3/2 as a decimal?",
  answer: "1.5",
  accepted: ["1.5", "3/2", "1.50"],
  explanationEn: "3 divided by 2 is 1.5.",
  explanationId: "3 dibagi 2 sama dengan 1,5.",
};

describe("sat scoring", () => {
  it("grades multiple-choice by option index", () => {
    expect(gradeSatQuestion(mcq, 1)).toBe(true);
    expect(gradeSatQuestion(mcq, 0)).toBe(false);
    expect(gradeSatQuestion(mcq, null)).toBe(false);
  });

  it("accepts student-produced numeric variants", () => {
    expect(gradeSatQuestion(spr, "1.5")).toBe(true);
    expect(gradeSatQuestion(spr, "3/2")).toBe(true);
    expect(gradeSatQuestion(spr, " 1.50 ")).toBe(true);
    expect(gradeSatQuestion(spr, "2")).toBe(false);
  });

  it("scores a mixed set and treats blanks as wrong", () => {
    const result = scoreSatSet([mcq, spr], { "sat-mcq": 1 });
    expect(result.correct).toBe(1);
    expect(result.total).toBe(2);
    expect(result.scorePercent).toBe(50);
  });
});
