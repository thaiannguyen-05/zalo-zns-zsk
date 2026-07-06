export interface SendUIDMessageRequest {
  userId: string;
  templateId: string;
  templateData: Record<string, string>;
}

export interface UIDMessageResponse {
  msg_id: string;
  user_id: string;
  status: number;
  error_code: number;
  error_message: string;
}
