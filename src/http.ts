import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { ZaloError } from "./errors";
import type { ZaloResponse } from "./types";

export interface HttpClientConfig {
  accessToken: string;
  baseUrl?: string;
  timeout?: number;
  retries?: number;
}

const DEFAULT_BASE_URL = "https://business.openapi.zalo.me";
const DEFAULT_TIMEOUT = 30_000;
const DEFAULT_RETRIES = 3;

export class HttpClient {
  private readonly instance: AxiosInstance;
  private readonly retries: number;

  constructor(config: HttpClientConfig) {
    this.retries = config.retries ?? DEFAULT_RETRIES;
    this.instance = axios.create({
      baseURL: config.baseUrl ?? DEFAULT_BASE_URL,
      timeout: config.timeout ?? DEFAULT_TIMEOUT,
      headers: {
        "Content-Type": "application/json",
        access_token: config.accessToken,
      },
    });
  }

  setAccessToken(token: string): void {
    this.instance.defaults.headers.access_token = token;
  }

  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    return this.request<T>("GET", url, { params });
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    return this.request<T>("POST", url, { data });
  }

  async put<T>(url: string, data?: unknown): Promise<T> {
    return this.request<T>("PUT", url, { data });
  }

  async upload<T>(url: string, formData: FormData): Promise<T> {
    return this.request<T>("POST", url, {
      data: formData,
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  private async request<T>(
    method: string,
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    let lastError: Error | undefined;

    for (let attempt = 0; attempt <= this.retries; attempt++) {
      try {
        const response = await this.instance.request<ZaloResponse<T>>({
          method,
          url,
          ...config,
        });

        const body = response.data;

        if (body.error !== 0) {
          throw ZaloError.fromApiResponse(body, response.status);
        }

        return body.data;
      } catch (error) {
        lastError = error as Error;

        if (error instanceof ZaloError) {
          if (error.statusCode === 429 || error.statusCode >= 500) {
            if (attempt < this.retries) {
              await this.delay(attempt);
              continue;
            }
          }
          throw error;
        }

        if (axios.isAxiosError(error)) {
          const status = error.response?.status ?? 0;
          if (status === 429 || status >= 500) {
            if (attempt < this.retries) {
              await this.delay(attempt);
              continue;
            }
            throw ZaloError.fromHttpError(status, error.message);
          }
          throw ZaloError.fromHttpError(status, error.message);
        }

        throw error;
      }
    }

    throw lastError;
  }

  private delay(attempt: number): Promise<void> {
    const ms = Math.min(1000 * 2 ** attempt, 10_000);
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
