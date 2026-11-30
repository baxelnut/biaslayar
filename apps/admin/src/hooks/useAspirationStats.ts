import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";
import { ASPIRATION_STATUSES, type AspirationStatus } from "@/types";

async function fetchStats() {
  const { data, error } = await supabase.rpc("aspiration_stats");
  if (error) throw error;

  const counts = Object.fromEntries(
    ASPIRATION_STATUSES.map((status) => [status, 0]),
  ) as Record<AspirationStatus, number>;
  for (const row of data ?? []) counts[row.status] = Number(row.total);
  return counts;
}

export function useAspirationStats(enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "aspirations", "stats"],
    queryFn: fetchStats,
    enabled,
  });
}
