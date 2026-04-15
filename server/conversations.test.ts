import { describe, it, expect } from "vitest";
import * as db from "./db";

describe("Conversations Database", () => {
  it("should create a conversation", async () => {
    const result = await db.createConversation(
      1,
      "Test Conversation",
      "You are a helpful assistant."
    );
    expect(result).toBeDefined();
  });

  it("should get user conversations", async () => {
    const conversations = await db.getUserConversations(1);
    expect(Array.isArray(conversations)).toBe(true);
  });

  it("should add a message to conversation", async () => {
    const conversations = await db.getUserConversations(1);
    if (conversations.length > 0) {
      const result = await db.addMessage(
        conversations[0].id,
        "user",
        "Hello, AI!"
      );
      expect(result).toBeDefined();
    }
  });

  it("should get conversation messages", async () => {
    const conversations = await db.getUserConversations(1);
    if (conversations.length > 0) {
      const messages = await db.getConversationMessages(conversations[0].id);
      expect(Array.isArray(messages)).toBe(true);
    }
  });

  it("should create or update system config", async () => {
    const result = await db.createOrUpdateSystemConfig(1, {
      defaultSystemPrompt: "You are AI.OS",
      defaultModel: "openai/gpt-3.5-turbo",
    });
    expect(result).toBeDefined();
  });

  it("should get system config", async () => {
    const config = await db.getSystemConfig(1);
    expect(config).toBeDefined();
    expect(config?.userId).toBe(1);
  });
});
