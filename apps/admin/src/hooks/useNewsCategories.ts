import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";

async function fetchCategories() {
  const { data, error } = await supabase
    .from("news_categories")
    .select("id, slug, name")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export function useNewsCategories() {
  return useQuery({
    queryKey: ["admin", "categories"],
    queryFn: fetchCategories,
    staleTime: 10 * 60_000,
  });
}
