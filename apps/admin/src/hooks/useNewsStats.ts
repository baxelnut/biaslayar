import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";

async function fetchNewsStats() {
  const now = new Date().toISOString();
  const base = () =>
    supabase.from("news").select("id", { count: "exact", head: true });

  const [draft, published, scheduled] = await Promise.all([
    base().eq("status", "draft"),
    base().eq("status", "published").lte("published_at", now),
    base().eq("status", "published").gt("published_at", now),
  ]);

  for (const result of [draft, published, scheduled]) {
    if (result.error) throw result.error;
  }

  return {
    draft: draft.count ?? 0,
    published: published.count ?? 0,
    scheduled: scheduled.count ?? 0,
  };
}

export function useNewsStats(enabled: boolean) {
  return useQuery({
    queryKey: ["admin", "news", "stats"],
    queryFn: fetchNewsStats,
    enabled,
  });
}
