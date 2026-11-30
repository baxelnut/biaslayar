import { keepPreviousData, useQuery } from "@tanstack/react-query";
// Utils
import { ADMIN_PAGE_SIZE } from "@/data/news";
import { toAdminAspirationRow, aspirationQuery } from "@/lib";
import type { AdminAspirationRow, AspirationFilters } from "@/lib";

type ListResult = {
  items: AdminAspirationRow[];
  total: number;
  pageCount: number;
};

async function fetchList(filters: AspirationFilters): Promise<ListResult> {
  const from = (filters.page - 1) * ADMIN_PAGE_SIZE;
  const { data, count, error } = await aspirationQuery(filters).range(
    from,
    from + ADMIN_PAGE_SIZE - 1,
  );

  if (error?.code === "PGRST103") return { items: [], total: 0, pageCount: 1 };
  if (error) throw error;

  const total = count ?? 0;
  return {
    items: (data ?? []).map(toAdminAspirationRow),
    total,
    pageCount: Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE)),
  };
}

export function useAspirationList(filters: AspirationFilters) {
  return useQuery({
    queryKey: ["admin", "aspirations", "list", filters],
    queryFn: () => fetchList(filters),
    placeholderData: keepPreviousData,
  });
}
