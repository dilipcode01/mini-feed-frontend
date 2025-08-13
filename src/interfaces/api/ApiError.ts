export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  field?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  details?: ApiError[];
}
