import { tkaFetchInit } from "@/lib/tka/client";

export type BoardAwardPayload = {
  boardPoints?: number;
  boardDuplicate?: boolean;
  gradeScalePercent?: number;
};

export async function completeIeltsPractice(input: {
  setId: string;
  answers?: Record<string, string | number | null | undefined>;
  complete?: boolean;
}): Promise<BoardAwardPayload | null> {
  const res = await fetch(
    "/api/ielts/practice/complete",
    tkaFetchInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }),
  );
  if (!res.ok) return null;
  return (await res.json()) as BoardAwardPayload;
}

export async function completeSatPractice(input: {
  setId: string;
  answers: Record<string, string | number | null | undefined>;
}): Promise<BoardAwardPayload | null> {
  const res = await fetch(
    "/api/sat/practice/complete",
    tkaFetchInit({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }),
  );
  if (!res.ok) return null;
  return (await res.json()) as BoardAwardPayload;
}
