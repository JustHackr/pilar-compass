import { describe, expect, it } from "vitest";
import { gradeIeltsQuestion, scoreIeltsSet } from "./scoring";
import type { IeltsQuestion } from "@/data/ielts/types";

const mcq: IeltsQuestion = {
  id: "q-mcq",
  type: "mcq",
  stem: "Which option is correct?",
  choices: ["Alpha", "Beta", "Gamma"],
  answer: 1,
  explanationEn: "Beta matches the passage.",
  explanationId: "Beta sesuai dengan teks.",
};

const tfng: IeltsQuestion = {
  id: "q-tfng",
  type: "tfng",
  stem: "The city banned cars in 2010.",
  answer: "NOT GIVEN",
  explanationEn: "The year is never stated.",
  explanationId: "Tahun itu tidak disebutkan.",
};

const ynng: IeltsQuestion = {
  id: "q-ynng",
  type: "ynng",
  stem: "The writer supports the new policy.",
  answer: "YES",
  explanationEn: "The writer endorses the policy.",
  explanationId: "Penulis mendukung kebijakan itu.",
};

const completion: IeltsQuestion = {
  id: "q-gap",
  type: "completion",
  stem: "The first nursery opened in ____.",
  answer: "1998",
  accepted: ["1998", "nineteen ninety-eight"],
  explanationEn: "The passage dates the first nursery to 1998.",
  explanationId: "Teks menyebut pembibitan pertama pada 1998.",
};

describe("ielts scoring", () => {
  it("grades multiple-choice by option index", () => {
    expect(gradeIeltsQuestion(mcq, 1)).toBe(true);
    expect(gradeIeltsQuestion(mcq, 0)).toBe(false);
    expect(gradeIeltsQuestion(mcq, null)).toBe(false);
  });

  it("accepts True/False/Not Given labels case-insensitively", () => {
    expect(gradeIeltsQuestion(tfng, "not given")).toBe(true);
    expect(gradeIeltsQuestion(tfng, "NOT GIVEN")).toBe(true);
    expect(gradeIeltsQuestion(tfng, "FALSE")).toBe(false);
  });

  it("accepts Yes/No/Not Given labels", () => {
    expect(gradeIeltsQuestion(ynng, "yes")).toBe(true);
    expect(gradeIeltsQuestion(ynng, "NO")).toBe(false);
  });

  it("accepts completion variants after trimming punctuation", () => {
    expect(gradeIeltsQuestion(completion, " 1998. ")).toBe(true);
    expect(gradeIeltsQuestion(completion, "Nineteen Ninety-Eight")).toBe(true);
    expect(gradeIeltsQuestion(completion, "1999")).toBe(false);
  });

  it("scores a mixed set and reports unanswered items as wrong", () => {
    const result = scoreIeltsSet([mcq, tfng, completion], {
      "q-mcq": 1,
      "q-tfng": "NOT GIVEN",
    });
    expect(result.correct).toBe(2);
    expect(result.total).toBe(3);
    expect(result.scorePercent).toBe(67);
    expect(result.review.find((r) => r.id === "q-gap")?.correct).toBe(false);
  });
});
