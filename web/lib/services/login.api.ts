import { baseAPI } from './base.api';

export interface LoginResponse {
  success: boolean;
  token?: string;
  user?: unknown;
  message?: string;
}

export const loginApi = (data: { email: string; password: string }) =>
  baseAPI('/login', 'POST', data);