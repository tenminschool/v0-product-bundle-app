export interface ApiError {
  message: string;
  status?: number;
  error?: string | string[];
  status_code?: number;
  payload?: unknown[];
}

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  message?: string;
  error?: string | string[];
  payload?: unknown[];
}

export interface ApiSuccessResponse<T = unknown> {
  data: T;
  status: number;
  message?: string;
  payload?: unknown[];
}

export interface ApiErrorResponse {
  data: null;
  status: number;
  message: string;
  error: string | string[];
  payload: unknown[];
}

export interface AxiosErrorResponse {
  response?: {
    data?: {
      message?: string;
      error?: string | string[];
      status_code?: number;
      payload?: unknown[];
    };
    status?: number;
  };
  message?: string;
  code?: string;
}
