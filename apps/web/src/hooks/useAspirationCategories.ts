import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase, type SelectOption } from "@/lib";

async function fetchCategories(): Promise<SelectOption[]> {
  const { data, error } = await supabase
    .from("aspiration_categories")
    .select("id, name")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    value: String(row.id),
    label: row.name,
  }));
}

export function useAspirationCategories() {
  return useQuery({
    queryKey: ["aspiration", "categories"],
    queryFn: fetchCategories,
    staleTime: 60 * 60_000,
  });
}
