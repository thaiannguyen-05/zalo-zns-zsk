export interface QuotaInfo {
  quota: number;
  used: number;
  remaining: number;
}

export interface QualityInfo {
  oa_id: string;
  quality_score: number;
  // Raw fields from API
  [key: string]: unknown;
}
