import { NextResponse } from "next/server";
import Openfort from "@openfort/openfort-node";

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required`);
  }
  return value;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const otpCode =
      body && typeof body === "object" && "otp_code" in body
        ? String((body as { otp_code?: string }).otp_code ?? "")
        : "";

    void otpCode;

    const openfortSecretKey = requiredEnv("OPENFORT_SECRET_KEY");
    const shieldApiKey =
      process.env.OPENFORT_SHIELD_PUBLISHABLE_KEY ??
      process.env.NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY;
    if (!shieldApiKey) {
      throw new Error("OPENFORT_SHIELD_PUBLISHABLE_KEY is required");
    }
    const shieldApiSecret = requiredEnv("OPENFORT_SHIELD_SECRET_KEY");
    const encryptionShare = requiredEnv("OPENFORT_SHIELD_ENCRYPTION_SHARE");

    const openfort = new Openfort(openfortSecretKey);
    const session = await openfort.createEncryptionSession(
      shieldApiKey,
      shieldApiSecret,
      encryptionShare,
    );

    return NextResponse.json({ session });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "unable to create encryption session";
    return NextResponse.json(
      {
        error: "encryption_session_error",
        message,
      },
      { status: 500 },
    );
  }
}
