import { describe, it, expect } from "vitest";
import { ZaloClient } from "./client";

describe("ZaloClient", () => {
  it("creates client with required config", () => {
    const client = new ZaloClient({
      appId: "test_app_id",
      secretKey: "test_secret",
      accessToken: "test_token",
    });

    expect(client.template).toBeDefined();
    expect(client.rsa).toBeDefined();
    expect(client.messagePhone).toBeDefined();
    expect(client.messageUID).toBeDefined();
    expect(client.status).toBeDefined();
    expect(client.rating).toBeDefined();
  });

  it("can update access token", () => {
    const client = new ZaloClient({
      appId: "test_app_id",
      secretKey: "test_secret",
      accessToken: "initial_token",
    });

    expect(() => client.setAccessToken("new_token")).not.toThrow();
  });
});
