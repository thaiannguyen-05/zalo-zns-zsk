export type TemplateStatus = "APPROVED" | "PENDING" | "REJECTED" | "DEACTIVATED";

export interface TemplateParam {
  param_name: string;
  param_type: string;
  example: string;
}

export interface Template {
  template_id: string;
  template_name: string;
  status: TemplateStatus;
  list_params: TemplateParam[];
  price: number;
  created_at: string;
  updated_at: string;
}

export interface GetTemplatesParams {
  offset?: number;
  limit?: number;
  status?: TemplateStatus;
}

export interface GetTemplatesResponse {
  data: Template[];
  total: number;
}

export interface GetTemplateDetailParams {
  templateId: string;
}

export interface TemplateDetail {
  template_id: string;
  template_name: string;
  status: TemplateStatus;
  list_params: TemplateParam[];
  price: number;
  sample_data: Record<string, string>;
  created_at: string;
  updated_at: string;
}

export interface UploadImageResponse {
  image_id: string;
  image_url: string;
}

export interface GetRatingParams {
  templateId: string;
}

export interface RatingInfo {
  template_id: string;
  rating_score: number;
  total_feedback: number;
  positive_feedback: number;
  negative_feedback: number;
}
