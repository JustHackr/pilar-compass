import { describe, expect, it } from "vitest";
import { getMigrationDatabaseUrl, getRuntimeDatabaseUrl } from "./db-url";

const pooled = "postgresql://pooled@neon/db";
const unpooled = "postgresql://direct@neon/db";
const plain = "postgresql://legacy@host/db";

describe("getRuntimeDatabaseUrl", () => {
  it("prefers DATABASE_URL_DATABASE_URL over DATABASE_URL", () => {
    expect(getRuntimeDatabaseUrl({ DATABASE_URL_DATABASE_URL: pooled, DATABASE_URL: plain })).toBe(pooled);
  });

  it("ignores DATABASE_URL_UNPOOLED", () => {
    expect(getRuntimeDatabaseUrl({ DATABASE_URL_UNPOOLED: unpooled, DATABASE_URL: plain })).toBe(plain);
  });

  it("falls back to DATABASE_URL", () => {
    expect(getRuntimeDatabaseUrl({ DATABASE_URL: plain })).toBe(plain);
  });

  it("trims values and skips empty or whitespace-only ones", () => {
    expect(getRuntimeDatabaseUrl({ DATABASE_URL_DATABASE_URL: `  ${pooled}  ` })).toBe(pooled);
    expect(getRuntimeDatabaseUrl({ DATABASE_URL_DATABASE_URL: "   ", DATABASE_URL: ` ${plain} ` })).toBe(plain);
    expect(getRuntimeDatabaseUrl({ DATABASE_URL_DATABASE_URL: "", DATABASE_URL: "" })).toBeUndefined();
  });

  it("returns undefined when nothing is set", () => {
    expect(getRuntimeDatabaseUrl({})).toBeUndefined();
  });
});

describe("getMigrationDatabaseUrl", () => {
  it("prefers DATABASE_URL_UNPOOLED, then DATABASE_URL_DATABASE_URL, then DATABASE_URL", () => {
    expect(
      getMigrationDatabaseUrl({ DATABASE_URL_UNPOOLED: unpooled, DATABASE_URL_DATABASE_URL: pooled, DATABASE_URL: plain }),
    ).toBe(unpooled);
    expect(getMigrationDatabaseUrl({ DATABASE_URL_DATABASE_URL: pooled, DATABASE_URL: plain })).toBe(pooled);
    expect(getMigrationDatabaseUrl({ DATABASE_URL: plain })).toBe(plain);
  });

  it("trims values and skips empty or whitespace-only ones", () => {
    expect(
      getMigrationDatabaseUrl({ DATABASE_URL_UNPOOLED: "  ", DATABASE_URL_DATABASE_URL: "", DATABASE_URL: ` ${plain} ` }),
    ).toBe(plain);
    expect(getMigrationDatabaseUrl({ DATABASE_URL_UNPOOLED: ` ${unpooled} ` })).toBe(unpooled);
  });

  it("returns undefined when nothing is set", () => {
    expect(getMigrationDatabaseUrl({})).toBeUndefined();
  });
});
