import { keepPreviousData, useQuery } from "@tanstack/react-query";
// Utils
import { NEWS_PAGE_SIZE } from "@/data/news";
import { supabase, toNewsSummary, NEWS_SUMMARY_SELECT } from "@/lib";
import type { NewsKind, NewsSummary } from "@/types";

export type NewsListParams = {
  kind?: NewsKind;
  categoryId?: number;
  page: number;
  enabled?: boolean;
};

type NewsListResult = {
  items: NewsSummary[];
  total: number;
  pageCount: number;
};

async function fetchNewsList({
  kind,
  categoryId,
  page,
}: NewsListParams): Promise<NewsListResult> {
  const from = (page - 1) * NEWS_PAGE_SIZE;

  let query = supabase
    .from("news")
    .select(NEWS_SUMMARY_SELECT, { count: "exact" })
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .range(from, from + NEWS_PAGE_SIZE - 1);

  if (kind) query = query.eq("kind", kind);
  if (categoryId !== undefined) query = query.eq("category_id", categoryId);

  const { data, count, error } = await query;

  if (error?.code === "PGRST103") return { items: [], total: 0, pageCount: 1 };
  if (error) throw error;

  const total = count ?? 0;
  return {
    items: (data ?? []).map(toNewsSummary),
    total,
    pageCount: Math.max(1, Math.ceil(total / NEWS_PAGE_SIZE)),
  };
}

export function useNewsList({ enabled = true, ...params }: NewsListParams) {
  return useQuery({
    queryKey: [
      "news",
      "list",
      params.kind ?? "all",
      params.categoryId ?? "all",
      params.page,
    ],
    queryFn: () => fetchNewsList(params),
    placeholderData: keepPreviousData,
    enabled,
  });
}
