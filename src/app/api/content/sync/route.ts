import { NextResponse } from "next/server";
import { syncContent } from "@/lib/content-pack";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Open this address after dropping a new content pack into the Blob store. */
export async function GET() {
  try {
    return NextResponse.json({ status: await syncContent() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[content] sync failed", error);
    return NextResponse.json({ status: "failed" }, { status: 500 });
  }
}
