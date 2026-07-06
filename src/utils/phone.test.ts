import { describe, it, expect } from "vitest";
import { normalizePhone, isValidPhone, hashPhone } from "./phone";

describe("normalizePhone", () => {
  it("normalizes 0-prefixed phone to 84 prefix", () => {
    expect(normalizePhone("0912345678")).toBe("84912345678");
  });

  it("keeps 84-prefixed phone as-is", () => {
    expect(normalizePhone("84912345678")).toBe("84912345678");
  });

  it("strips spaces and dashes", () => {
    expect(normalizePhone("0912 345 678")).toBe("84912345678");
    expect(normalizePhone("0912-345-678")).toBe("84912345678");
  });

  it("handles phone with parentheses", () => {
    expect(normalizePhone("(091) 234-5678")).toBe("84912345678");
  });

  it("handles 10-digit phone", () => {
    expect(normalizePhone("0912345678")).toBe("84912345678");
  });

  it("handles 11-digit phone", () => {
    expect(normalizePhone("09123456789")).toBe("849123456789");
  });
});

describe("isValidPhone", () => {
  it("returns true for valid 0-prefixed phone", () => {
    expect(isValidPhone("0912345678")).toBe(true);
  });

  it("returns true for valid 84-prefixed phone", () => {
    expect(isValidPhone("84912345678")).toBe(true);
  });

  it("returns false for too short phone", () => {
    expect(isValidPhone("091234567")).toBe(false);
  });

  it("returns false for non-numeric", () => {
    expect(isValidPhone("091234567a")).toBe(false);
  });
});

describe("hashPhone", () => {
  it("produces consistent SHA256 hash", () => {
    const hash1 = hashPhone("0912345678");
    const hash2 = hashPhone("84912345678");
    expect(hash1).toBe(hash2);
  });

  it("returns 64-char hex string", () => {
    const hash = hashPhone("0912345678");
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it("normalizes before hashing", () => {
    const hash = hashPhone("0912 345 678");
    expect(hash).toBe(hashPhone("0912345678"));
  });
});
