import { beforeEach, describe, expect, it } from "vitest";
import { questionsForSubject, skillById } from "@/data/tka/bank";
import { DEMO_STUDENT_EMAIL } from "./demo";
import {
  completeLesson,
  leaderboard,
  MAX_DISPLAY_NAME_LENGTH,
  publicMe,
  restoreStudentSnapshot,
  saveOnboarding,
} from "./service";
import { XP_FIRST_TRY, XP_LESSON_BONUS } from "./scoring";
import { mutateStore, resetStoreForTests } from "./store";
import { wibDateStr } from "./wib";

function firstQuestionIdForSkill(skillId: string): string {
  const skill = skillById(skillId);
  if (!skill) throw new Error(`Missing skill ${skillId}`);
  const qs = questionsForSubject(skill.subjectId, skill.track ?? "12");
  if (!qs.length) throw new Error(`No questions for ${skillId}`);
  return qs[0].id;
}

describe("leaderboard", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("lists a real student after they finish a lesson with valid question outcomes", async () => {
    const email = "ada@pilar.sch.id";
    const saved = await saveOnboarding(email, {
      displayName: "Ada",
      age: 17,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
    });
    expect(saved.ok).toBe(true);

    const qid = firstQuestionIdForSkill("spl");
    const done = await completeLesson({
      email,
      skillId: "spl",
      xp: 99999, // client-supplied XP must be ignored (S2)
      outcomes: { [qid]: "first_try" },
    });
    expect(done.ok).toBe(true);
    if (!done.ok) return;
    expect(done.xp).toBe(XP_FIRST_TRY + XP_LESSON_BONUS);

    const rows = await leaderboard("school");
    const ada = rows.find((r) => r.displayName === "Ada");
    expect(ada).toBeTruthy();
    expect(ada?.score).toBeGreaterThan(0);
    expect(ada?.streakCount).toBeGreaterThan(0);
  });

  it("hides demo roster names and Quasarian Insanity", async () => {
    const today = wibDateStr();
    await mutateStore((db) => {
      const extra = db.profiles[DEMO_STUDENT_EMAIL];
      if (extra) extra.streakCount = 12;
      db.daily.push({
        email: DEMO_STUDENT_EMAIL,
        date: today,
        lessonsCompleted: 9,
        tryoutsSubmitted: 3,
        xpEarned: 200,
        streakCounted: true,
      });
      db.profiles["quasarian.insanity@pilar.sch.id"] = {
        email: "quasarian.insanity@pilar.sch.id",
        displayName: "Quasarian Insanity",
        age: 18,
        tkaTrack: "12",
        kelas: "12-RIO-DE-JANEIRO",
        pilihanIds: ["fisika", "kimia"],
        onboardingCompletedAt: "2026-08-01T00:00:00.000Z",
        streakCount: 9,
        streakLastDate: today,
      };
    });

    const rows = await leaderboard("school");
    expect(rows.map((r) => r.displayName)).not.toContain("Rina Rio De Janeiro");
    expect(rows.map((r) => r.displayName)).not.toContain("Quasarian Insanity");
    expect(rows.map((r) => r.displayName)).not.toContain("Pilar Admin");
  });
});

describe("completeLesson security (S2)", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("rejects fabricated question IDs and requires server-side onboarding", async () => {
    const email = "ada@pilar.sch.id";
    const noProfile = await completeLesson({
      email,
      skillId: "spl",
      xp: 500,
      outcomes: { [firstQuestionIdForSkill("spl")]: "first_try" },
    });
    expect(noProfile.ok).toBe(false);

    await saveOnboarding(email, {
      displayName: "Ada",
      age: 17,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
    });

    const fakeIds = await completeLesson({
      email,
      skillId: "spl",
      xp: 500,
      outcomes: { "fake-q-1": "first_try" },
    });
    expect(fakeIds.ok).toBe(false);
  });
});

describe("saveOnboarding", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("updates an existing profile and keeps the streak", async () => {
    await mutateStore((db) => {
      const row = db.profiles[DEMO_STUDENT_EMAIL];
      if (row) {
        row.streakCount = 7;
        row.streakLastDate = "2026-08-26";
      }
    });

    const result = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Corrected",
      age: 17,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["biologi", "ekonomi"],
    });

    expect(result.ok).toBe(true);
    const me = await publicMe(DEMO_STUDENT_EMAIL);
    expect(me.profile?.displayName).toBe("Rina Corrected");
    expect(me.profile?.pilihanIds).toEqual(["biologi", "ekonomi"]);
    expect(me.profile?.streakCount).toBe(7);
    expect(me.profile?.streakLastDate).toBe("2026-08-26");
  });

  it("rejects display names exceeding MAX_DISPLAY_NAME_LENGTH (S5)", async () => {
    const tooLong = "A".repeat(MAX_DISPLAY_NAME_LENGTH + 1);
    const res = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: tooLong,
      age: 17,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
    });
    expect(res.ok).toBe(false);
  });

  it("lets a student move class and change electives", async () => {
    const result = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Rio De Janeiro",
      age: 17,
      tkaTrack: "12",
      kelas: "12-ROTTERDAM",
      pilihanIds: ["biologi", "ekonomi"],
    });
    expect(result.ok).toBe(true);
    const me = await publicMe(DEMO_STUDENT_EMAIL);
    expect(me.profile?.kelas).toBe("12-ROTTERDAM");
    expect(me.profile?.pilihanIds).toEqual(["biologi", "ekonomi"]);
  });

  it("stores a photo and keeps it when the name is edited later", async () => {
    const photo = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD";
    const first = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Rio De Janeiro",
      age: 18,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
      avatarDataUrl: photo,
    });
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(first.profile.avatarDataUrl).toBe(photo);

    const second = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Edited",
      age: 18,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
    });
    expect(second.ok).toBe(true);
    const me = await publicMe(DEMO_STUDENT_EMAIL);
    expect(me.profile?.displayName).toBe("Rina Edited");
    expect(me.profile?.avatarDataUrl).toBe(photo);
  });

  it("rejects a non-image avatar and can clear a saved photo", async () => {
    const photo = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD";
    await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Rio De Janeiro",
      age: 18,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
      avatarDataUrl: photo,
    });

    const bad = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Rio De Janeiro",
      age: 18,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
      avatarDataUrl: "javascript:alert(1)",
    });
    expect(bad.ok).toBe(false);

    const cleared = await saveOnboarding(DEMO_STUDENT_EMAIL, {
      displayName: "Rina Rio De Janeiro",
      age: 18,
      tkaTrack: "12",
      kelas: "12-RIO-DE-JANEIRO",
      pilihanIds: ["fisika", "kimia"],
      avatarDataUrl: null,
    });
    expect(cleared.ok).toBe(true);
    const me = await publicMe(DEMO_STUDENT_EMAIL);
    expect(me.profile?.avatarDataUrl ?? null).toBeNull();
  });
});

describe("restoreStudentSnapshot security (S2 & S3)", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("restores validated profile only and never trusts client-supplied XP, streaks, or mastery", async () => {
    const email = "ada@pilar.sch.id";
    const res = await restoreStudentSnapshot(email, {
      email,
      profile: {
        email,
        displayName: "Ada",
        age: 17,
        tkaTrack: "12",
        kelas: "12-RIO-DE-JANEIRO",
        pilihanIds: ["fisika", "kimia"],
        onboardingCompletedAt: "2026-08-21T00:00:00.000Z",
        streakCount: 99,
        streakLastDate: "2026-08-27",
      },
      today: {
        lessonsCompleted: 10,
        tryoutsSubmitted: 5,
        xpEarned: 9999,
        streakCounted: true,
      },
      monthXp: 9999,
      monthScore: 999,
      mastery: [
        {
          email,
          skillId: "spl",
          status: "mastered",
          updatedAt: "2026-08-27T01:00:00.000Z",
        },
      ],
    });
    expect(res.ok).toBe(true);

    const me = await publicMe(email);
    expect(me.profile?.displayName).toBe("Ada");
    expect(me.profile?.streakCount).toBe(0);
    expect(me.today.xpEarned).toBe(0);
    expect(me.mastery).toHaveLength(0);
  });

  it("rejects malicious avatarDataUrl during snapshot restore (S3)", async () => {
    const email = "ada2@pilar.sch.id";
    const res = await restoreStudentSnapshot(email, {
      email,
      profile: {
        email,
        displayName: "Ada Two",
        age: 17,
        tkaTrack: "12",
        kelas: "12-RIO-DE-JANEIRO",
        pilihanIds: ["fisika", "kimia"],
        avatarDataUrl: "javascript:alert(1)",
        onboardingCompletedAt: "2026-08-21T00:00:00.000Z",
        streakCount: 0,
        streakLastDate: null,
      },
      today: { lessonsCompleted: 0, tryoutsSubmitted: 0, xpEarned: 0, streakCounted: false },
      monthXp: 0,
      monthScore: 0,
      mastery: [],
    });
    expect(res.ok).toBe(false);
  });
});

describe("submitOsnPaper", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("stores a scored OSN archive attempt", async () => {
    const { submitOsnPaper } = await import("./service");
    const { loadOsnQuestions } = await import("@/lib/osn/loadQuestions");
    const questions = loadOsnQuestions("MjQ5");
    expect(questions.length).toBeGreaterThan(10);
    const answers: Record<string, number> = {};
    for (const q of questions.filter((item) => item.type === "pilgan").slice(0, 8)) {
      answers[q.id] = 0;
    }
    const result = await submitOsnPaper({
      email: "admin@pilar.sch.id",
      paperId: "MjQ5",
      durationSeconds: 45,
      answers,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.attempt.packId).toBe("osn:MjQ5");
    expect(result.total).toBeGreaterThan(8);
    expect(result.correct).toBe(8);
    expect(result.scorePercent).toBeGreaterThan(0);
  });
});
