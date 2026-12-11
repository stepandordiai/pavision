const BOT_TOKEN = process.env.TELEGRAM_SUPPORT_BOT_TOKEN;
const ADMIN_CHAT_ID = process.env.TELEGRAM_SUPPORT_GROUP_CHAT_ID;

export function isTelegramConfigured(): boolean {
  return Boolean(BOT_TOKEN && ADMIN_CHAT_ID);
}

export async function sendTelegramMessage(
  text: string,
  options?: { replyMarkup?: object }
): Promise<{ ok: boolean; messageId?: number; error?: string }> {
  if (!BOT_TOKEN || !ADMIN_CHAT_ID) {
    return { ok: false, error: "Telegram support bot not configured" };
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: ADMIN_CHAT_ID,
          text,
          parse_mode: "HTML",
          ...options,
        }),
      }
    );

    const data = await res.json();
    if (!data.ok) {
      return { ok: false, error: data.description || "Telegram API error" };
    }
    return { ok: true, messageId: data.result?.message_id };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}

export async function answerCallbackQuery(
  callbackQueryId: string,
  text?: string
): Promise<void> {
  if (!BOT_TOKEN) return;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      callback_query_id: callbackQueryId,
      text,
    }),
  });
}
