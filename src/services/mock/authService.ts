import type { LoginRequest, LoginResponse, User } from '@/types';
import { mockUsers, findUserByCredentials, generateToken, delay } from './data';
import { storage } from '@/utils/storage';

export const mockAuthService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    await delay(800);

    const user = findUserByCredentials(credentials);
    if (!user) {
      throw {
        message: 'Kullanıcı adı veya şifre hatalı',
        statusCode: 401,
      };
    }

    const token = generateToken();
    const refreshToken = generateToken();

    // Storage'a kaydet (gerçek servis gibi)
    storage.setToken(token);
    storage.setRefreshToken(refreshToken);
    storage.setUser(user);

    return {
      token,
      refreshToken,
      user,
      expiresIn: 3600,
    };
  },

  logout: async (): Promise<void> => {
    await delay(300);
    // Storage'ı temizle (gerçek servis gibi)
    storage.clearAuth();
  },

  getCurrentUser: async (): Promise<User> => {
    await delay(400);

    // Varsayılan olarak ilk kullanıcıyı döndür
    // Gerçek uygulamada token'dan user bilgisi alınır
    return mockUsers[0];
  },

  refreshToken: async (refreshToken: string): Promise<{ token: string; refreshToken: string }> => {
    await delay(300);

    if (!refreshToken) {
      throw {
        message: 'Geçersiz refresh token',
        statusCode: 401,
      };
    }

    const newToken = generateToken();
    const newRefreshToken = generateToken();

    // Storage'a kaydet
    storage.setToken(newToken);
    storage.setRefreshToken(newRefreshToken);

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  },
};
