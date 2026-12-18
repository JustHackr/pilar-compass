type Env = Record<string, string | undefined>;

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/** Postgres URL for app runtime (auth + TKA store). */
export function getRuntimeDatabaseUrl(env: Env = process.env): string | undefined {
  return clean(env.DATABASE_URL_DATABASE_URL) ?? clean(env.DATABASE_URL);
}

/** Postgres URL for migrations (prefers the unpooled/direct Neon connection). */
export function getMigrationDatabaseUrl(env: Env = process.env): string | undefined {
  return clean(env.DATABASE_URL_UNPOOLED) ?? clean(env.DATABASE_URL_DATABASE_URL) ?? clean(env.DATABASE_URL);
}
