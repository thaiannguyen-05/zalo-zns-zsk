import type { HttpClient } from "../http";
import type {
  SendPhoneMessageRequest,
  SendHashPhoneMessageRequest,
  SendRSAEncryptedMessageRequest,
  PhoneMessageResponse,
} from "../types";
import { normalizePhone } from "../utils/phone";
import { encryptTemplateData } from "../utils/encryption";

export class MessagePhoneResource {
  private rsaPublicKey: string | null = null;

  constructor(private readonly http: HttpClient) {}

  async send(request: SendPhoneMessageRequest): Promise<PhoneMessageResponse> {
    return this.http.post<PhoneMessageResponse>("/message/template", {
      phone: normalizePhone(request.phone),
      template_id: request.templateId,
      template_data: request.templateData,
      ...(request.trackingId ? { tracking_id: request.trackingId } : {}),
      ...(request.mode ? { mode: request.mode } : {}),
    });
  }

  async sendHash(
    request: SendHashPhoneMessageRequest
  ): Promise<PhoneMessageResponse> {
    return this.http.post<PhoneMessageResponse>(
      "/message/template/hashphone",
      {
        phone: request.hash,
        template_id: request.templateId,
        template_data: request.templateData,
        ...(request.trackingId ? { tracking_id: request.trackingId } : {}),
      }
    );
  }

  async sendEncrypted(
    request: SendRSAEncryptedMessageRequest
  ): Promise<PhoneMessageResponse> {
    const publicKey = await this.getOrFetchPublicKey();
    const encryptedData = encryptTemplateData(request.templateData, publicKey);

    return this.http.post<PhoneMessageResponse>("/rsa/message/template", {
      phone: normalizePhone(request.phone),
      template_id: request.templateId,
      template_data: encryptedData,
      ...(request.trackingId ? { tracking_id: request.trackingId } : {}),
    });
  }

  private async getOrFetchPublicKey(): Promise<string> {
    if (this.rsaPublicKey) {
      return this.rsaPublicKey;
    }
    const response = await this.http.get<{ public_key: string }>(
      "/rsa/key/get"
    );
    this.rsaPublicKey = response.public_key;
    return this.rsaPublicKey;
  }

  setRSAPublicKey(key: string): void {
    this.rsaPublicKey = key;
  }

  clearRSACache(): void {
    this.rsaPublicKey = null;
  }
}
