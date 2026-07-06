import type { ReadStream } from "node:fs";
import type { HttpClient } from "../http";
import type {
  GetTemplatesParams,
  GetTemplateDetailParams,
  TemplateDetail,
  GetRatingParams,
  RatingInfo,
  UploadImageResponse,
} from "../types";
import type { GetTemplatesResponse } from "../types/template";

export class TemplateResource {
  constructor(private readonly http: HttpClient) {}

  async list(params?: GetTemplatesParams): Promise<GetTemplatesResponse> {
    return this.http.get<GetTemplatesResponse>("/template/all", {
      offset: params?.offset ?? 0,
      limit: params?.limit ?? 30,
      ...(params?.status ? { status: params.status } : {}),
    });
  }

  async detail(params: GetTemplateDetailParams): Promise<TemplateDetail> {
    return this.http.get<TemplateDetail>("/template/info/v2", {
      template_id: params.templateId,
    });
  }

  async uploadImage(file: ReadStream | Buffer | Blob): Promise<UploadImageResponse> {
    const formData = new FormData();

    if (file instanceof Buffer) {
      const blob = new Blob([file]);
      formData.append("file", blob, "image.png");
    } else if (typeof Blob !== "undefined" && file instanceof Blob) {
      formData.append("file", file, "image.png");
    } else {
      // ReadStream — convert to Blob
      const chunks: Buffer[] = [];
      for await (const chunk of file as ReadStream) {
        chunks.push(Buffer.from(chunk));
      }
      const blob = new Blob(chunks);
      formData.append("file", blob, "image.png");
    }

    return this.http.upload<UploadImageResponse>("/upload/image", formData);
  }

  async getRating(params: GetRatingParams): Promise<RatingInfo> {
    return this.http.get<RatingInfo>("/rating/get", {
      template_id: params.templateId,
    });
  }
}
