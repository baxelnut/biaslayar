import { createClient } from "@supabase/supabase-js";
// Utils
import type { Database } from "@biaslayar/types";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !anonKey) {
  throw new Error(
    "VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY belum diatur di apps/admin/.env",
  );
}

export const supabase = createClient<Database>(url, anonKey);
