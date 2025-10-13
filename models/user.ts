export interface User {
  id: string;
  user_id: string;
  name: string;
  email: string;
  contact: string;
  verified: boolean;
  profile_img_url: string;
  has_password: boolean;
  birthday?: string;
  type?: string;
  status?: string;
  created_at?: Date;
  updated_at?: Date;
  last_login?: string;
  date_joined?: Date;
  latitude?: number;
  longitude?: number;
  block_reason?: string;
  class_code?: string;
  class_name?: string;
  current_academic_group?: string;
  institution_name?: string;
  district_name?: string;
  origin?: string;
  institution_id?: string;
  district_id?: string;
  student_id?: string;
  program_name?: string;
  level?: string;
  batch?: string;
  joining_date?: string;
  intended_exam_date?: string;
  gender?: string;
  bio?: string;
  identity_number?: string;
  address?: string;
  banner_url?: string;
  identity_type?: string;
  auxiliary_info?: unknown;
  metadata?: Array<{
    key: string;
    value: string;
  }>;
  groups?: string[];
}

export interface AuthToken {
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export interface LoginResponse {
  token: AuthToken;
  user_info: User;
}

export interface AuthResponse {
  data: LoginResponse;
}

export interface LoginApiResponse {
  data: LoginResponse;
  status: number;
  message?: string;
}

export interface LoginErrorResponse {
  code: number;
  message: string;
  details: unknown[];
}

export interface UserMeResponse {
  data: {
    user_info: User;
  };
  status: number;
  message?: string;
}

export interface RefreshTokenResponse {
  data: {
    access_token: string;
    refresh_token: string;
    expires_at: string;
  };
  status: number;
  message?: string;
}
