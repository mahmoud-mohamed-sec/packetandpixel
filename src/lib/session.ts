import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "pp_session";
const MAX_AGE = 60 * 60 * 24 * 14;
const PENDING = "pp_2fa";

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SESSION_SECRET must be set to at least 32 characters.");
    }
    return new TextEncoder().encode("dev-only-secret-change-me-0123456789abcdef");
  }
  return new TextEncoder().encode(value);
}

export type SessionPayload = { uid: string; role: "student" | "admin"; sv: number };

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function readSession(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (typeof payload.uid !== "string") return null;
    return {
      uid: payload.uid,
      role: payload.role === "admin" ? "admin" : "student",
      sv: typeof payload.sv === "number" ? payload.sv : 0,
    };
  } catch {
    return null;
  }
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export const SESSION_COOKIE = COOKIE;

/* Between the password step and the 2FA code the visitor holds only this short-lived cookie, never a session. */
export type PendingTwoFactor = { uid: string; next: string; lang: string };

export async function createPending(p: PendingTwoFactor) {
  const token = await new SignJWT({ ...p, purpose: "2fa" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(secret());
  (await cookies()).set(PENDING, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 300,
  });
}

export async function readPending(): Promise<PendingTwoFactor | null> {
  const token = (await cookies()).get(PENDING)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.purpose !== "2fa" || typeof payload.uid !== "string") return null;
    return { uid: payload.uid, next: String(payload.next ?? ""), lang: String(payload.lang ?? "ar") };
  } catch {
    return null;
  }
}

export async function clearPending() {
  (await cookies()).delete(PENDING);
}

/* ---- Timed exams: the server decides when an exam started, so a changed browser clock gives no extra time. ---- */

/** Signed proof that this student started this exam; it carries the deadline and cannot be edited. */
export async function signExamToken(userId: string, lessonId: string, minutes: number) {
  const deadline = Date.now() + minutes * 60_000;
  const token = await new SignJWT({ lid: lessonId, dl: deadline })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setAudience("exam")
    .setIssuedAt()
    .setExpirationTime(Math.floor(deadline / 1000) + 3600)
    .sign(secret());
  return { token, deadline, now: Date.now() };
}

export async function verifyExamToken(token: string, userId: string, lessonId: string): Promise<{ deadline: number } | null> {
  try {
    const { payload } = await jwtVerify(token, secret(), { audience: "exam", algorithms: ["HS256"] });
    if (payload.sub !== userId || payload.lid !== lessonId || typeof payload.dl !== "number") return null;
    return { deadline: payload.dl };
  } catch {
    return null;
  }
}
