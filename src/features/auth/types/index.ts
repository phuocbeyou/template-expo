// Auth Domain specifically needs its own types
import { ApiResponse } from '../../../shared/types/api';

// Request
export interface LoginRequest {
  email: string;
  password?: string;
  deviceToken?: string;
}

// Data payload inside the standard Response
export interface LoginResponseData {
  token: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

// Fully constructed Generic response
export type LoginResponse = ApiResponse<LoginResponseData>;

// Alternatively, for other features:
export interface SignupRequest {
  email: string;
  password?: string;
  name: string;
}
