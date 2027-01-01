import { randomUUID } from "node:crypto";
import { questionById, questionsForSubject, skillById } from "@/data/tka/bank";
import { tryoutById } from "@/data/tka/tryouts";
import { loadOsnQuestions } from "@/lib/osn/loadQuestions";
import { scoreOsnPaper } from "@/lib/osn/scoring";
import { isPilihanId } from "@/data/tka/catalog";
import { osnLevelTrack, paperById as osnPaperById } from "@/data/osn/bank";
import { practiceById as ieltsPracticeById } from "@/data/ielts/bank";
import { practiceById as satPracticeById } from "@/data/sat/bank";
import type { OsnQuestion } from "@/data/osn/types";
import type { IeltsGiven } from "@/lib/ielts/scoring";
import { scoreIeltsSet } from "@/lib/ielts/scoring";
import type { SatGiven } from "@/lib/sat/scoring";
import { scoreSatSet } from "@/lib/sat/scoring";
import {
  BOARD_POINTS_IELTS,
  BOARD_POINTS_LESSON,
  BOARD_POINTS_OSN,
  BOARD_POINTS_SAT,
  BOARD_POINTS_STREAK,
  BOARD_POINTS_TRYOUT,
  dailyBoardPoints,
  gradeScalePercent,
  monthKeyFromDate,
  scaleBoardPoints,
} from "@/lib/leaderboard/points";
import { matchSpiClass } from "@/data/spi-classes";
import { isDemoSeedEmail, isHiddenLeaderboardName } from "./demo";
import { canAccessTrack, isTkaTrack, normalizeKelas, type TkaTrack } from "./grade";
import {
  gradeItem,
  xpForOutcome,
  XP_LESSON_BONUS,
  type ItemOutcome,
  type LessonCheck,
} from "./scoring";
import { applyQualifyingActivity } from "./streak";
import { mutateStore, readStore } from "./store";
import {
  masteryKey,
  type ActivityEvent,
  type DailyActivity,
  type TkaProfile,
  type TkaPublicMe,
} from "./types";
import { pushEvent } from "./admin";
import { normalizeAvatarDataUrl } from "./avatar";
import { wibDateStr } from "./wib";

export const MAX_DISPLAY_NAME_LENGTH = 60;
const VALID_OUTCOMES = new Set<ItemOutcome>(["first_try", "redemption", "revealed"]);
const MAX_ITEMS_PER_LESSON = 15;

export function emailKey(email: string): string {
  return email.toLowerCase().trim();
}

export async function logActivity(
  event: Omit<ActivityEvent, "id" | "at"> & { at?: string },
): Promise<void> {
  await mutateStore((db) => {
    pushEvent(db, { ...event, email: emailKey(event.email) });
  });
}

function bumpDaily(
  daily: DailyActivity[],
  email: string,
  today: string,
  patch: Partial<
    Pick<
      DailyActivity,
      "lessonsCompleted" | "tryoutsSubmitted" | "practiceCompleted" | "xpEarned" | "streakCounted"
    >
  >,
): DailyActivity {
  let row = daily.find((d) => d.email === email && d.date === today);
  if (!row) {
    row = {
      email,
      date: today,
      lessonsCompleted: 0,
      tryoutsSubmitted: 0,
      practiceCompleted: 0,
      xpEarned: 0,
      streakCounted: false,
      boardPoints: 0,
    };
    daily.push(row);
  } else if (typeof row.boardPoints !== "number") {
    row.boardPoints = dailyBoardPoints(row);
  }
  row.lessonsCompleted += patch.lessonsCompleted ?? 0;
  row.tryoutsSubmitted += patch.tryoutsSubmitted ?? 0;
  row.practiceCompleted = (row.practiceCompleted ?? 0) + (patch.practiceCompleted ?? 0);
  row.xpEarned += patch.xpEarned ?? 0;
  if (patch.streakCounted) row.streakCounted = true;
  return row;
}

type BoardAwardResult = {
  boardPoints: number;
  boardDuplicate: boolean;
  gradeScalePercent: number;
};

function awardBoardPoints(
  db: { daily: DailyActivity[]; boardAwards: { email: string; month: string; activityKey: string; points: number; awardedAt: string }[] },
  input: {
    email: string;
    today: string;
    activityKey: string;
    basePoints: number;
    studentTrack: TkaTrack;
    contentTrack: TkaTrack | null;
  },
): BoardAwardResult {
  const percent = gradeScalePercent(input.studentTrack, input.contentTrack);
  const month = monthKeyFromDate(input.today);
  const already = db.boardAwards.some(
    (award) =>
      award.email === input.email &&
      award.month === month &&
      award.activityKey === input.activityKey,
  );
  if (already) {
    return { boardPoints: 0, boardDuplicate: true, gradeScalePercent: percent };
  }
  const points = scaleBoardPoints(input.basePoints, input.studentTrack, input.contentTrack);
  db.boardAwards.push({
    email: input.email,
    month,
    activityKey: input.activityKey,
    points,
    awardedAt: new Date().toISOString(),
  });
  const row = db.daily.find((d) => d.email === input.email && d.date === input.today);
  if (row) {
    if (typeof row.boardPoints !== "number") row.boardPoints = dailyBoardPoints(row);
    row.boardPoints += points;
  }
  return { boardPoints: points, boardDuplicate: false, gradeScalePercent: percent };
}

function applyPracticeDay(
  db: {
    daily: DailyActivity[];
    boardAwards: { email: string; month: string; activityKey: string; points: number; awardedAt: string }[];
    profiles: Record<string, { streakCount: number; streakLastDate: string | null }>;
  },
  profile: { streakCount: number; streakLastDate: string | null },
  email: string,
  today: string,
  patch: Partial<
    Pick<DailyActivity, "lessonsCompleted" | "tryoutsSubmitted" | "practiceCompleted" | "xpEarned">
  >,
): void {
  const existing = db.daily.find((d) => d.email === email && d.date === today);
  const alreadyCounted = Boolean(existing?.streakCounted);
  const streak = applyQualifyingActivity(
    { streakCount: profile.streakCount, streakLastDate: profile.streakLastDate },
    today,
  );
  profile.streakCount = streak.streakCount;
  profile.streakLastDate = streak.streakLastDate;
  bumpDaily(db.daily, email, today, { ...patch, streakCounted: true });
  if (!alreadyCounted) {
    awardBoardPoints(db, {
      email,
      today,
      activityKey: `streak:${today}`,
      basePoints: BOARD_POINTS_STREAK,
      studentTrack: "12",
      contentTrack: null,
    });
  }
}

export async function getProfile(email: string): Promise<TkaProfile | null> {
  const db = await readStore();
  return db.profiles[emailKey(email)] ?? null;
}

export async function publicMe(email: string, role: "admin" | "student" = "student"): Promise<TkaPublicMe> {
  const key = emailKey(email);
  const db = await readStore();
  const profile = db.profiles[key] ?? null;
  const today = wibDateStr();
  const todayRow = db.daily.find((d) => d.email === key && d.date === today);
  const monthPrefix = today.slice(0, 7);
  const monthXp = db.daily
    .filter((d) => d.email === key && d.date.startsWith(monthPrefix))
    .reduce((s, d) => s + d.xpEarned, 0);
  const monthScore = db.daily
    .filter((d) => d.email === key && d.date.startsWith(monthPrefix))
    .reduce((s, d) => s + dailyBoardPoints(d), 0);
  return {
    email: key,
    role,
    profile,
    today: {
      lessonsCompleted: todayRow?.lessonsCompleted ?? 0,
      tryoutsSubmitted: todayRow?.tryoutsSubmitted ?? 0,
      practiceCompleted: todayRow?.practiceCompleted ?? 0,
      xpEarned: todayRow?.xpEarned ?? 0,
      streakCounted: todayRow?.streakCounted ?? false,
      boardPoints: todayRow ? dailyBoardPoints(todayRow) : 0,
    },
    monthXp,
    monthScore,
    mastery: Object.values(db.mastery).filter((m) => m.email === key),
  };
}

/**
 * Security (S2 & S3): restoreStudentSnapshot ONLY restores validated onboarding profile fields
 * when the server has no onboarded profile for the user yet.
 * Client-supplied XP, streaks, daily counts, and skill mastery are NEVER accepted.
 */
export async function restoreStudentSnapshot(
  email: string,
  snapshot: TkaPublicMe,
): Promise<{ ok: boolean; error?: string }> {
  const key = emailKey(email);
  if (emailKey(snapshot.email) !== key) return { ok: false, error: "email" };
  const profile = snapshot.profile;
  if (!profile?.onboardingCompletedAt) return { ok: false, error: "onboarding" };

  const existing = await getProfile(key);
  if (existing?.onboardingCompletedAt) {
    return { ok: true };
  }

  const saved = await saveOnboarding(key, {
    displayName: typeof profile.displayName === "string" ? profile.displayName : "",
    age: Number(profile.age),
    tkaTrack: typeof profile.tkaTrack === "string" ? profile.tkaTrack : "",
    kelas: typeof profile.kelas === "string" ? profile.kelas : "",
    pilihanIds: Array.isArray(profile.pilihanIds) ? profile.pilihanIds : [],
    ...(profile.avatarDataUrl !== undefined ? { avatarDataUrl: profile.avatarDataUrl ?? null } : {}),
  });
  return saved.ok ? { ok: true } : { ok: false, error: saved.error };
}

export async function saveOnboarding(
  email: string,
  input: {
    displayName: string;
    age: number;
    tkaTrack: string;
    kelas: string;
    pilihanIds: string[];
    avatarDataUrl?: string | null;
  },
): Promise<{ ok: true; profile: TkaProfile } | { ok: false; error: string }> {
  const key = emailKey(email);
  const name = input.displayName.trim();
  if (name.length < 2 || name.length > MAX_DISPLAY_NAME_LENGTH) {
    return { ok: false, error: "name" };
  }
  if (!Number.isInteger(input.age) || input.age < 8 || input.age > 22) {
    return { ok: false, error: "age" };
  }
  if (!isTkaTrack(input.tkaTrack)) return { ok: false, error: "track" };
  const spi = matchSpiClass(input.kelas);
  if (!spi || spi.tkaTrack !== input.tkaTrack) return { ok: false, error: "kelas" };
  const kelas = spi.id;
  const pilihan = [...new Set(input.pilihanIds.filter(isPilihanId))];
  if (input.tkaTrack === "12" && pilihan.length !== 2) {
    return { ok: false, error: "pilihan" };
  }
  if (input.tkaTrack !== "12" && pilihan.length !== 0) {
    return { ok: false, error: "pilihan" };
  }
  let avatarDataUrl: string | null | undefined;
  if (input.avatarDataUrl !== undefined) {
    avatarDataUrl = normalizeAvatarDataUrl(input.avatarDataUrl);
    if (avatarDataUrl === undefined) return { ok: false, error: "avatar" };
  }

  const profile = await mutateStore((db) => {
    const existing = db.profiles[key];
    const next: TkaProfile = {
      email: key,
      displayName: name,
      age: input.age,
      tkaTrack: input.tkaTrack as TkaTrack,
      kelas,
      pilihanIds: input.tkaTrack === "12" ? pilihan : [],
      avatarDataUrl:
        avatarDataUrl !== undefined ? avatarDataUrl : (existing?.avatarDataUrl ?? null),
      onboardingCompletedAt: existing?.onboardingCompletedAt ?? new Date().toISOString(),
      streakCount: existing?.streakCount ?? 0,
      streakLastDate: existing?.streakLastDate ?? null,
    };
    db.profiles[key] = next;
    pushEvent(db, {
      email: key,
      type: "onboarding",
      detail: `${name} · ${kelas} · track ${next.tkaTrack}`,
      meta: { kelas, track: next.tkaTrack, age: input.age },
    });
    return next;
  });
  return { ok: true, profile };
}

export async function ensureAdminProfile(email: string, isAdmin: boolean): Promise<void> {
  if (!isAdmin) return;
  const key = emailKey(email);
  const existing = await getProfile(key);
  if (existing?.onboardingCompletedAt) return;
  await mutateStore((db) => {
    const current = db.profiles[key];
    if (current?.onboardingCompletedAt) return;
    db.profiles[key] = {
      email: key,
      displayName: "Pilar Admin",
      age: 18,
      tkaTrack: "12",
      kelas: "ADMIN",
      pilihanIds: ["fisika", "kimia"],
      onboardingCompletedAt: new Date().toISOString(),
      streakCount: current?.streakCount ?? 0,
      streakLastDate: current?.streakLastDate ?? null,
    };
  });
}

/**
 * Security (S2): XP and mastery are computed strictly server-side from validated question IDs
 * belonging to the requested skill's question pool. Client-supplied XP and snapshots are ignored.
 */
export async function completeLesson(input: {
  email: string;
  skillId: string;
  xp?: number;
  outcomes: Record<string, ItemOutcome>;
  snapshot?: TkaPublicMe | null;
}) {
  const email = emailKey(input.email);
  const skill = skillById(input.skillId);
  if (!skill) return { ok: false as const, error: "skill" };

  const validQuestionIds = new Set(
    questionsForSubject(skill.subjectId, skill.track ?? "12").map((q) => q.id),
  );

  const sanitizedOutcomes: Record<string, ItemOutcome> = {};
  for (const [qid, outcome] of Object.entries(input.outcomes ?? {})) {
    if (!validQuestionIds.has(qid)) continue;
    if (!VALID_OUTCOMES.has(outcome)) continue;
    sanitizedOutcomes[qid] = outcome;
    if (Object.keys(sanitizedOutcomes).length >= MAX_ITEMS_PER_LESSON) break;
  }

  const outcomeValues = Object.values(sanitizedOutcomes);
  if (outcomeValues.length === 0) {
    return { ok: false as const, error: "outcomes" };
  }

  const serverXp =
    outcomeValues.reduce((sum, outcome) => sum + xpForOutcome(outcome), 0) +
    XP_LESSON_BONUS;
  const firstTries = outcomeValues.filter((o) => o === "first_try").length;
  const status = firstTries / outcomeValues.length >= 0.8 ? "mastered" : "learning";

  const today = wibDateStr();
  return mutateStore((db) => {
    const profile = db.profiles[email];
    if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
    const contentTrack = skill.track ?? "12";
    if (!canAccessTrack(profile.tkaTrack, contentTrack)) {
      return { ok: false as const, error: "track" };
    }
    applyPracticeDay(db, profile, email, today, {
      lessonsCompleted: 1,
      xpEarned: serverXp,
    });
    const award = awardBoardPoints(db, {
      email,
      today,
      activityKey: `tka-lesson:${skill.id}`,
      basePoints: BOARD_POINTS_LESSON,
      studentTrack: profile.tkaTrack,
      contentTrack,
    });
    db.lessons.push({
      id: randomUUID(),
      email,
      skillId: skill.id,
      finishedAt: new Date().toISOString(),
      xp: serverXp,
      outcomes: sanitizedOutcomes,
    });
    db.mastery[masteryKey(email, skill.id)] = {
      email,
      skillId: skill.id,
      status,
      updatedAt: new Date().toISOString(),
    };
    pushEvent(db, {
      email,
      type: "lesson_complete",
      detail: `${skill.id} · ${serverXp} XP · ${status} · ${award.boardPoints} pts`,
      meta: { skillId: skill.id, xp: serverXp, status, boardPoints: award.boardPoints },
    });
    return {
      ok: true as const,
      streakCount: profile.streakCount,
      xp: serverXp,
      status,
      ...award,
    };
  });
}

export async function submitTryout(input: {
  email: string;
  packId: string;
  durationSeconds: number;
  answers: Record<string, LessonCheck>;
}) {
  const email = emailKey(input.email);
  const pack = tryoutById(input.packId);
  if (!pack || pack.comingSoon) return { ok: false as const, error: "pack" };
  const questions = pack.questionIds
    .map(questionById)
    .filter((q): q is NonNullable<typeof q> => Boolean(q));
  const review = questions.map((q) => {
    const ans = input.answers[q.id];
    const ok = Boolean(ans && gradeItem(q, ans));
    return {
      id: q.id,
      skillId: q.skillId,
      correct: ok,
      explanation: q.explanation,
    };
  });
  const correct = review.filter((r) => r.correct).length;
  const total = questions.length;
  const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const today = wibDateStr();

  return mutateStore((db) => {
    const profile = db.profiles[email];
    if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
    if (!canAccessTrack(profile.tkaTrack, pack.track)) {
      return { ok: false as const, error: "track" };
    }
    applyPracticeDay(db, profile, email, today, { tryoutsSubmitted: 1 });
    const award = awardBoardPoints(db, {
      email,
      today,
      activityKey: `tka-tryout:${pack.id}`,
      basePoints: BOARD_POINTS_TRYOUT,
      studentTrack: profile.tkaTrack,
      contentTrack: pack.track,
    });
    const attempt = {
      id: randomUUID(),
      email,
      packId: input.packId,
      submittedAt: new Date().toISOString(),
      scorePercent,
      durationSeconds: Math.max(0, Math.floor(input.durationSeconds)),
      correct,
      total,
    };
    db.tryouts.push(attempt);
    pushEvent(db, {
      email,
      type: "tryout_submit",
      detail: `${input.packId} · ${scorePercent}% (${correct}/${total}) · ${award.boardPoints} pts`,
      meta: { packId: input.packId, scorePercent, correct, total, boardPoints: award.boardPoints },
    });
    return { ok: true as const, attempt, streakCount: profile.streakCount, review, ...award };
  });
}

export async function submitOsnPaper(input: {
  email: string;
  paperId: string;
  durationSeconds: number;
  answers: Record<string, number>;
  questions?: OsnQuestion[];
}) {
  const email = emailKey(input.email);
  const paper = osnPaperById(input.paperId);
  if (!paper) return { ok: false as const, error: "paper" };
  const questions = input.questions?.length ? input.questions : loadOsnQuestions(paper.id);
  if (questions.length === 0) return { ok: false as const, error: "questions" };
  const scored = scoreOsnPaper(questions, input.answers);
  const today = wibDateStr();

  return mutateStore((db) => {
    const profile = db.profiles[email];
    if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
    const contentTrack = osnLevelTrack(paper.level);
    if (!canAccessTrack(profile.tkaTrack, contentTrack)) {
      return { ok: false as const, error: "track" };
    }
    applyPracticeDay(db, profile, email, today, { tryoutsSubmitted: 1 });
    const award = awardBoardPoints(db, {
      email,
      today,
      activityKey: `osn:${paper.id}`,
      basePoints: BOARD_POINTS_OSN,
      studentTrack: profile.tkaTrack,
      contentTrack,
    });
    const attempt = {
      id: randomUUID(),
      email,
      packId: `osn:${paper.id}`,
      submittedAt: new Date().toISOString(),
      scorePercent: scored.scorePercent,
      durationSeconds: Math.max(0, Math.floor(input.durationSeconds)),
      correct: scored.correct,
      total: scored.total,
    };
    db.tryouts.push(attempt);
    pushEvent(db, {
      email,
      type: "osn_paper",
      detail: `${paper.title.slice(0, 160)} · ${scored.scorePercent}% (${scored.correct}/${scored.total}) · ${award.boardPoints} pts`,
      meta: {
        paperId: paper.id,
        scorePercent: scored.scorePercent,
        correct: scored.correct,
        total: scored.total,
        boardPoints: award.boardPoints,
      },
    });
    return { ok: true as const, attempt, streakCount: profile.streakCount, ...scored, ...award };
  });
}

function answersCoverQuestions(questionIds: string[], answers: Record<string, unknown> | undefined): boolean {
  if (!answers || typeof answers !== "object") return false;
  return questionIds.every((id) => answers[id] !== undefined && answers[id] !== null && answers[id] !== "");
}

export async function submitIeltsPractice(input: {
  email: string;
  setId: string;
  answers?: Record<string, IeltsGiven>;
  complete?: boolean;
}) {
  const email = emailKey(input.email);
  const set = ieltsPracticeById(input.setId);
  if (!set) return { ok: false as const, error: "set" };
  const today = wibDateStr();

  if (set.kind === "quiz") {
    const questions = set.questions ?? [];
    if (questions.length === 0) return { ok: false as const, error: "questions" };
    if (!answersCoverQuestions(questions.map((q) => q.id), input.answers)) {
      return { ok: false as const, error: "answers" };
    }
    const scored = scoreIeltsSet(questions, input.answers ?? {});
    return mutateStore((db) => {
      const profile = db.profiles[email];
      if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
      applyPracticeDay(db, profile, email, today, { practiceCompleted: 1 });
      const award = awardBoardPoints(db, {
        email,
        today,
        activityKey: `ielts:${set.id}`,
        basePoints: BOARD_POINTS_IELTS,
        studentTrack: profile.tkaTrack,
        contentTrack: null,
      });
      pushEvent(db, {
        email,
        type: "ielts_practice",
        detail: `${set.id} · ${scored.scorePercent}% (${scored.correct}/${scored.total}) · ${award.boardPoints} pts`,
        meta: { setId: set.id, scorePercent: scored.scorePercent, boardPoints: award.boardPoints },
      });
      return { ok: true as const, ...scored, streakCount: profile.streakCount, ...award };
    });
  }

  if (!input.complete) return { ok: false as const, error: "complete" };
  return mutateStore((db) => {
    const profile = db.profiles[email];
    if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
    applyPracticeDay(db, profile, email, today, { practiceCompleted: 1 });
    const award = awardBoardPoints(db, {
      email,
      today,
      activityKey: `ielts:${set.id}`,
      basePoints: BOARD_POINTS_IELTS,
      studentTrack: profile.tkaTrack,
      contentTrack: null,
    });
    pushEvent(db, {
      email,
      type: "ielts_practice",
      detail: `${set.id} · ${set.kind} · ${award.boardPoints} pts`,
      meta: { setId: set.id, boardPoints: award.boardPoints },
    });
    return { ok: true as const, streakCount: profile.streakCount, ...award };
  });
}

export async function submitSatPractice(input: {
  email: string;
  setId: string;
  answers: Record<string, SatGiven>;
}) {
  const email = emailKey(input.email);
  const set = satPracticeById(input.setId);
  if (!set) return { ok: false as const, error: "set" };
  if (!answersCoverQuestions(set.questions.map((q) => q.id), input.answers)) {
    return { ok: false as const, error: "answers" };
  }
  const scored = scoreSatSet(set.questions, input.answers);
  const today = wibDateStr();
  return mutateStore((db) => {
    const profile = db.profiles[email];
    if (!profile?.onboardingCompletedAt) return { ok: false as const, error: "onboarding" };
    applyPracticeDay(db, profile, email, today, { practiceCompleted: 1 });
    const award = awardBoardPoints(db, {
      email,
      today,
      activityKey: `sat:${set.id}`,
      basePoints: BOARD_POINTS_SAT,
      studentTrack: profile.tkaTrack,
      contentTrack: null,
    });
    pushEvent(db, {
      email,
      type: "sat_practice",
      detail: `${set.id} · ${scored.scorePercent}% (${scored.correct}/${scored.total}) · ${award.boardPoints} pts`,
      meta: { setId: set.id, scorePercent: scored.scorePercent, boardPoints: award.boardPoints },
    });
    return { ok: true as const, ...scored, streakCount: profile.streakCount, ...award };
  });
}

const BOARD_HIDDEN_EMAILS = new Set(["quasarian.insanity@pilar.sch.id"]);

export async function leaderboard(scope: "school" | "class", kelas?: string) {
  const db = await readStore();
  const today = wibDateStr();
  const monthPrefix = today.slice(0, 7);
  const scores = new Map<string, number>();
  for (const row of db.daily) {
    if (!row.date.startsWith(monthPrefix)) continue;
    scores.set(row.email, (scores.get(row.email) ?? 0) + dailyBoardPoints(row));
  }
  const rows = Object.values(db.profiles)
    .filter((p) => p.onboardingCompletedAt)
    .filter((p) => !isDemoSeedEmail(p.email))
    .filter((p) => !BOARD_HIDDEN_EMAILS.has(emailKey(p.email)))
    .filter((p) => !isHiddenLeaderboardName(p.displayName))
    .filter((p) => (scope === "class" ? p.kelas === normalizeKelas(kelas || "") : true))
    .map((p) => ({
      displayName: p.displayName,
      kelas: p.kelas,
      score: scores.get(p.email) ?? 0,
      streakCount: p.streakCount,
    }))
    .sort((a, b) => b.score - a.score || b.streakCount - a.streakCount);
  return rows.map((r, i) => ({ rank: i + 1, ...r }));
}

export function subjectQuestionCount(subjectId: string): number {
  return questionsForSubject(subjectId).length;
}
