import { NextResponse } from "next/server";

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

    void requiredEnv("OPENFORT_SECRET_KEY");
    const shieldApiKey =
      process.env.OPENFORT_SHIELD_PUBLISHABLE_KEY ??
      process.env.NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY;
    if (!shieldApiKey) {
      throw new Error("OPENFORT_SHIELD_PUBLISHABLE_KEY is required");
    }
    const shieldApiSecret = requiredEnv("OPENFORT_SHIELD_SECRET_KEY");
    const encryptionShare = requiredEnv("OPENFORT_SHIELD_ENCRYPTION_SHARE");
    const response = await fetch(
      "https://shield.openfort.io/project/encryption-session",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": shieldApiKey,
          "x-api-secret": shieldApiSecret,
        },
        body: JSON.stringify({ encryption_part: encryptionShare }),
        cache: "no-store",
      },
    );

    const payload = (await response.json().catch(() => ({}))) as {
      message?: string;
      session_id?: string;
      code?: string;
    };
    if (!response.ok || !payload.session_id) {
      const detail =
        payload.message ?? `Shield returned ${response.status}`;
      throw new Error(detail);
    }
    const session = payload.session_id;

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
