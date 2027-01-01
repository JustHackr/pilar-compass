import { describe, expect, it } from "vitest";
import {
  BOARD_POINTS_LESSON,
  BOARD_POINTS_OSN,
  BOARD_POINTS_TRYOUT,
  dailyBoardPoints,
  gradeScaleFactor,
  gradeScalePercent,
  scaleBoardPoints,
} from "./points";
import { monthlyActivityScore } from "@/lib/tka/scoring";

describe("gradeScaleFactor", () => {
  it("keeps full points at or above the student's tier", () => {
    expect(gradeScaleFactor("6", "6")).toBe(1);
    expect(gradeScaleFactor("6", "9")).toBe(1);
    expect(gradeScaleFactor("6", "12")).toBe(1);
    expect(gradeScaleFactor("9", "9")).toBe(1);
    expect(gradeScaleFactor("9", "12")).toBe(1);
    expect(gradeScaleFactor("12", "12")).toBe(1);
  });

  it("reduces points one tier down", () => {
    expect(gradeScaleFactor("9", "6")).toBe(0.5);
    expect(gradeScaleFactor("12", "9")).toBe(0.5);
    expect(gradeScalePercent("9", "6")).toBe(50);
    expect(gradeScalePercent("12", "9")).toBe(50);
  });

  it("reduces points further when two tiers down", () => {
    expect(gradeScaleFactor("12", "6")).toBe(0.25);
    expect(gradeScalePercent("12", "6")).toBe(25);
    expect(gradeScaleFactor("12", "6")).toBeLessThan(gradeScaleFactor("12", "9"));
  });

  it("keeps full points for non-grade-tiered sections", () => {
    expect(gradeScaleFactor("12", null)).toBe(1);
    expect(gradeScaleFactor("9", null)).toBe(1);
    expect(gradeScalePercent("6", null)).toBe(100);
  });
});

describe("scaleBoardPoints", () => {
  it("scales lesson and paper points for every student/content combination", () => {
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "9", "6")).toBe(10);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "12", "6")).toBe(5);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "12", "9")).toBe(10);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "6", "6")).toBe(20);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "9", "9")).toBe(20);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "12", "12")).toBe(20);
    expect(scaleBoardPoints(BOARD_POINTS_LESSON, "6", "12")).toBe(20);

    expect(scaleBoardPoints(BOARD_POINTS_TRYOUT, "9", "6")).toBe(20);
    expect(scaleBoardPoints(BOARD_POINTS_TRYOUT, "12", "6")).toBe(10);
    expect(scaleBoardPoints(BOARD_POINTS_TRYOUT, "12", "9")).toBe(20);
    expect(scaleBoardPoints(BOARD_POINTS_OSN, "12", "6")).toBe(10);
    expect(scaleBoardPoints(BOARD_POINTS_OSN, "12", null)).toBe(40);
  });
});

describe("dailyBoardPoints", () => {
  it("converts legacy TKA activity rows without dropping existing scores", () => {
    const legacy = {
      lessonsCompleted: 2,
      tryoutsSubmitted: 1,
      streakCounted: true,
    };
    expect(dailyBoardPoints(legacy)).toBe(monthlyActivityScore(legacy) * 20);
  });

  it("uses stored board points when the new field is present", () => {
    expect(
      dailyBoardPoints({
        lessonsCompleted: 9,
        tryoutsSubmitted: 9,
        streakCounted: true,
        boardPoints: 35,
      }),
    ).toBe(35);
  });
});
