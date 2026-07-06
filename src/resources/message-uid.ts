import type { HttpClient } from "../http";
import type { SendUIDMessageRequest, UIDMessageResponse } from "../types";

export class MessageUIDResource {
  private uidHttp: HttpClient;

  constructor(http: HttpClient) {
    this.uidHttp = http;
  }

  setUIDClient(uidHttp: HttpClient): void {
    this.uidHttp = uidHttp;
  }

  async send(request: SendUIDMessageRequest): Promise<UIDMessageResponse> {
    return this.uidHttp.post<UIDMessageResponse>(
      "https://openapi.zalo.me/v3.0/oa/message/template",
      {
        user_id: request.userId,
        template_id: request.templateId,
        template_data: request.templateData,
      }
    );
  }
}
