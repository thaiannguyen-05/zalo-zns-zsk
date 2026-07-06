export type WebhookEventType =
  | "template_status_change"
  | "user_feedback"
  | "sending_quality_change"
  | "quota_change"
  | "user_received";

export interface WebhookEvent {
  event_name: WebhookEventType;
  data: unknown;
  timestamp: string;
  signature: string;
}

export interface TemplateStatusChangeData {
  template_id: string;
  old_status: string;
  new_status: string;
}

export interface UserFeedbackData {
  template_id: string;
  user_id: string;
  rating: number;
  comment?: string;
}

export interface SendingQualityChangeData {
  template_id: string;
  old_quality: number;
  new_quality: number;
}

export interface QuotaChangeData {
  old_quota: number;
  new_quota: number;
}

export interface UserReceivedData {
  msg_id: string;
  user_id: string;
  phone: string;
  received_at: string;
}
