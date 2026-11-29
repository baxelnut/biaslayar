import { keepPreviousData, useQuery } from "@tanstack/react-query";
// Utils
import { ADMIN_PAGE_SIZE } from "@/data/news";
import type { AdminNewsRow } from "@/lib/news";
import { supabase } from "@/lib/supabase";

export type AdminNewsStatusFilter = "draft" | "published" | "scheduled";

type Params = {
  status?: AdminNewsStatusFilter;
  term: string;
  page: number;
};

async function fetchNewsList({ status, term, page }: Params) {
  const from = (page - 1) * ADMIN_PAGE_SIZE;
  const now = new Date().toISOString();

  let query = supabase
    .from("news")
    .select(
      "id, slug, title, kind, status, published_at, updated_at, category:news_categories(name)",
      {
        count: "exact",
      },
    )
    .order("updated_at", { ascending: false })
    .range(from, from + ADMIN_PAGE_SIZE - 1);

  if (status === "draft") query = query.eq("status", "draft");
  if (status === "published")
    query = query.eq("status", "published").lte("published_at", now);
  if (status === "scheduled")
    query = query.eq("status", "published").gt("published_at", now);

  const trimmed = term.trim();
  if (trimmed) query = query.ilike("title", `%${trimmed}%`);

  const { data, count, error } = await query;

  if (error?.code === "PGRST103")
    return { items: [] as AdminNewsRow[], pageCount: 1 };
  if (error) throw error;

  const items: AdminNewsRow[] = (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    kind: row.kind,
    status: row.status,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    categoryName: row.category?.name ?? null,
  }));

  return {
    items,
    pageCount: Math.max(1, Math.ceil((count ?? 0) / ADMIN_PAGE_SIZE)),
  };
}

export function useNewsAdminList(params: Params) {
  return useQuery({
    queryKey: [
      "admin",
      "news",
      "list",
      params.status ?? "all",
      params.term,
      params.page,
    ],
    queryFn: () => fetchNewsList(params),
    placeholderData: keepPreviousData,
  });
}
