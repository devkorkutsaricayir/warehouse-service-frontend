import { apiService } from './api';
import type { LoginRequest, LoginResponse, User } from '@/types';
import { storage } from '@/utils/storage';
import { USE_MOCK_DATA } from '@/utils/config';
import { mockAuthService } from './mock/authService';

const realAuthService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await apiService.post<LoginResponse>('/auth/login', credentials);
    const { token, refreshToken, user } = response.data.data;

    storage.setToken(token);
    storage.setRefreshToken(refreshToken);
    storage.setUser(user);

    return response.data.data;
  },

  logout: async (): Promise<void> => {
    try {
      await apiService.post('/auth/logout');
    } catch (error) {
      // Logout endpoint hatası olsa bile local storage'ı temizle
      console.error('Logout error:', error);
    } finally {
      storage.clearAuth();
    }
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiService.get<User>('/auth/me');
    const user = response.data.data;
    storage.setUser(user);
    return user;
  },

  refreshToken: async (refreshToken: string): Promise<{ token: string; refreshToken: string }> => {
    const response = await apiService.post<{ token: string; refreshToken: string }>(
      '/auth/refresh',
      { refreshToken }
    );
    const { token, refreshToken: newRefreshToken } = response.data.data;

    storage.setToken(token);
    storage.setRefreshToken(newRefreshToken);

    return { token, refreshToken: newRefreshToken };
  },
};

export const authService = USE_MOCK_DATA ? mockAuthService : realAuthService;
