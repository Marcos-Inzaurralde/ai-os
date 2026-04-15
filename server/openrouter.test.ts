import { describe, it, expect } from "vitest";
import { testOpenRouterConnection } from "./openrouter";

describe("OpenRouter Integration", () => {
  it("should connect to OpenRouter API successfully", async () => {
    const isConnected = await testOpenRouterConnection();
    expect(isConnected).toBe(true);
  }, { timeout: 30000 });
});
