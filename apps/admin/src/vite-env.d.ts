/// <reference types="vite/client" />

declare module "@biaslayar/shared/styles";

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  readonly VITE_SUPABASE_SECRET_KEYS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
