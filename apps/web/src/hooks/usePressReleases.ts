import { useQuery } from "@tanstack/react-query";
// Utils
import type { PressRelease } from "@/types";
import { supabase, PRESS_SELECT, toPressRelease } from "@/lib";

async function fetchPressReleases(limit: number): Promise<PressRelease[]> {
  const { data, error } = await supabase
    .from("press_releases")
    .select(PRESS_SELECT)
    .eq("status", "published")
    .order("release_date", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map(toPressRelease);
}

export function usePressReleases(limit = 6) {
  return useQuery({
    queryKey: ["press", limit],
    queryFn: () => fetchPressReleases(limit),
  });
}
