import { describe, expect, it, vi } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";

// Mock the LLM invocation
vi.mock("../_core/llm", () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    choices: [
      {
        message: {
          content: "The Pro Wireless Adapter is our best seller at $89.99. It connects in under 10 seconds and works with any car that has factory wired CarPlay.",
        },
      },
    ],
  }),
}));

function createMockContext(): TrpcContext {
  return {
    user: null, // Public procedure, no auth required
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("chat.sendMessage", () => {
  it("returns a successful AI response", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chat.sendMessage({
      messages: [
        {
          role: "user",
          content: "What's your best wireless CarPlay adapter?",
        },
      ],
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Pro Wireless Adapter");
    expect(result.message).toContain("$89.99");
  });

  it("handles multiple conversation turns", async () => {
    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chat.sendMessage({
      messages: [
        {
          role: "user",
          content: "Tell me about wireless adapters",
        },
        {
          role: "assistant",
          content: "We have several great options!",
        },
        {
          role: "user",
          content: "Which one is fastest?",
        },
      ],
    });

    expect(result.success).toBe(true);
    expect(typeof result.message).toBe("string");
  });
});
