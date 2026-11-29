import { useQuery } from "@tanstack/react-query";
// Utils
import { ASPIRATION_STATUSES, type AspirationStatus } from "@/types";
import { supabase } from "@/lib/supabase";

async function fetchAspirationStats() {
  const { data, error } = await supabase.rpc("aspiration_stats");
  if (error) throw error;

  const counts = Object.fromEntries(
    ASPIRATION_STATUSES.map((status) => [status, 0]),
  ) as Record<AspirationStatus, number>;
  for (const row of data ?? []) counts[row.status] = Number(row.total);
  return counts;
}

export function useAspirationStats() {
  return useQuery({
    queryKey: ["aspirations", "stats"],
    queryFn: fetchAspirationStats,
    staleTime: 60_000,
  });
}
