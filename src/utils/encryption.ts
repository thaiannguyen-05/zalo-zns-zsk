import { publicEncrypt } from "node:crypto";

const RSA_CIPHER = "RSA/ECB/OAEPWithSHA-256AndMGF1Padding";

export function encryptWithPublicKey(
  data: string,
  publicKeyPem: string
): string {
  const buffer = Buffer.from(data, "utf-8");
  const encrypted = publicEncrypt(
    {
      key: publicKeyPem,
      padding: 4, // RSA_PKCS1_OAEP_PADDING
      oaepHash: "sha256",
    },
    buffer
  );
  return encrypted.toString("base64");
}

export function encryptTemplateData(
  templateData: Record<string, string>,
  publicKeyPem: string
): Record<string, string> {
  const encrypted: Record<string, string> = {};
  for (const [key, value] of Object.entries(templateData)) {
    encrypted[key] = encryptWithPublicKey(value, publicKeyPem);
  }
  return encrypted;
}

export { RSA_CIPHER };
