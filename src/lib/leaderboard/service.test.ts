import { beforeEach, describe, expect, it } from "vitest";
import { questionsForSubject, skillById } from "@/data/tka/bank";
import { practiceById as ieltsById } from "@/data/ielts/bank";
import { practiceById as satById } from "@/data/sat/bank";
import {
  completeLesson,
  leaderboard,
  publicMe,
  saveOnboarding,
  submitIeltsPractice,
  submitOsnPaper,
  submitSatPractice,
  submitTryout,
} from "@/lib/tka/service";
import { mutateStore, parseDb, readStore, resetStoreForTests } from "@/lib/tka/store";
import { wibDateStr } from "@/lib/tka/wib";
import {
  BOARD_POINTS_IELTS,
  BOARD_POINTS_LESSON,
  BOARD_POINTS_OSN,
  BOARD_POINTS_SAT,
  BOARD_POINTS_STREAK,
  BOARD_POINTS_TRYOUT,
} from "./points";

function firstQuestionIdForSkill(skillId: string): string {
  const skill = skillById(skillId);
  if (!skill) throw new Error(`Missing skill ${skillId}`);
  const qs = questionsForSubject(skill.subjectId, skill.track ?? "12");
  if (!qs.length) throw new Error(`No questions for ${skillId}`);
  return qs[0].id;
}

async function onboard(email: string, track: "6" | "9" | "12") {
  const kelas =
    track === "6" ? "6-LEIDEN" : track === "9" ? "9-MANCHESTER" : "12-RIO-DE-JANEIRO";
  const saved = await saveOnboarding(email, {
    displayName: email.split("@")[0] ?? "Student",
    age: track === "6" ? 12 : track === "9" ? 15 : 17,
    tkaTrack: track,
    kelas,
    pilihanIds: track === "12" ? ["fisika", "kimia"] : [],
  });
  expect(saved.ok).toBe(true);
}

async function scoreOf(email: string): Promise<number> {
  const rows = await leaderboard("school");
  const me = await publicMe(email);
  const row = rows.find((r) => r.displayName === me.profile?.displayName);
  return row?.score ?? 0;
}

describe("cross-section leaderboard points", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("awards TKA lesson points and keeps a first-month unique award", async () => {
    const email = "ada.g12@pilar.sch.id";
    await onboard(email, "12");
    const qid = firstQuestionIdForSkill("spl");
    const first = await completeLesson({
      email,
      skillId: "spl",
      outcomes: { [qid]: "first_try" },
    });
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.boardPoints).toBe(BOARD_POINTS_LESSON);
    expect(first.gradeScalePercent).toBe(100);

    const again = await completeLesson({
      email,
      skillId: "spl",
      outcomes: { [qid]: "first_try" },
    });
    expect(again.ok).toBe(true);
    if (!again.ok) return;
    expect(again.boardPoints).toBe(0);
    expect(again.boardDuplicate).toBe(true);

    expect(await scoreOf(email)).toBe(BOARD_POINTS_LESSON + BOARD_POINTS_STREAK);
  });

  it("counts OSN, IELTS, and SAT completions on the same board", async () => {
    const email = "mira.g12@pilar.sch.id";
    await onboard(email, "12");

    const osn = await submitOsnPaper({
      email,
      paperId: "MTk2",
      durationSeconds: 30,
      answers: {},
    });
    expect(osn.ok).toBe(true);
    if (!osn.ok) return;
    expect(osn.boardPoints).toBe(BOARD_POINTS_OSN);

    const ieltsSet = ieltsById("foundations-collocations");
    expect(ieltsSet?.questions?.length).toBeGreaterThan(0);
    const ieltsAnswers = Object.fromEntries(
      (ieltsSet?.questions ?? []).map((q) => [q.id, q.answer]),
    );
    const ielts = await submitIeltsPractice({
      email,
      setId: "foundations-collocations",
      answers: ieltsAnswers,
    });
    expect(ielts.ok).toBe(true);
    if (!ielts.ok) return;
    expect(ielts.boardPoints).toBe(BOARD_POINTS_IELTS);
    expect(ielts.gradeScalePercent).toBe(100);

    const satSet = satById("math-algebra");
    const satAnswers = Object.fromEntries(
      (satSet?.questions ?? []).map((q) => [q.id, q.answer]),
    );
    const sat = await submitSatPractice({
      email,
      setId: "math-algebra",
      answers: satAnswers,
    });
    expect(sat.ok).toBe(true);
    if (!sat.ok) return;
    expect(sat.boardPoints).toBe(BOARD_POINTS_SAT);

    const duplicateSat = await submitSatPractice({
      email,
      setId: "math-algebra",
      answers: satAnswers,
    });
    expect(duplicateSat.ok).toBe(true);
    if (!duplicateSat.ok) return;
    expect(duplicateSat.boardPoints).toBe(0);

    expect(await scoreOf(email)).toBe(
      BOARD_POINTS_OSN + BOARD_POINTS_IELTS + BOARD_POINTS_SAT + BOARD_POINTS_STREAK,
    );
  });

  it("scales TKA and OSN points when a higher-grade student reviews lower-tier work", async () => {
    const g9 = "sari.g9@pilar.sch.id";
    const g12 = "bima.g12@pilar.sch.id";
    await onboard(g9, "9");
    await onboard(g12, "12");

    const g6qid = firstQuestionIdForSkill("bi6-tersurat");
    const g9Lesson = await completeLesson({
      email: g9,
      skillId: "bi6-tersurat",
      outcomes: { [g6qid]: "first_try" },
    });
    expect(g9Lesson.ok).toBe(true);
    if (!g9Lesson.ok) return;
    expect(g9Lesson.boardPoints).toBe(10);
    expect(g9Lesson.gradeScalePercent).toBe(50);

    const g12Sd = await completeLesson({
      email: g12,
      skillId: "bi6-tersurat",
      outcomes: { [g6qid]: "first_try" },
    });
    expect(g12Sd.ok).toBe(true);
    if (!g12Sd.ok) return;
    expect(g12Sd.boardPoints).toBe(5);
    expect(g12Sd.gradeScalePercent).toBe(25);

    const g9qid = firstQuestionIdForSkill("bi9-idepokok");
    const g12Smp = await completeLesson({
      email: g12,
      skillId: "bi9-idepokok",
      outcomes: { [g9qid]: "first_try" },
    });
    expect(g12Smp.ok).toBe(true);
    if (!g12Smp.ok) return;
    expect(g12Smp.boardPoints).toBe(10);
    expect(g12Smp.gradeScalePercent).toBe(50);

    const g12Own = await completeLesson({
      email: g12,
      skillId: "spl",
      outcomes: { [firstQuestionIdForSkill("spl")]: "first_try" },
    });
    expect(g12Own.ok).toBe(true);
    if (!g12Own.ok) return;
    expect(g12Own.boardPoints).toBe(BOARD_POINTS_LESSON);
    expect(g12Own.gradeScalePercent).toBe(100);

    const g9Own = await completeLesson({
      email: g9,
      skillId: "bi9-idepokok",
      outcomes: { [g9qid]: "first_try" },
    });
    expect(g9Own.ok).toBe(true);
    if (!g9Own.ok) return;
    expect(g9Own.boardPoints).toBe(BOARD_POINTS_LESSON);

    const g12SdPaper = await submitOsnPaper({
      email: g12,
      paperId: "MjQ5",
      durationSeconds: 20,
      answers: {},
    });
    expect(g12SdPaper.ok).toBe(true);
    if (!g12SdPaper.ok) return;
    expect(g12SdPaper.boardPoints).toBe(10);
    expect(g12SdPaper.gradeScalePercent).toBe(25);

    const g12SmpPaper = await submitOsnPaper({
      email: g12,
      paperId: "MjE1",
      durationSeconds: 20,
      answers: {},
    });
    expect(g12SmpPaper.ok).toBe(true);
    if (!g12SmpPaper.ok) return;
    expect(g12SmpPaper.boardPoints).toBe(20);
    expect(g12SmpPaper.gradeScalePercent).toBe(50);

    const g9SdTryout = await submitTryout({
      email: g9,
      packId: "g6-math-bundle",
      durationSeconds: 20,
      answers: {},
    });
    expect(g9SdTryout.ok).toBe(true);
    if (!g9SdTryout.ok) return;
    expect(g9SdTryout.boardPoints).toBe(BOARD_POINTS_TRYOUT / 2);
    expect(g9SdTryout.gradeScalePercent).toBe(50);
  });

  it("rejects lower-grade students opening higher-tier TKA work", async () => {
    const email = "putri.g6@pilar.sch.id";
    await onboard(email, "6");
    const blocked = await completeLesson({
      email,
      skillId: "spl",
      outcomes: { [firstQuestionIdForSkill("spl")]: "first_try" },
    });
    expect(blocked.ok).toBe(false);
  });

  it("preserves legacy monthly activity scores until new points are written", async () => {
    const email = "legacy.g12@pilar.sch.id";
    await onboard(email, "12");
    const today = wibDateStr();
    await mutateStore((db) => {
      db.daily.push({
        email,
        date: today,
        lessonsCompleted: 2,
        tryoutsSubmitted: 1,
        xpEarned: 80,
        streakCounted: true,
      });
    });

    expect(await scoreOf(email)).toBe(80);

    const ieltsSet = ieltsById("foundations-collocations");
    const ielts = await submitIeltsPractice({
      email,
      setId: "foundations-collocations",
      answers: Object.fromEntries((ieltsSet?.questions ?? []).map((q) => [q.id, q.answer])),
    });
    expect(ielts.ok).toBe(true);
    expect(await scoreOf(email)).toBe(80 + BOARD_POINTS_IELTS);

    const db = await readStore();
    const row = db.daily.find((d) => d.email === email && d.date === today);
    expect(row?.boardPoints).toBe(80 + BOARD_POINTS_IELTS);
    expect(row?.lessonsCompleted).toBe(2);
    expect(row?.xpEarned).toBe(80);
  });

  it("loads old store files that have no board award collection", () => {
    const db = parseDb({
      daily: [
        {
          email: "ada@pilar.sch.id",
          date: "2026-08-27",
          lessonsCompleted: 1,
          tryoutsSubmitted: 0,
          xpEarned: 35,
          streakCounted: true,
        },
      ],
    });
    expect(db.boardAwards).toEqual([]);
    expect(db.daily[0]?.lessonsCompleted).toBe(1);
  });
});
