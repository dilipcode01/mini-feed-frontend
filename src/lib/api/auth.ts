import { apiClient } from './client';
import { LoginRequest, LoginResponse } from '@/interfaces/entities/User';

export const authApi = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    return apiClient.post<LoginResponse>('/auth/login', data);
  },
};
