export interface ZaloClientConfig {
  appId: string;
  secretKey: string;
  accessToken: string;
  refreshToken?: string;
  baseUrl?: string;
  timeout?: number;
  retries?: number;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}
