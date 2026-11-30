import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase, type SelectOption } from "@/lib";

async function fetchRegencies(): Promise<SelectOption[]> {
  const { data, error } = await supabase
    .from("regencies")
    .select("id, name")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((row) => ({
    value: String(row.id),
    label: row.name,
  }));
}

export function useRegencies() {
  return useQuery({
    queryKey: ["regencies"],
    queryFn: fetchRegencies,
    staleTime: 60 * 60_000,
  });
}
