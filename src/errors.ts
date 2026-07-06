import type { ZaloResponse } from "./types";

export enum ZaloErrorCode {
  OA_NOT_FOUND = "ERR_ZNS_OA_404",
  INVALID_OA = "ERR_ZNS_INVALID_OA",
  INVALID_PHONE = "ERR_ZNS_INVALID_PHONE_NUMBER",
  EXCEEDED_LIMIT = "ERR_ZNS_EXCEEDED_LIMIT_IN_DAY",
  INSUFFICIENT_BALANCE = "ERR_ZNS_OA_NOT_ENOUGH_BALANCE",
  INVALID_TEMPLATE = "ERR_ZNS_INVALID_TEMPLATE",
  PROHIBITED_TIMEFRAME = "ERR_ZNS_PROHIBITED_TIMEFRAME",
  REQUIRED_KEYWORDS = "ERR_ZNS_REQUIRED_KEYWORDS",
  QR_CREATION_FAILED = "ERR_ZNS_CODE_1123",
  INVALID_KEYWORD_FORMAT = "ERR_ZNS_CODE_1124",
  TEMPLATE_NOT_FOUND = "ERR_ZNS_TEMPLATE_NOT_FOUND",
  TEMPLATE_REJECTED = "ERR_ZNS_TEMPLATE_REJECTED",
  TEMPLATE_DEACTIVATED = "ERR_ZNS_TEMPLATE_DEACTIVATED",
  UNAUTHORIZED = "ERR_UNAUTHORIZED",
  FORBIDDEN = "ERR_FORBIDDEN",
  NOT_FOUND = "ERR_NOT_FOUND",
  RATE_LIMITED = "ERR_RATE_LIMITED",
  SERVER_ERROR = "ERR_SERVER_ERROR",
}

const ERROR_MESSAGES: Record<string, string> = {
  [ZaloErrorCode.OA_NOT_FOUND]: "Official Account not found",
  [ZaloErrorCode.INVALID_OA]: "Invalid Official Account",
  [ZaloErrorCode.INVALID_PHONE]: "Invalid phone number",
  [ZaloErrorCode.EXCEEDED_LIMIT]: "Exceeded daily sending limit",
  [ZaloErrorCode.INSUFFICIENT_BALANCE]: "Insufficient account balance",
  [ZaloErrorCode.INVALID_TEMPLATE]: "Invalid template",
  [ZaloErrorCode.PROHIBITED_TIMEFRAME]: "Sending restricted (06:00-22:00 UTC+7)",
  [ZaloErrorCode.REQUIRED_KEYWORDS]: "Template keywords mismatch",
  [ZaloErrorCode.QR_CREATION_FAILED]: "QR code creation failed",
  [ZaloErrorCode.INVALID_KEYWORD_FORMAT]: "Invalid keyword format",
  [ZaloErrorCode.TEMPLATE_NOT_FOUND]: "Template not found",
  [ZaloErrorCode.TEMPLATE_REJECTED]: "Template rejected by Zalo",
  [ZaloErrorCode.TEMPLATE_DEACTIVATED]: "Template deactivated",
  [ZaloErrorCode.UNAUTHORIZED]: "Unauthorized — invalid or expired token",
  [ZaloErrorCode.FORBIDDEN]: "Forbidden — insufficient permissions",
  [ZaloErrorCode.NOT_FOUND]: "Resource not found",
  [ZaloErrorCode.RATE_LIMITED]: "Rate limited — too many requests",
  [ZaloErrorCode.SERVER_ERROR]: "Zalo server error",
};

export class ZaloError extends Error {
  readonly code: ZaloErrorCode | string;
  readonly raw: ZaloResponse<unknown>;
  readonly statusCode: number;

  constructor(
    message: string,
    code: ZaloErrorCode | string,
    statusCode: number,
    raw: ZaloResponse<unknown>
  ) {
    super(message);
    this.name = "ZaloError";
    this.code = code;
    this.statusCode = statusCode;
    this.raw = raw;
  }

  static fromApiResponse(
    response: ZaloResponse<unknown>,
    statusCode: number
  ): ZaloError {
    const code = String(response.error);
    const message =
      ERROR_MESSAGES[code] || response.message || `Zalo API error: ${code}`;
    return new ZaloError(message, code, statusCode, response);
  }

  static fromHttpError(
    statusCode: number,
    message?: string
  ): ZaloError {
    const code =
      statusCode === 401
        ? ZaloErrorCode.UNAUTHORIZED
        : statusCode === 403
          ? ZaloErrorCode.FORBIDDEN
          : statusCode === 404
            ? ZaloErrorCode.NOT_FOUND
            : statusCode === 429
              ? ZaloErrorCode.RATE_LIMITED
              : statusCode >= 500
                ? ZaloErrorCode.SERVER_ERROR
                : `HTTP_${statusCode}`;
    const errorMsg =
      message || ERROR_MESSAGES[code] || `HTTP error ${statusCode}`;
    return new ZaloError(errorMsg, code, statusCode, {
      data: null,
      error: statusCode,
      message: errorMsg,
    });
  }
}
