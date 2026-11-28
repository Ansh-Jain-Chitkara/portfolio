/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DATA_SOURCE?: 'github' | 'api';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
