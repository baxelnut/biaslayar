import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";
import type { SiteSettingKey } from "@/types";

async function fetchSetting(key: SiteSettingKey) {
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw error;

  const value = data?.value;
  return (
    value && typeof value === "object" && !Array.isArray(value) ? value : {}
  ) as Record<string, unknown>;
}

export function useSetting(key?: SiteSettingKey) {
  return useQuery({
    queryKey: ["admin", "settings", key],
    queryFn: () => fetchSetting(key as SiteSettingKey),
    enabled: Boolean(key),
    staleTime: 0,
    gcTime: 0,
  });
}
