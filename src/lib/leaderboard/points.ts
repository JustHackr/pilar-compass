import type { TkaTrack } from "@/lib/tka/grade";
import { monthlyActivityScore } from "@/lib/tka/scoring";

export const BOARD_POINTS_LESSON = 20;
export const BOARD_POINTS_TRYOUT = 40;
export const BOARD_POINTS_OSN = 40;
export const BOARD_POINTS_IELTS = 20;
export const BOARD_POINTS_SAT = 20;
export const BOARD_POINTS_STREAK = 10;
export const LEGACY_ACTIVITY_UNIT = 20;

const TRACK_RANK: Record<TkaTrack, number> = { "6": 6, "9": 9, "12": 12 };

export type BoardAward = {
  email: string;
  month: string;
  activityKey: string;
  points: number;
  awardedAt: string;
};

export function gradeScaleFactor(
  studentTrack: TkaTrack,
  contentTrack: TkaTrack | null,
): number {
  if (!contentTrack) return 1;
  const gapTiers =
    (TRACK_RANK[studentTrack] - TRACK_RANK[contentTrack]) / 3;
  if (gapTiers <= 0) return 1;
  if (gapTiers === 1) return 0.5;
  return 0.25;
}

export function gradeScalePercent(
  studentTrack: TkaTrack,
  contentTrack: TkaTrack | null,
): number {
  return Math.round(gradeScaleFactor(studentTrack, contentTrack) * 100);
}

export function scaleBoardPoints(
  basePoints: number,
  studentTrack: TkaTrack,
  contentTrack: TkaTrack | null,
): number {
  return Math.round(basePoints * gradeScaleFactor(studentTrack, contentTrack));
}

export function dailyBoardPoints(row: {
  lessonsCompleted: number;
  tryoutsSubmitted: number;
  streakCounted: boolean;
  boardPoints?: number;
}): number {
  if (typeof row.boardPoints === "number") return row.boardPoints;
  return monthlyActivityScore(row) * LEGACY_ACTIVITY_UNIT;
}

export function monthKeyFromDate(date: string): string {
  return date.slice(0, 7);
}
