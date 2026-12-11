import { NextRequest, NextResponse } from "next/server";
import { getMessages } from "@/lib/store";

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId");
  const after = req.nextUrl.searchParams.get("after");

  if (!sessionId) {
    return NextResponse.json(
      { error: "sessionId is required" },
      { status: 400 }
    );
  }

  const afterTs = after ? parseInt(after, 10) : undefined;
  const messages = getMessages(sessionId, Number.isFinite(afterTs) ? afterTs : undefined);

  return NextResponse.json({
    messages,
  });
}
