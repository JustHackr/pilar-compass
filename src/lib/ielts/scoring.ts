import type { IeltsQuestion } from "@/data/ielts/types";

export type IeltsGiven = string | number | null | undefined;

export type IeltsScore = {
  correct: number;
  total: number;
  scorePercent: number;
  review: { id: string; correct: boolean }[];
};

export function normalizeIeltsText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function acceptedAnswers(question: IeltsQuestion): string[] {
  const raw = [String(question.answer), ...(question.accepted ?? [])];
  return raw.map(normalizeIeltsText);
}

export function gradeIeltsQuestion(question: IeltsQuestion, given: IeltsGiven): boolean {
  if (given === null || given === undefined || given === "") return false;
  if (question.type === "mcq") {
    return typeof given === "number" && given === question.answer;
  }
  if (typeof given !== "string" && typeof given !== "number") return false;
  const normalized = normalizeIeltsText(String(given));
  if (!normalized) return false;
  return acceptedAnswers(question).includes(normalized);
}

export function scoreIeltsSet(
  questions: IeltsQuestion[],
  answers: Record<string, IeltsGiven>,
): IeltsScore {
  const review = questions.map((q) => ({
    id: q.id,
    correct: gradeIeltsQuestion(q, answers[q.id]),
  }));
  const correct = review.filter((r) => r.correct).length;
  const total = questions.length;
  const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { correct, total, scorePercent, review };
}
