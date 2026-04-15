import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, conversations, messages, systemConfigs, Conversation, Message, SystemConfig } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Conversations ============

export async function createConversation(userId: number, title: string, systemPrompt: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(conversations).values({
    userId,
    title,
    systemPrompt,
  });

  return result;
}

export async function getUserConversations(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(conversations).where(eq(conversations.userId, userId)).orderBy(conversations.createdAt);
}

export async function getConversationById(conversationId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(conversations).where(
    and(eq(conversations.id, conversationId), eq(conversations.userId, userId))
  ).limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function updateConversation(conversationId: number, userId: number, updates: Partial<Conversation>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.update(conversations).set(updates).where(
    and(eq(conversations.id, conversationId), eq(conversations.userId, userId))
  );
}

export async function deleteConversation(conversationId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Delete all messages first
  await db.delete(messages).where(eq(messages.conversationId, conversationId));

  // Then delete conversation
  return await db.delete(conversations).where(
    and(eq(conversations.id, conversationId), eq(conversations.userId, userId))
  );
}

// ============ Messages ============

export async function addMessage(conversationId: number, role: "user" | "assistant" | "system", content: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(messages).values({
    conversationId,
    role,
    content,
  });
}

export async function getConversationMessages(conversationId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(messages).where(eq(messages.conversationId, conversationId)).orderBy(messages.createdAt);
}

// ============ System Config ============

export async function getSystemConfig(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(systemConfigs).where(eq(systemConfigs.userId, userId)).limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function createOrUpdateSystemConfig(userId: number, config: Partial<SystemConfig>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await getSystemConfig(userId);

  if (existing) {
    return await db.update(systemConfigs).set(config).where(eq(systemConfigs.userId, userId));
  } else {
    return await db.insert(systemConfigs).values({
      userId,
      defaultSystemPrompt: config.defaultSystemPrompt || "You are AI.OS, a helpful AI assistant.",
      defaultModel: config.defaultModel || "openai/gpt-3.5-turbo",
      defaultTemperature: config.defaultTemperature?.toString() || "0.70",
      defaultMaxTokens: config.defaultMaxTokens || 2048,
    });
  }
}
