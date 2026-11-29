import { useQuery } from "@tanstack/react-query";
// Utils
import { toPressForm } from "@/lib/press";
import { supabase } from "@/lib/supabase";

async function fetchPressItem(id: string) {
  const { data, error } = await supabase
    .from("press_releases")
    .select(
      "title, summary, release_date, news_id, file_path, status, published_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? toPressForm(data) : null;
}

export function usePressItem(id?: string) {
  return useQuery({
    queryKey: ["admin", "press", "item", id],
    queryFn: () => fetchPressItem(id as string),
    enabled: Boolean(id),
    staleTime: 0,
    gcTime: 0,
  });
}
