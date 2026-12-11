import { NextRequest, NextResponse } from "next/server";
import {
  addMessage,
  getSessionFromTelegramMessage,
  listActiveSessions,
} from "@/lib/store";
import { answerCallbackQuery } from "@/lib/telegram";

// Telegram will POST updates here.
// Set webhook with:
// curl "https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://yourdomain.com/api/telegram/webhook"

export async function POST(req: NextRequest) {
  try {
    const update = await req.json();

    if (update.message) {
      const msg = update.message;
      const chatId = String(msg.chat?.id ?? "");
      const adminChatId = process.env.TELEGRAM_SUPPORT_GROUP_CHAT_ID;

      // Only process messages coming from the configured admin chat / group
      if (adminChatId && chatId !== String(adminChatId)) {
        return NextResponse.json({ ok: true });
      }

      // Get the name of the team member who replied
      const from = msg.from;
      let agentName = "Podpora";
      if (from) {
        const parts = [from.first_name, from.last_name].filter(Boolean);
        if (parts.length > 0) {
          agentName = parts.join(" ");
        } else if (from.username) {
          agentName = from.username;
        }
      }

      let sessionId: string | undefined;
      let replyText: string | undefined =
        typeof msg.text === "string" ? msg.text.trim() : undefined;

      // Best path: admin replied to one of our bot messages
      const replyToId = msg.reply_to_message?.message_id;
      if (replyToId) {
        sessionId = getSessionFromTelegramMessage(replyToId);
      }

      // Fallback: /reply <sessionId> your message here
      if (!sessionId && replyText?.startsWith("/reply ")) {
        const rest = replyText.slice(7).trim();
        const spaceIdx = rest.indexOf(" ");
        if (spaceIdx > 0) {
          sessionId = rest.slice(0, spaceIdx).trim();
          replyText = rest.slice(spaceIdx + 1).trim();
        }
      }

      // Another fallback: look for full UUID in the replied text
      if (!sessionId && msg.reply_to_message?.text) {
        const uuidMatch = msg.reply_to_message.text.match(
          /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
        );
        if (uuidMatch) {
          sessionId = uuidMatch[0];
        }
      }

      if (sessionId && replyText) {
        const sessions = listActiveSessions();
        const exists = sessions.some((s) => s.id === sessionId);

        if (exists) {
          // Save the reply with the team member's real name
          addMessage(sessionId, "admin", replyText, agentName);
        } else {
          console.warn("Session not found or expired:", sessionId);
        }
      }
    }

    if (update.callback_query) {
      await answerCallbackQuery(update.callback_query.id);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}

export async function GET() {
  return NextResponse.json({
    status: "Telegram webhook endpoint is live",
    hint: "Point your bot webhook to this URL",
  });
}
