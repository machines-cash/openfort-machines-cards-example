import { describe, expect, it } from "vitest";
import {
  buildExternalUserId,
  extractOpenfortEmail,
} from "@/lib/openfort/session-identity";

describe("openfort session identity", () => {
  it("extracts email from user.email", () => {
    const email = extractOpenfortEmail({
      email: "Demo@Machines.Cash",
    });

    expect(email).toBe("demo@machines.cash");
  });

  it("returns null when email is missing", () => {
    const email = extractOpenfortEmail({ id: "user_123" });
    expect(email).toBeNull();
  });

  it("builds email-based external user id", () => {
    const userId = buildExternalUserId({
      prefix: "openfort-demo",
      email: "alice@example.com",
      walletAddress: "0xabc",
    });

    expect(userId).toBe("openfort-demo:alice@example.com");
  });

  it("falls back to wallet-based external user id", () => {
    const userId = buildExternalUserId({
      prefix: "openfort-demo",
      email: null,
      walletAddress: "0xabc",
    });

    expect(userId).toBe("openfort-demo:wallet:0xabc");
  });
});
