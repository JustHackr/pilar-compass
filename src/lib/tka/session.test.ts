import { describe, expect, it, vi, beforeEach } from "vitest";
import { ACCOUNT_HEADER } from "@/lib/tka/account";
import { assertAllowedSchoolEmail, auth } from "@/lib/auth";
import { requireAccountEmail, requireAdminSession, requireAuthSession } from "./session";

describe("tka session security (S1)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("never trusts client-supplied x-pilar-email header without a verified session", async () => {
    vi.spyOn(auth.api, "getSession").mockResolvedValue(null);
    const spoofedReq = new Request("http://localhost/api/tka/me", {
      headers: { [ACCOUNT_HEADER]: "admin@pilar.sch.id" },
    });
    expect(await requireAccountEmail(spoofedReq)).toBeNull();
    expect(await requireAdminSession(spoofedReq)).toBeNull();
  });

  it("resolves verified @pilar.sch.id student session and blocks admin guard", async () => {
    vi.spyOn(auth.api, "getSession").mockResolvedValue({
      session: { id: "s1", userId: "u1", expiresAt: new Date(Date.now() + 60_000), token: "t1", createdAt: new Date(), updatedAt: new Date() },
      user: { id: "u1", email: "Justin.Rizki@Pilar.sch.id", name: "Justin", emailVerified: true, role: "student", createdAt: new Date(), updatedAt: new Date() },
    } as never);
    const req = new Request("http://localhost/api/tka/me");
    const session = await requireAuthSession(req);
    expect(session?.email).toBe("justin.rizki@pilar.sch.id");
    expect(session?.role).toBe("student");
    expect(await requireAdminSession(req)).toBeNull();
  });

  it("allows verified DB role=admin on admin guard", async () => {
    vi.spyOn(auth.api, "getSession").mockResolvedValue({
      session: { id: "s2", userId: "u2", expiresAt: new Date(Date.now() + 60_000), token: "t2", createdAt: new Date(), updatedAt: new Date() },
      user: { id: "u2", email: "teacher@pilar.sch.id", name: "Teacher", emailVerified: true, role: "admin", createdAt: new Date(), updatedAt: new Date() },
    } as never);
    const req = new Request("http://localhost/api/admin/overview");
    const admin = await requireAdminSession(req);
    expect(admin?.email).toBe("teacher@pilar.sch.id");
    expect(admin?.role).toBe("admin");
  });

  it("enforces @pilar.sch.id server-side and rejects external domains", async () => {
    expect(assertAllowedSchoolEmail(" Ada@Pilar.sch.id ")).toBe("ada@pilar.sch.id");
    expect(() => assertAllowedSchoolEmail("ada@gmail.com")).toThrow();
    expect(() => assertAllowedSchoolEmail("ada@evil-pilar.sch.id")).toThrow();

    vi.spyOn(auth.api, "getSession").mockResolvedValue({
      session: { id: "s3", userId: "u3", expiresAt: new Date(Date.now() + 60_000), token: "t3", createdAt: new Date(), updatedAt: new Date() },
      user: { id: "u3", email: "outsider@gmail.com", name: "Outsider", emailVerified: true, role: "admin", createdAt: new Date(), updatedAt: new Date() },
    } as never);
    expect(await requireAccountEmail(new Request("http://localhost/api/tka/me"))).toBeNull();
  });
});
