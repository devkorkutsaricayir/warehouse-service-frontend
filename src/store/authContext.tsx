import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import type { User, LoginRequest, AuthState } from '@/types';
import { authService } from '@/services/authService';
import { storage } from '@/utils/storage';
import { logger } from '@/utils/logger';

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from storage
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = storage.getToken();
        const user = storage.getUser<User>();

        if (token && user) {
          setAuthState({
            user,
            token,
            refreshToken: storage.getRefreshToken(),
            isAuthenticated: true,
          });

          // Validate token by fetching current user
          try {
            const currentUser = await authService.getCurrentUser();
            setAuthState((prev) => ({
              ...prev,
              user: currentUser,
            }));
          } catch (error) {
            // Token invalid, clear auth
            logger.warn('Token validation failed', error);
            storage.clearAuth();
            setAuthState({
              user: null,
              token: null,
              refreshToken: null,
              isAuthenticated: false,
            });
          }
        }
      } catch (error) {
        logger.error('Auth initialization error', error);
        storage.clearAuth();
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = useCallback(async (credentials: LoginRequest) => {
    try {
      setIsLoading(true);
      const response = await authService.login(credentials);
      setAuthState({
        user: response.user,
        token: response.token,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
      });
      logger.info('User logged in successfully', { username: response.user.username });
    } catch (error) {
      logger.error('Login failed', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setAuthState({
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
      });
      logger.info('User logged out');
    } catch (error) {
      logger.error('Logout error', error);
      // Clear local state even if API call fails
      storage.clearAuth();
      setAuthState({
        user: null,
        token: null,
        refreshToken: null,
        isAuthenticated: false,
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const user = await authService.getCurrentUser();
      setAuthState((prev) => ({
        ...prev,
        user,
      }));
    } catch (error) {
      logger.error('Failed to refresh user', error);
      throw error;
    }
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    refreshUser,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
