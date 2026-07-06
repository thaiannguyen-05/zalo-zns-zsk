import type { HttpClient } from "../http";
import type { GenerateRSAKeyResponse, GetRSAKeyResponse } from "../types";

export class RSAResource {
  constructor(private readonly http: HttpClient) {}

  async generateKey(): Promise<GenerateRSAKeyResponse> {
    return this.http.get<GenerateRSAKeyResponse>("/rsa/key/gen");
  }

  async getKey(): Promise<GetRSAKeyResponse> {
    return this.http.get<GetRSAKeyResponse>("/rsa/key/get");
  }
}
