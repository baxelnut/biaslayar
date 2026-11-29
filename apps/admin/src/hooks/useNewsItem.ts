import { useQuery } from "@tanstack/react-query";
// Utils
import { toFormValues } from "@/lib/news";
import { supabase } from "@/lib/supabase";

async function fetchNewsItem(id: string) {
  const { data, error } = await supabase
    .from("news")
    .select(
      "slug, kind, title, summary, body, category_id, cover_path, cover_alt, status, published_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? toFormValues(data) : null;
}

export function useNewsItem(id?: string) {
  return useQuery({
    queryKey: ["admin", "news", "item", id],
    queryFn: () => fetchNewsItem(id as string),
    enabled: Boolean(id),
    staleTime: 0,
    gcTime: 0,
  });
}
