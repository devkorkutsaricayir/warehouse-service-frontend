import type { AppConfig } from '@/types';

export const config: AppConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  apiVersion: import.meta.env.VITE_API_VERSION || 'v1',
  appName: 'Depo Otomasyonu',
  enableOfflineMode: import.meta.env.VITE_ENABLE_OFFLINE === 'true',
  enableDarkMode: import.meta.env.VITE_ENABLE_DARK_MODE === 'true',
  features: {
    stockView: true,
    counting: true,
    transfer: true,
    reports: import.meta.env.VITE_FEATURE_REPORTS === 'true',
    advancedSearch: import.meta.env.VITE_FEATURE_ADVANCED_SEARCH === 'true',
  },
};

// Mock mode - Backend olmadan geliştirme için
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true' || !import.meta.env.VITE_API_URL;

export const getApiUrl = (endpoint: string): string => {
  const baseUrl = config.apiUrl.endsWith('/') ? config.apiUrl.slice(0, -1) : config.apiUrl;
  const version = config.apiVersion;
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${baseUrl}/${version}${path}`;
};

export const isFeatureEnabled = (feature: string): boolean => {
  return config.features[feature] === true;
};
