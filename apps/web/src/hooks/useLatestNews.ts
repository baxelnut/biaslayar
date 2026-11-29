import { useQuery } from "@tanstack/react-query";
// Utils
import { publicUrl, supabase } from "@/lib";
import type { NewsSummary } from "@/types";

async function fetchLatestNews(limit: number): Promise<NewsSummary[]> {
  const { data, error } = await supabase
    .from("news")
    .select(
      "id, slug, kind, title, summary, cover_path, cover_alt, published_at, category:news_categories(name)",
    )
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    coverUrl: row.cover_path ? publicUrl("media", row.cover_path) : null,
    coverAlt: row.cover_alt,
    publishedAt: row.published_at as string,
    categoryName: row.category?.name ?? null,
  }));
}

export function useLatestNews(limit = 3) {
  return useQuery({
    queryKey: ["news", "latest", limit],
    queryFn: () => fetchLatestNews(limit),
  });
}
