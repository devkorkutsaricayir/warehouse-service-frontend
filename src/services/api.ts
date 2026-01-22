import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import type { ApiError, ApiResponse } from '@/types';
import { getApiUrl } from '@/utils/config';
import { storage } from '@/utils/storage';
import { logger } from '@/utils/logger';

class ApiService {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: getApiUrl(''),
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request Interceptor - JWT Token ekleme
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = storage.getToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        logger.error('Request interceptor error', error);
        return Promise.reject(error);
      }
    );

    // Response Interceptor - Error handling ve token refresh
    this.instance.interceptors.response.use(
      (response) => {
        return response;
      },
      async (error: AxiosError<ApiError>) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // 401 Unauthorized - Token refresh dene
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = storage.getRefreshToken();
            if (!refreshToken) {
              throw new Error('No refresh token available');
            }

            // Refresh token endpoint'ine istek at
            const response = await axios.post<ApiResponse<{ token: string; refreshToken: string }>>(
              getApiUrl('/auth/refresh'),
              { refreshToken }
            );

            const { token, refreshToken: newRefreshToken } = response.data.data;
            storage.setToken(token);
            storage.setRefreshToken(newRefreshToken);

            // Orijinal isteği tekrar dene
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return this.instance(originalRequest);
          } catch (refreshError) {
            // Refresh başarısız - logout
            storage.clearAuth();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        // Diğer hatalar
        const apiError: ApiError = {
          message: error.response?.data?.message || error.message || 'Bir hata oluştu',
          code: error.response?.data?.code,
          statusCode: error.response?.status || 500,
          errors: error.response?.data?.errors,
        };

        logger.error('API Error', apiError);
        return Promise.reject(apiError);
      }
    );
  }

  get<T>(url: string, config?: { params?: unknown }) {
    return this.instance.get<ApiResponse<T>>(url, config);
  }

  post<T>(url: string, data?: unknown, config?: { params?: unknown }) {
    return this.instance.post<ApiResponse<T>>(url, data, config);
  }

  put<T>(url: string, data?: unknown, config?: { params?: unknown }) {
    return this.instance.put<ApiResponse<T>>(url, data, config);
  }

  patch<T>(url: string, data?: unknown, config?: { params?: unknown }) {
    return this.instance.patch<ApiResponse<T>>(url, data, config);
  }

  delete<T>(url: string, config?: { params?: unknown }) {
    return this.instance.delete<ApiResponse<T>>(url, config);
  }
}

export const apiService = new ApiService();
