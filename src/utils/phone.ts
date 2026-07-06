import { createHash } from "node:crypto";

const VN_PHONE_REGEX = /^(?:0|84)(\d{9,10})$/;

export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s\-().]/g, "");

  if (cleaned.startsWith("84")) {
    return cleaned;
  }

  if (cleaned.startsWith("0")) {
    return "84" + cleaned.slice(1);
  }

  if (VN_PHONE_REGEX.test(cleaned)) {
    const digits = cleaned.replace(/^(?:0|84)/, "");
    return "84" + digits;
  }

  return cleaned;
}

export function isValidPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  return /^84\d{9,10}$/.test(normalized);
}

export function hashPhone(phone: string): string {
  const normalized = normalizePhone(phone);
  return createHash("sha256").update(normalized).digest("hex");
}
