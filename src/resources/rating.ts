import type { HttpClient } from "../http";
import type { RatingInfo, GetRatingParams } from "../types";

export class RatingResource {
  constructor(private readonly http: HttpClient) {}

  async get(params: GetRatingParams): Promise<RatingInfo> {
    return this.http.get<RatingInfo>("/rating/get", {
      template_id: params.templateId,
    });
  }
}
