-- Pilar Compass normalized PostgreSQL schema
-- Safe to run repeatedly (idempotent CREATE TABLE IF NOT EXISTS / CREATE INDEX IF NOT EXISTS)

-- =============================================================================
-- Better Auth core tables
-- =============================================================================

CREATE TABLE IF NOT EXISTS "user" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
  "image" TEXT,
  "role" TEXT NOT NULL DEFAULT 'student',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE "user"
  ADD COLUMN IF NOT EXISTS "role" TEXT NOT NULL DEFAULT 'student';

CREATE TABLE IF NOT EXISTS "session" (
  "id" TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "ipAddress" TEXT,
  "userAgent" TEXT,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_session_user_id ON "session"("userId");

CREATE TABLE IF NOT EXISTS "account" (
  "id" TEXT PRIMARY KEY,
  "accountId" TEXT NOT NULL,
  "providerId" TEXT NOT NULL,
  "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMPTZ,
  "refreshTokenExpiresAt" TIMESTAMPTZ,
  "scope" TEXT,
  "password" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_account_user_id ON "account"("userId");

CREATE TABLE IF NOT EXISTS "verification" (
  "id" TEXT PRIMARY KEY,
  "identifier" TEXT NOT NULL,
  "value" TEXT NOT NULL,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_verification_identifier ON "verification"("identifier");

-- =============================================================================
-- Normalized Pilar Compass application tables
-- =============================================================================

CREATE TABLE IF NOT EXISTS tka_profiles (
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
);

CREATE TABLE IF NOT EXISTS tka_daily_activity (
  email TEXT NOT NULL,
  activity_date TEXT NOT NULL,
  lessons_completed INTEGER NOT NULL DEFAULT 0,
  tryouts_submitted INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  streak_counted BOOLEAN NOT NULL DEFAULT FALSE,
  practice_completed INTEGER NOT NULL DEFAULT 0,
  board_points INTEGER,
  PRIMARY KEY (email, activity_date)
);

ALTER TABLE tka_daily_activity
  ADD COLUMN IF NOT EXISTS practice_completed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE tka_daily_activity
  ADD COLUMN IF NOT EXISTS board_points INTEGER;

CREATE INDEX IF NOT EXISTS idx_tka_daily_date ON tka_daily_activity(activity_date);

CREATE TABLE IF NOT EXISTS tka_lesson_attempts (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  finished_at TIMESTAMPTZ NOT NULL,
  xp INTEGER NOT NULL,
  outcomes JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_tka_lessons_email ON tka_lesson_attempts(email, finished_at DESC);

CREATE TABLE IF NOT EXISTS tka_tryout_attempts (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  pack_id TEXT NOT NULL,
  submitted_at TIMESTAMPTZ NOT NULL,
  score_percent INTEGER NOT NULL,
  duration_seconds INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  total INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_tka_tryouts_email ON tka_tryout_attempts(email, submitted_at DESC);

CREATE TABLE IF NOT EXISTS tka_skill_mastery (
  email TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  status TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (email, skill_id)
);

CREATE TABLE IF NOT EXISTS tka_activity_events (
  id TEXT PRIMARY KEY,
  at TIMESTAMPTZ NOT NULL,
  email TEXT NOT NULL,
  type TEXT NOT NULL,
  path TEXT,
  detail TEXT,
  meta JSONB
);

CREATE INDEX IF NOT EXISTS idx_tka_events_at ON tka_activity_events(at DESC);
CREATE INDEX IF NOT EXISTS idx_tka_events_email ON tka_activity_events(email, at DESC);

CREATE TABLE IF NOT EXISTS tka_board_awards (
  email TEXT NOT NULL,
  month TEXT NOT NULL,
  activity_key TEXT NOT NULL,
  points INTEGER NOT NULL,
  awarded_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (email, month, activity_key)
);
