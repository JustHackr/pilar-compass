import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { demoDb } from "./demo";
import { emptyDb, masteryKey, type TkaDb } from "./types";
import { getRuntimeDatabaseUrl } from "../db-url";

const DEFAULT_FILE = path.join(process.cwd(), "data", "tka-store.json");
const VERCEL_TMP = "/tmp/pilar-tka-store.json";

export class StoreUnavailableError extends Error {
  readonly status = 503;
  constructor(message = "Database unavailable", cause?: unknown) {
    super(message, cause !== undefined ? { cause } : undefined);
    this.name = "StoreUnavailableError";
  }
}

export function usesPostgres(): boolean {
  const url = getRuntimeDatabaseUrl() ?? "";
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

export function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
}

function filePath(): string {
  if (process.env.TKA_STORE_PATH) return process.env.TKA_STORE_PATH;
  if (process.env.VERCEL) return VERCEL_TMP;
  return DEFAULT_FILE;
}

export function persistToDisk(): boolean {
  if (process.env.TKA_STORE_PATH) return true;
  if (process.env.VITEST) return false;
  return true;
}

export function parseDb(raw: unknown): TkaDb {
  const parsed = (raw && typeof raw === "object" ? raw : {}) as Partial<TkaDb>;
  return {
    profiles: parsed.profiles ?? emptyDb().profiles,
    daily: (parsed.daily ?? []).map((row) => ({
      ...row,
      practiceCompleted: row.practiceCompleted ?? 0,
    })),
    lessons: parsed.lessons ?? [],
    tryouts: parsed.tryouts ?? [],
    mastery: parsed.mastery ?? {},
    otps: parsed.otps ?? {},
    events: parsed.events ?? [],
    boardAwards: parsed.boardAwards ?? [],
  };
}

export function mergeWithDemo(saved: TkaDb, seed: TkaDb = demoDb()): TkaDb {
  if (isProductionRuntime()) {
    return saved;
  }
  return {
    profiles: { ...seed.profiles, ...saved.profiles },
    daily: saved.daily,
    lessons: saved.lessons,
    tryouts: saved.tryouts,
    mastery: { ...seed.mastery, ...saved.mastery },
    otps: { ...seed.otps, ...saved.otps },
    events: saved.events.length ? saved.events : seed.events,
    boardAwards: saved.boardAwards,
  };
}

async function readFileStore(): Promise<TkaDb> {
  try {
    const raw = await readFile(filePath(), "utf8");
    return parseDb(JSON.parse(raw) as unknown);
  } catch {
    return emptyDb();
  }
}

async function writeFileStore(db: TkaDb): Promise<void> {
  const file = filePath();
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(db), "utf8");
}

async function withSql<T>(fn: (sql: import("postgres").Sql) => Promise<T>): Promise<T> {
  const postgres = (await import("postgres")).default;
  const sql = postgres(getRuntimeDatabaseUrl()!, { max: 2, connect_timeout: 10 });
  try {
    return await fn(sql);
  } finally {
    await sql.end({ timeout: 5 });
  }
}

async function ensureNormalizedTables(sql: import("postgres").Sql): Promise<void> {
  await sql`CREATE TABLE IF NOT EXISTS tka_profiles (
    email TEXT PRIMARY KEY,
    display_name TEXT NOT NULL,
    age INTEGER NOT NULL,
    tka_track TEXT NOT NULL,
    kelas TEXT NOT NULL,
    pilihan_ids TEXT[] NOT NULL DEFAULT '{}',
    avatar_data_url TEXT,
    onboarding_completed_at TIMESTAMPTZ,
    streak_count INTEGER NOT NULL DEFAULT 0,
    streak_last_date TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tka_daily_activity (
    email TEXT NOT NULL,
    activity_date TEXT NOT NULL,
    lessons_completed INTEGER NOT NULL DEFAULT 0,
    tryouts_submitted INTEGER NOT NULL DEFAULT 0,
    xp_earned INTEGER NOT NULL DEFAULT 0,
    streak_counted BOOLEAN NOT NULL DEFAULT FALSE,
    practice_completed INTEGER NOT NULL DEFAULT 0,
    board_points INTEGER,
    PRIMARY KEY (email, activity_date)
  )`;
  await sql`ALTER TABLE tka_daily_activity ADD COLUMN IF NOT EXISTS practice_completed INTEGER NOT NULL DEFAULT 0`;
  await sql`ALTER TABLE tka_daily_activity ADD COLUMN IF NOT EXISTS board_points INTEGER`;
  await sql`CREATE TABLE IF NOT EXISTS tka_lesson_attempts (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    skill_id TEXT NOT NULL,
    finished_at TIMESTAMPTZ NOT NULL,
    xp INTEGER NOT NULL,
    outcomes JSONB NOT NULL DEFAULT '{}'::jsonb
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tka_tryout_attempts (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    pack_id TEXT NOT NULL,
    submitted_at TIMESTAMPTZ NOT NULL,
    score_percent INTEGER NOT NULL,
    duration_seconds INTEGER NOT NULL,
    correct INTEGER NOT NULL,
    total INTEGER NOT NULL
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tka_skill_mastery (
    email TEXT NOT NULL,
    skill_id TEXT NOT NULL,
    status TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (email, skill_id)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tka_activity_events (
    id TEXT PRIMARY KEY,
    at TIMESTAMPTZ NOT NULL,
    email TEXT NOT NULL,
    type TEXT NOT NULL,
    path TEXT,
    detail TEXT,
    meta JSONB
  )`;
  await sql`CREATE TABLE IF NOT EXISTS tka_board_awards (
    email TEXT NOT NULL,
    month TEXT NOT NULL,
    activity_key TEXT NOT NULL,
    points INTEGER NOT NULL,
    awarded_at TIMESTAMPTZ NOT NULL,
    PRIMARY KEY (email, month, activity_key)
  )`;
}

async function readPostgres(): Promise<TkaDb> {
  return withSql(async (sql) => {
    await ensureNormalizedTables(sql);
    const db = emptyDb();

    const [profiles, daily, lessons, tryouts, mastery, events, awards] = await Promise.all([
      sql`SELECT email, display_name, age, tka_track, kelas, pilihan_ids, avatar_data_url,
                 onboarding_completed_at, streak_count, streak_last_date
          FROM tka_profiles`,
      sql`SELECT email, activity_date, lessons_completed, tryouts_submitted, practice_completed,
                 xp_earned, streak_counted, board_points
          FROM tka_daily_activity`,
      sql`SELECT id, email, skill_id, finished_at, xp, outcomes
          FROM tka_lesson_attempts ORDER BY finished_at ASC`,
      sql`SELECT id, email, pack_id, submitted_at, score_percent, duration_seconds, correct, total
          FROM tka_tryout_attempts ORDER BY submitted_at ASC`,
      sql`SELECT email, skill_id, status, updated_at
          FROM tka_skill_mastery`,
      sql`SELECT id, at, email, type, path, detail, meta
          FROM tka_activity_events ORDER BY at DESC LIMIT 400`,
      sql`SELECT email, month, activity_key, points, awarded_at
          FROM tka_board_awards`,
    ]);

    for (const r of profiles) {
      db.profiles[String(r.email)] = {
        email: String(r.email),
        displayName: String(r.display_name),
        age: Number(r.age),
        tkaTrack: String(r.tka_track) as TkaDb["profiles"][string]["tkaTrack"],
        kelas: String(r.kelas),
        pilihanIds: Array.isArray(r.pilihan_ids) ? r.pilihan_ids.map(String) : [],
        avatarDataUrl: r.avatar_data_url ? String(r.avatar_data_url) : null,
        onboardingCompletedAt: r.onboarding_completed_at
          ? new Date(r.onboarding_completed_at as string).toISOString()
          : null,
        streakCount: Number(r.streak_count ?? 0),
        streakLastDate: r.streak_last_date ? String(r.streak_last_date) : null,
      };
    }

    for (const r of daily) {
      db.daily.push({
        email: String(r.email),
        date: String(r.activity_date),
        lessonsCompleted: Number(r.lessons_completed ?? 0),
        tryoutsSubmitted: Number(r.tryouts_submitted ?? 0),
        practiceCompleted: Number(r.practice_completed ?? 0),
        xpEarned: Number(r.xp_earned ?? 0),
        streakCounted: Boolean(r.streak_counted),
        ...(r.board_points == null ? {} : { boardPoints: Number(r.board_points) }),
      });
    }

    for (const r of lessons) {
      db.lessons.push({
        id: String(r.id),
        email: String(r.email),
        skillId: String(r.skill_id),
        finishedAt: new Date(r.finished_at as string).toISOString(),
        xp: Number(r.xp ?? 0),
        outcomes: (r.outcomes && typeof r.outcomes === "object" ? r.outcomes : {}) as TkaDb["lessons"][number]["outcomes"],
      });
    }

    for (const r of tryouts) {
      db.tryouts.push({
        id: String(r.id),
        email: String(r.email),
        packId: String(r.pack_id),
        submittedAt: new Date(r.submitted_at as string).toISOString(),
        scorePercent: Number(r.score_percent ?? 0),
        durationSeconds: Number(r.duration_seconds ?? 0),
        correct: Number(r.correct ?? 0),
        total: Number(r.total ?? 0),
      });
    }

    for (const r of mastery) {
      const email = String(r.email);
      const skillId = String(r.skill_id);
      db.mastery[masteryKey(email, skillId)] = {
        email,
        skillId,
        status: String(r.status) as TkaDb["mastery"][string]["status"],
        updatedAt: new Date(r.updated_at as string).toISOString(),
      };
    }

    for (const r of events.reverse()) {
      db.events.push({
        id: String(r.id),
        at: new Date(r.at as string).toISOString(),
        email: String(r.email),
        type: String(r.type),
        ...(r.path ? { path: String(r.path) } : {}),
        ...(r.detail ? { detail: String(r.detail) } : {}),
        ...(r.meta && typeof r.meta === "object"
          ? { meta: r.meta as TkaDb["events"][number]["meta"] }
          : {}),
      });
    }

    for (const r of awards) {
      db.boardAwards.push({
        email: String(r.email),
        month: String(r.month),
        activityKey: String(r.activity_key),
        points: Number(r.points ?? 0),
        awardedAt: new Date(r.awarded_at as string).toISOString(),
      });
    }

    return db;
  });
}

async function writePostgres(db: TkaDb): Promise<void> {
  await withSql(async (sql) => {
    await ensureNormalizedTables(sql);
    await sql.begin(async (txRaw) => {
      const tx = txRaw as unknown as import("postgres").Sql;
      for (const p of Object.values(db.profiles)) {
        await tx`
          INSERT INTO tka_profiles (
            email, display_name, age, tka_track, kelas, pilihan_ids,
            avatar_data_url, onboarding_completed_at, streak_count, streak_last_date, updated_at
          ) VALUES (
            ${p.email}, ${p.displayName}, ${p.age}, ${p.tkaTrack}, ${p.kelas}, ${p.pilihanIds},
            ${p.avatarDataUrl ?? null}, ${p.onboardingCompletedAt}, ${p.streakCount}, ${p.streakLastDate}, NOW()
          )
          ON CONFLICT (email) DO UPDATE SET
            display_name = excluded.display_name,
            age = excluded.age,
            tka_track = excluded.tka_track,
            kelas = excluded.kelas,
            pilihan_ids = excluded.pilihan_ids,
            avatar_data_url = excluded.avatar_data_url,
            onboarding_completed_at = excluded.onboarding_completed_at,
            streak_count = excluded.streak_count,
            streak_last_date = excluded.streak_last_date,
            updated_at = NOW()
        `;
      }

      for (const d of db.daily) {
        await tx`
          INSERT INTO tka_daily_activity (
            email, activity_date, lessons_completed, tryouts_submitted, practice_completed,
            xp_earned, streak_counted, board_points
          ) VALUES (
            ${d.email}, ${d.date}, ${d.lessonsCompleted}, ${d.tryoutsSubmitted}, ${d.practiceCompleted ?? 0},
            ${d.xpEarned}, ${d.streakCounted}, ${d.boardPoints ?? null}
          )
          ON CONFLICT (email, activity_date) DO UPDATE SET
            lessons_completed = excluded.lessons_completed,
            tryouts_submitted = excluded.tryouts_submitted,
            practice_completed = excluded.practice_completed,
            xp_earned = excluded.xp_earned,
            streak_counted = excluded.streak_counted,
            board_points = excluded.board_points
        `;
      }

      for (const l of db.lessons) {
        await tx`
          INSERT INTO tka_lesson_attempts (id, email, skill_id, finished_at, xp, outcomes)
          VALUES (${l.id}, ${l.email}, ${l.skillId}, ${l.finishedAt}, ${l.xp}, ${tx.json(l.outcomes as never)})
          ON CONFLICT (id) DO NOTHING
        `;
      }

      for (const t of db.tryouts) {
        await tx`
          INSERT INTO tka_tryout_attempts (
            id, email, pack_id, submitted_at, score_percent, duration_seconds, correct, total
          ) VALUES (
            ${t.id}, ${t.email}, ${t.packId}, ${t.submittedAt}, ${t.scorePercent}, ${t.durationSeconds}, ${t.correct}, ${t.total}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }

      for (const m of Object.values(db.mastery)) {
        await tx`
          INSERT INTO tka_skill_mastery (email, skill_id, status, updated_at)
          VALUES (${m.email}, ${m.skillId}, ${m.status}, ${m.updatedAt})
          ON CONFLICT (email, skill_id) DO UPDATE SET
            status = excluded.status,
            updated_at = excluded.updated_at
        `;
      }

      for (const e of db.events.slice(-200)) {
        await tx`
          INSERT INTO tka_activity_events (id, at, email, type, path, detail, meta)
          VALUES (${e.id}, ${e.at}, ${e.email}, ${e.type}, ${e.path ?? null}, ${e.detail ?? null}, ${e.meta ? tx.json(e.meta as never) : null})
          ON CONFLICT (id) DO NOTHING
        `;
      }

      for (const award of db.boardAwards) {
        await tx`
          INSERT INTO tka_board_awards (email, month, activity_key, points, awarded_at)
          VALUES (${award.email}, ${award.month}, ${award.activityKey}, ${award.points}, ${award.awardedAt})
          ON CONFLICT (email, month, activity_key) DO NOTHING
        `;
      }
    });
  });
}

async function readDisk(): Promise<TkaDb> {
  if (usesPostgres()) {
    try {
      return await readPostgres();
    } catch (err) {
      if (isProductionRuntime()) {
        throw new StoreUnavailableError("Postgres read failed in production", err);
      }
      return readFileStore();
    }
  }
  if (isProductionRuntime() && !process.env.TKA_STORE_PATH) {
    throw new StoreUnavailableError("DATABASE_URL is required in production");
  }
  return readFileStore();
}

async function writeDisk(db: TkaDb): Promise<void> {
  if (usesPostgres()) {
    try {
      await writePostgres(db);
      return;
    } catch (err) {
      if (isProductionRuntime()) {
        throw new StoreUnavailableError("Postgres write failed in production", err);
      }
      await writeFileStore(db);
      return;
    }
  }
  if (isProductionRuntime() && !process.env.TKA_STORE_PATH) {
    throw new StoreUnavailableError("DATABASE_URL is required in production");
  }
  await writeFileStore(db);
}

let mem: TkaDb | null = null;
let chain: Promise<unknown> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = chain.then(fn, fn);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function loadOnce(): Promise<TkaDb> {
  if (mem && !usesPostgres()) return mem;
  if (!persistToDisk()) {
    mem = structuredClone(demoDb());
    return mem;
  }
  const disk = await readDisk();
  mem = isProductionRuntime() ? disk : mergeWithDemo(disk);
  return mem;
}

export function resetStoreForTests(): void {
  mem = null;
}

export async function mutateStore<T>(fn: (db: TkaDb) => T | Promise<T>): Promise<T> {
  return withLock(async () => {
    const db = await loadOnce();
    const result = await fn(db);
    if (persistToDisk()) await writeDisk(db);
    return result;
  });
}

export async function readStore(): Promise<TkaDb> {
  return withLock(async () => loadOnce());
}
