import { readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { Pool } from "pg";
import { isValidEmail } from "../lib/session";
import { isDemoSeedEmail } from "../lib/tka/demo";
import { parseDb } from "../lib/tka/store";
import { getMigrationDatabaseUrl } from "../lib/db-url";

export function parseAdminEmails(raw = process.env.ADMIN_EMAILS ?? ""): string[] {
  return [...new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s) => s.length > 0 && isValidEmail(s)),
  )];
}

async function run() {
  const databaseUrl = getMigrationDatabaseUrl();
  if (!databaseUrl) {
    console.error("ERROR: DATABASE_URL_UNPOOLED, DATABASE_URL_DATABASE_URL, or DATABASE_URL is required to run migrations.");
    process.exit(1);
  }

  const keepDemo = process.argv.includes("--keep-demo");
  const pool = new Pool({ connectionString: databaseUrl });

  try {
    const schemaPath = path.join(process.cwd(), "src", "db", "schema.sql");
    const sqlText = await readFile(schemaPath, "utf8");
    await pool.query(sqlText);
    console.log("[db:migrate] Schema applied successfully.");

    // Check for legacy single-row JSONB store (pilar_tka_store) and migrate real records
    const legacyCheck = await pool.query<{ exists: boolean }>(
      `SELECT EXISTS (
         SELECT FROM information_schema.tables
         WHERE table_schema = 'public' AND table_name = 'pilar_tka_store'
       ) AS exists`,
    );

    if (legacyCheck.rows[0]?.exists) {
      const legacyRows = await pool.query<{ data: unknown }>(
        `SELECT data FROM pilar_tka_store WHERE id = 'main'`,
      );
      if (legacyRows.rows[0]?.data) {
        const legacy = parseDb(legacyRows.rows[0].data);
        const skipEmail = (email: string) => !keepDemo && isDemoSeedEmail(email);

        let migratedProfiles = 0;
        for (const p of Object.values(legacy.profiles)) {
          const email = p.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_profiles (
               email, display_name, age, tka_track, kelas, pilihan_ids,
               avatar_data_url, onboarding_completed_at, streak_count, streak_last_date
             ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
             ON CONFLICT (email) DO NOTHING`,
            [
              email,
              p.displayName.slice(0, 60),
              p.age,
              p.tkaTrack,
              p.kelas,
              p.pilihanIds ?? [],
              p.avatarDataUrl ?? null,
              p.onboardingCompletedAt ?? null,
              p.streakCount ?? 0,
              p.streakLastDate ?? null,
            ],
          );
          migratedProfiles++;
        }

        for (const d of legacy.daily) {
          const email = d.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_daily_activity (
               email, activity_date, lessons_completed, tryouts_submitted, xp_earned, streak_counted
             ) VALUES ($1,$2,$3,$4,$5,$6)
             ON CONFLICT (email, activity_date) DO NOTHING`,
            [email, d.date, d.lessonsCompleted, d.tryoutsSubmitted, d.xpEarned, d.streakCounted],
          );
        }

        for (const l of legacy.lessons) {
          const email = l.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_lesson_attempts (id, email, skill_id, finished_at, xp, outcomes)
             VALUES ($1,$2,$3,$4,$5,$6)
             ON CONFLICT (id) DO NOTHING`,
            [l.id, email, l.skillId, l.finishedAt, l.xp, JSON.stringify(l.outcomes ?? {})],
          );
        }

        for (const t of legacy.tryouts) {
          const email = t.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_tryout_attempts (
               id, email, pack_id, submitted_at, score_percent, duration_seconds, correct, total
             ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
             ON CONFLICT (id) DO NOTHING`,
            [t.id, email, t.packId, t.submittedAt, t.scorePercent, t.durationSeconds, t.correct, t.total],
          );
        }

        for (const m of Object.values(legacy.mastery)) {
          const email = m.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_skill_mastery (email, skill_id, status, updated_at)
             VALUES ($1,$2,$3,$4)
             ON CONFLICT (email, skill_id) DO NOTHING`,
            [email, m.skillId, m.status, m.updatedAt],
          );
        }

        for (const e of legacy.events) {
          const email = e.email.toLowerCase().trim();
          if (skipEmail(email)) continue;
          await pool.query(
            `INSERT INTO tka_activity_events (id, at, email, type, path, detail, meta)
             VALUES ($1,$2,$3,$4,$5,$6,$7)
             ON CONFLICT (id) DO NOTHING`,
            [e.id, e.at, email, e.type, e.path ?? null, e.detail ?? null, e.meta ? JSON.stringify(e.meta) : null],
          );
        }

        console.log(`[db:migrate] Migrated ${migratedProfiles} non-demo profile(s) from legacy pilar_tka_store.`);
      }
    }

    // Remove any demo seed rows from normalized tables unless --keep-demo is explicitly requested
    if (!keepDemo) {
      const demoLike = "%@pilar.sch.id";
      const demoTables = [
        "tka_profiles",
        "tka_daily_activity",
        "tka_lesson_attempts",
        "tka_tryout_attempts",
        "tka_skill_mastery",
        "tka_activity_events",
        "tka_board_awards",
      ];
      for (const tbl of demoTables) {
        const res = await pool.query<{ email: string }>(`SELECT DISTINCT email FROM ${tbl} WHERE email LIKE $1`, [demoLike]);
        const demoEmails = res.rows.map((r) => r.email).filter((e) => isDemoSeedEmail(e));
        if (demoEmails.length > 0) {
          await pool.query(`DELETE FROM ${tbl} WHERE email = ANY($1::text[])`, [demoEmails]);
        }
      }
      console.log("[db:migrate] Verified demo seed roster is removed from production tables.");
    }

    // Seed / promote admin accounts from ADMIN_EMAILS env var
    const adminEmails = parseAdminEmails();
    for (const email of adminEmails) {
      const existing = await pool.query<{ id: string }>(`SELECT id FROM "user" WHERE lower(email) = $1`, [email]);
      if (existing.rows.length > 0) {
        await pool.query(`UPDATE "user" SET role = 'admin', "updatedAt" = NOW() WHERE id = $1`, [existing.rows[0].id]);
      } else {
        await pool.query(
          `INSERT INTO "user" ("id", "name", "email", "emailVerified", "role")
           VALUES ($1, $2, $3, TRUE, 'admin')
           ON CONFLICT ("email") DO UPDATE SET "role" = 'admin', "updatedAt" = NOW()`,
          [randomUUID(), "Pilar Admin", email],
        );
      }
      console.log(`[db:migrate] Ensured admin role for ${email}`);
    }
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  run().catch((err) => {
    console.error("[db:migrate] Failed:", err);
    process.exit(1);
  });
}
