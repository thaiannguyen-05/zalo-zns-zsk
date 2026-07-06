export type MessageStatus = "Z" | "P" | "S" | "N";

export type DevelopmentMode = "unknown" | "development";

export interface SendPhoneMessageRequest {
  phone: string;
  templateId: string;
  templateData: Record<string, string>;
  trackingId?: string;
  mode?: DevelopmentMode;
}

export interface SendHashPhoneMessageRequest {
  hash: string;
  templateId: string;
  templateData: Record<string, string>;
  trackingId?: string;
}

export interface SendRSAEncryptedMessageRequest {
  phone: string;
  templateId: string;
  templateData: Record<string, string>;
  trackingId?: string;
}

export interface PhoneMessageResponse {
  msg_id: string;
  tracking_id: string;
  status: MessageStatus;
  error_code: number;
  error_message: string;
  is_charged: boolean;
  is_development: boolean;
  sent_time: string;
  timeout: number;
  phone: string;
  template_id: number;
  created_at: string;
  updated_at: string;
}

export interface GetMessageStatusParams {
  messageId: string;
}

export interface MessageStatusResponse {
  msg_id: string;
  status: MessageStatus;
  tracking_id: string;
  error_code: number;
  error_message: string;
  is_charged: boolean;
  sent_time: string;
  phone: string;
  template_id: number;
}
