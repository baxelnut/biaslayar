import { queryOptions, useQuery } from "@tanstack/react-query";
// Utils
import type { SiteSettingKey, SiteSettingsMap } from "@/types";
import { supabase } from "@/lib/supabase";

async function fetchSetting<K extends SiteSettingKey>(key: K) {
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  if (error) throw error;
  return (data?.value ?? {}) as unknown as SiteSettingsMap[K];
}

export function siteSettingQuery<K extends SiteSettingKey>(key: K) {
  return queryOptions({
    queryKey: ["site-settings", key],
    queryFn: () => fetchSetting(key),
    staleTime: 5 * 60_000,
  });
}

export const useProfile = () => useQuery(siteSettingQuery("profile"));
export const useContact = () => useQuery(siteSettingQuery("contact"));
