import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("collection.list", () => {
  it("returns a list of collections", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collection.list();

    expect(Array.isArray(result)).toBe(true);
    // Collections should have required fields
    if (result.length > 0) {
      expect(result[0]).toHaveProperty("id");
      expect(result[0]).toHaveProperty("slug");
      expect(result[0]).toHaveProperty("nameTr");
      expect(result[0]).toHaveProperty("nameEn");
    }
  });
});

describe("product.list", () => {
  it("returns a list of products", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.product.list();

    expect(Array.isArray(result)).toBe(true);
    // Products should have required fields
    if (result.length > 0) {
      expect(result[0]).toHaveProperty("id");
      expect(result[0]).toHaveProperty("slug");
      expect(result[0]).toHaveProperty("name");
      expect(result[0]).toHaveProperty("priceEur");
    }
  });
});

describe("product.byCollection", () => {
  it("returns products for a specific collection", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Get first collection
    const collections = await caller.collection.list();
    if (collections.length === 0) {
      // Skip if no collections exist
      return;
    }

    const result = await caller.product.byCollection({ collectionId: collections[0].id });

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("chat.send", () => {
  it("sends a message and receives a response", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.chat.send({
      sessionId: "test-session-123",
      message: "Merhaba",
      context: { currentPage: "home" }
    });

    expect(result).toHaveProperty("message");
    expect(typeof result.message).toBe("string");
    expect(result.message.length).toBeGreaterThan(0);
  }, 30000); // 30 second timeout for LLM call
});
