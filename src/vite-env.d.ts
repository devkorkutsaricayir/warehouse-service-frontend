/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_API_VERSION?: string;
  readonly VITE_USE_MOCK_DATA?: string;
  readonly VITE_ENABLE_OFFLINE?: string;
  readonly VITE_ENABLE_DARK_MODE?: string;
  readonly VITE_FEATURE_REPORTS?: string;
  readonly VITE_FEATURE_ADVANCED_SEARCH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
