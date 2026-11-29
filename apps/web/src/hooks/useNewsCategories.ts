import { useQuery } from "@tanstack/react-query";
// Utils
import type { NewsCategory } from "@/types";
import { supabase } from "@/lib/supabase";

async function fetchNewsCategories(): Promise<NewsCategory[]> {
  const { data, error } = await supabase
    .from("news_categories")
    .select("id, slug, name")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export function useNewsCategories() {
  return useQuery({
    queryKey: ["news", "categories"],
    queryFn: fetchNewsCategories,
    staleTime: 10 * 60_000,
  });
}
