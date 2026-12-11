// Simple in-memory store for chat sessions.
// NOTE: This resets when the server restarts. For production use Redis, Postgres, or similar.

export type Message = {
  id: string;
  role: "visitor" | "admin" | "system";
  text: string;
  timestamp: number;
  name?: string;
};

export type Session = {
  id: string;
  name?: string;
  messages: Message[];
  createdAt: number;
  lastActivity: number;
};

// Global store (survives hot reload in dev better with this pattern)
const globalForStore = globalThis as unknown as {
  chatStore: Map<string, Session> | undefined;
  telegramMsgToSession: Map<number, string> | undefined;
};

const store = globalForStore.chatStore ?? new Map<string, Session>();
const telegramMsgToSession =
  globalForStore.telegramMsgToSession ?? new Map<number, string>();

if (process.env.NODE_ENV !== "production") {
  globalForStore.chatStore = store;
  globalForStore.telegramMsgToSession = telegramMsgToSession;
}

export function getOrCreateSession(sessionId: string, name?: string): Session {
  let session = store.get(sessionId);
  if (!session) {
    session = {
      id: sessionId,
      name,
      messages: [],
      createdAt: Date.now(),
      lastActivity: Date.now(),
    };
    store.set(sessionId, session);
  } else if (name && !session.name) {
    session.name = name;
  }
  session.lastActivity = Date.now();
  return session;
}

export function addMessage(
  sessionId: string,
  role: Message["role"],
  text: string,
  name?: string
): Message {
  const session = getOrCreateSession(sessionId, name);
  const message: Message = {
    id: crypto.randomUUID(),
    role,
    text,
    timestamp: Date.now(),
    name: name || session.name,
  };
  session.messages.push(message);
  session.lastActivity = Date.now();
  return message;
}

export function getMessages(sessionId: string, afterTimestamp?: number): Message[] {
  const session = store.get(sessionId);
  if (!session) return [];
  if (afterTimestamp) {
    return session.messages.filter((m) => m.timestamp > afterTimestamp);
  }
  return session.messages;
}

export function getSession(sessionId: string): Session | undefined {
  return store.get(sessionId);
}

export function listActiveSessions(maxAgeMs = 1000 * 60 * 60 * 24): Session[] {
  const now = Date.now();
  return Array.from(store.values()).filter(
    (s) => now - s.lastActivity < maxAgeMs
  );
}

/** Remember which Telegram message belongs to which web session */
export function linkTelegramMessage(telegramMessageId: number, sessionId: string) {
  telegramMsgToSession.set(telegramMessageId, sessionId);
}

export function getSessionFromTelegramMessage(
  telegramMessageId: number
): string | undefined {
  return telegramMsgToSession.get(telegramMessageId);
}
