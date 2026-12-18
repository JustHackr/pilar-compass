import { beforeEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitsForTests } from "./rate-limit";

describe("rate-limit", () => {
  beforeEach(() => {
    resetRateLimitsForTests();
  });

  it("blocks requests over the window limit and allows after expiry", () => {
    const t0 = 1_000_000;
    expect(checkRateLimit("k1", 2, 10_000, t0).allowed).toBe(true);
    expect(checkRateLimit("k1", 2, 10_000, t0 + 100).allowed).toBe(true);
    const blocked = checkRateLimit("k1", 2, 10_000, t0 + 200);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(checkRateLimit("k1", 2, 10_000, t0 + 10_001).allowed).toBe(true);
  });
});
