export function extractOpenfortEmail(user: unknown): string | null {
  if (!user || typeof user !== "object") return null;

  const candidate = (user as Record<string, unknown>).email;
  if (typeof candidate === "string" && candidate.includes("@")) {
    return candidate.trim().toLowerCase();
  }

  return null;
}

export function buildExternalUserId(input: {
  email: string | null;
  walletAddress: string;
  prefix?: string;
}): string {
  const prefix = (input.prefix ?? "openfort-demo").trim() || "openfort-demo";
  if (input.email) {
    const normalized = input.email.trim().toLowerCase();
    return `${prefix}:${normalized}`;
  }

  const normalizedWallet = input.walletAddress.trim();
  return `${prefix}:wallet:${normalizedWallet}`;
}
