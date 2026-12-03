/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base do backend, ex.: https://revantis-backend-production.up.railway.app */
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
