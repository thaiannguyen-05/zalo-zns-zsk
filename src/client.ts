import { HttpClient } from "./http";
import { TemplateResource } from "./resources/template";
import { RSAResource } from "./resources/rsa";
import { MessagePhoneResource } from "./resources/message-phone";
import { MessageUIDResource } from "./resources/message-uid";
import { StatusResource } from "./resources/status";
import { RatingResource } from "./resources/rating";
import type { ZaloClientConfig } from "./types";

const UID_BASE_URL = "https://openapi.zalo.me";

export class ZaloClient {
  readonly template: TemplateResource;
  readonly rsa: RSAResource;
  readonly messagePhone: MessagePhoneResource;
  readonly messageUID: MessageUIDResource;
  readonly status: StatusResource;
  readonly rating: RatingResource;

  private readonly http: HttpClient;
  private readonly uidHttp: HttpClient;

  constructor(config: ZaloClientConfig) {
    this.http = new HttpClient({
      accessToken: config.accessToken,
      baseUrl: config.baseUrl,
      timeout: config.timeout,
      retries: config.retries,
    });

    this.uidHttp = new HttpClient({
      accessToken: config.accessToken,
      baseUrl: UID_BASE_URL,
      timeout: config.timeout,
      retries: config.retries,
    });

    this.template = new TemplateResource(this.http);
    this.rsa = new RSAResource(this.http);
    this.messagePhone = new MessagePhoneResource(this.http);
    this.messageUID = new MessageUIDResource(this.uidHttp);
    this.status = new StatusResource(this.http);
    this.rating = new RatingResource(this.http);
  }

  setAccessToken(token: string): void {
    this.http.setAccessToken(token);
    this.uidHttp.setAccessToken(token);
  }
}
