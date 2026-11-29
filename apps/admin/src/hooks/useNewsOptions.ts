import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";

async function fetchNewsOptions() {
  const { data, error } = await supabase
    .from("news")
    .select("id, title")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) throw error;
  return (data ?? []).map((row) => ({ value: row.id, label: row.title }));
}

export function useNewsOptions() {
  return useQuery({
    queryKey: ["admin", "news", "options"],
    queryFn: fetchNewsOptions,
    staleTime: 60_000,
  });
}
