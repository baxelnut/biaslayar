// Utils
import { supabase } from "@/lib/supabase";

export function publicUrl(bucket: "media" | "press", path: string) {
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}
