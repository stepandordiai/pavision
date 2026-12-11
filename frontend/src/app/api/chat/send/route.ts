import { NextRequest, NextResponse } from "next/server";
import { addMessage, getOrCreateSession, linkTelegramMessage } from "@/lib/store";
import { isTelegramConfigured, sendTelegramMessage } from "@/lib/telegram";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, message, name } = body;

    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json(
        { error: "sessionId is required" },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "message is required" },
        { status: 400 }
      );
    }

    const text = message.trim().slice(0, 4000);
    const visitorName =
      typeof name === "string" ? name.trim().slice(0, 50) : undefined;

    // Store visitor message
    const stored = addMessage(sessionId, "visitor", text, visitorName);
    getOrCreateSession(sessionId, visitorName);

    // Forward to Telegram admin
    if (isTelegramConfigured()) {
      const telegramText = [
        `<b>💬 New message</b>`,
        ``,
        `<b>Session:</b> <code>${sessionId}</code>`,
        visitorName ? `<b>Name:</b> ${escapeHtml(visitorName)}` : null,
        ``,
        escapeHtml(text),
        ``,
        `<i>↩️ Reply to this message to answer the visitor.</i>`,
      ]
        .filter(Boolean)
        .join("\n");

      const result = await sendTelegramMessage(telegramText);

      if (result.ok && result.messageId) {
        linkTelegramMessage(result.messageId, sessionId);
      } else if (!result.ok) {
        console.error("Telegram send failed:", result.error);
      }
    } else {
      console.warn("Telegram not configured – message only stored locally");
    }

    return NextResponse.json({
      ok: true,
      message: stored,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
