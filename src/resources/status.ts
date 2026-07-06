import type { HttpClient } from "../http";
import type {
  GetMessageStatusParams,
  MessageStatusResponse,
  QuotaInfo,
  QualityInfo,
} from "../types";

export class StatusResource {
  constructor(private readonly http: HttpClient) {}

  async getMessage(
    params: GetMessageStatusParams
  ): Promise<MessageStatusResponse> {
    return this.http.get<MessageStatusResponse>("/message/status", {
      msg_id: params.messageId,
    });
  }

  async getQuota(): Promise<QuotaInfo> {
    return this.http.get<QuotaInfo>("/message/quota");
  }

  async getQuality(params?: { oaId?: string }): Promise<QualityInfo> {
    return this.http.get<QualityInfo>("/quality", {
      ...(params?.oaId ? { oa_id: params.oaId } : {}),
    });
  }
}
