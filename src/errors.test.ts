import { describe, it, expect } from "vitest";
import { ZaloError, ZaloErrorCode } from "./errors";

describe("ZaloError", () => {
  it("creates error with message and code", () => {
    const error = new ZaloError(
      "Test error",
      ZaloErrorCode.INVALID_PHONE,
      400,
      { data: null, error: 400, message: "Test error" }
    );

    expect(error.message).toBe("Test error");
    expect(error.code).toBe(ZaloErrorCode.INVALID_PHONE);
    expect(error.statusCode).toBe(400);
    expect(error.name).toBe("ZaloError");
  });

  it("creates from API response", () => {
    const response = {
      data: null,
      error: 400,
      message: "Invalid phone number",
    };
    const error = ZaloError.fromApiResponse(response, 400);

    expect(error.code).toBe("400");
    expect(error.statusCode).toBe(400);
    expect(error.raw).toBe(response);
  });

  it("creates from HTTP 401 error", () => {
    const error = ZaloError.fromHttpError(401);

    expect(error.code).toBe(ZaloErrorCode.UNAUTHORIZED);
    expect(error.statusCode).toBe(401);
  });

  it("creates from HTTP 429 error", () => {
    const error = ZaloError.fromHttpError(429);

    expect(error.code).toBe(ZaloErrorCode.RATE_LIMITED);
    expect(error.statusCode).toBe(429);
  });

  it("creates from HTTP 500 error", () => {
    const error = ZaloError.fromHttpError(500);

    expect(error.code).toBe(ZaloErrorCode.SERVER_ERROR);
    expect(error.statusCode).toBe(500);
  });

  it("is instanceof Error", () => {
    const error = new ZaloError(
      "test",
      "TEST",
      500,
      { data: null, error: 500, message: "test" }
    );

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ZaloError);
  });
});
