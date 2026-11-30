import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase, parseTimeline, type TrackedAspiration } from "@/lib";

async function fetchTracking(code: string): Promise<TrackedAspiration | null> {
  const { data, error } = await supabase.rpc("track_aspiration", {
    p_code: code,
  });
  if (error) throw error;

  const row = data?.[0];
  if (!row) return null;

  return {
    code: row.tracking_code,
    regency: row.regency_name,
    category: row.category_name,
    status: row.status,
    createdAt: row.created_at,
    statusUpdatedAt: row.status_updated_at,
    timeline: parseTimeline(row.timeline),
  };
}

export function useTrackAspiration(code?: string) {
  return useQuery({
    queryKey: ["aspiration", "track", code],
    queryFn: () => fetchTracking(code as string),
    enabled: Boolean(code),
    retry: false,
    staleTime: 30_000,
  });
}
