import { NextResponse } from "next/server";
import { sendInactiveReminders } from "@/lib/extras";

export const dynamic = "force-dynamic";

/**
 * Daily come-back reminders. Call it from a scheduler with the secret from CRON_SECRET in .env:
 *   Authorization: Bearer <CRON_SECRET>   (Vercel Cron sends this header by itself)
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const result = await sendInactiveReminders();
  return NextResponse.json(result);
}
