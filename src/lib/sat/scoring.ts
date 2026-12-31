import type { SatQuestion } from "@/data/sat/types";

export type SatGiven = string | number | null | undefined;

export type SatScore = {
  correct: number;
  total: number;
  scorePercent: number;
  review: { id: string; correct: boolean }[];
};

export function normalizeSatSpr(value: string): string {
  const trimmed = value.trim().replace(/,/g, "").replace(/\s+/g, "");
  const fraction = trimmed.match(/^(-?\d+)\/(-?\d+)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    if (denominator !== 0) return String(numerator / denominator);
  }
  if (trimmed !== "" && Number.isFinite(Number(trimmed))) {
    return String(Number(trimmed));
  }
  return trimmed.toLowerCase();
}

function acceptedAnswers(question: SatQuestion): string[] {
  return [String(question.answer), ...(question.accepted ?? [])].map(normalizeSatSpr);
}

export function gradeSatQuestion(question: SatQuestion, given: SatGiven): boolean {
  if (given === null || given === undefined || given === "") return false;
  if (question.type === "mcq") {
    return typeof given === "number" && given === question.answer;
  }
  return acceptedAnswers(question).includes(normalizeSatSpr(String(given)));
}

export function scoreSatSet(
  questions: SatQuestion[],
  answers: Record<string, SatGiven>,
): SatScore {
  const review = questions.map((q) => ({
    id: q.id,
    correct: gradeSatQuestion(q, answers[q.id]),
  }));
  const correct = review.filter((r) => r.correct).length;
  const total = questions.length;
  const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { correct, total, scorePercent, review };
}
