import { keepPreviousData, useQuery } from "@tanstack/react-query";
// Hooks
import type { AdminNewsStatusFilter } from "./useNewsAdminList";
// Utils
import { ADMIN_PAGE_SIZE } from "@/data/news";
import { supabase, type AdminPressRow } from "@/lib";

type Params = {
  status?: AdminNewsStatusFilter;
  page: number;
};

async function fetchPressList({ status, page }: Params) {
  const from = (page - 1) * ADMIN_PAGE_SIZE;
  const now = new Date().toISOString();

  let query = supabase
    .from("press_releases")
    .select("id, title, release_date, status, published_at, news(title)", {
      count: "exact",
    })
    .order("release_date", { ascending: false })
    .range(from, from + ADMIN_PAGE_SIZE - 1);

  if (status === "draft") query = query.eq("status", "draft");
  if (status === "published")
    query = query.eq("status", "published").lte("published_at", now);
  if (status === "scheduled")
    query = query.eq("status", "published").gt("published_at", now);

  const { data, count, error } = await query;

  if (error?.code === "PGRST103")
    return { items: [] as AdminPressRow[], pageCount: 1 };
  if (error) throw error;

  const items: AdminPressRow[] = (data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    releaseDate: row.release_date,
    status: row.status,
    publishedAt: row.published_at,
    newsTitle: row.news?.title ?? null,
  }));

  return {
    items,
    pageCount: Math.max(1, Math.ceil((count ?? 0) / ADMIN_PAGE_SIZE)),
  };
}

export function usePressAdminList(params: Params) {
  return useQuery({
    queryKey: ["admin", "press", "list", params.status ?? "all", params.page],
    queryFn: () => fetchPressList(params),
    placeholderData: keepPreviousData,
  });
}
