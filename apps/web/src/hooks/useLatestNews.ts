import { useQuery } from "@tanstack/react-query";
// Utils
import type { NewsSummary } from "@/types";
import { supabase, toNewsSummary, NEWS_SUMMARY_SELECT } from "@/lib";

async function fetchLatestNews(limit: number): Promise<NewsSummary[]> {
  const { data, error } = await supabase
    .from("news")
    .select(NEWS_SUMMARY_SELECT)
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return (data ?? []).map(toNewsSummary);
}

export function useLatestNews(limit = 3) {
  return useQuery({
    queryKey: ["news", "latest", limit],
    queryFn: () => fetchLatestNews(limit),
  });
}
