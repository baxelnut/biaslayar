import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";

type Option = { value: string; label: string };

async function fetchRegencyOptions(): Promise<Option[]> {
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

async function fetchCategoryOptions(): Promise<Option[]> {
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

export function useRegencyOptions() {
  return useQuery({
    queryKey: ["admin", "regencies"],
    queryFn: fetchRegencyOptions,
    staleTime: 60 * 60_000,
  });
}

export function useCategoryOptions() {
  return useQuery({
    queryKey: ["admin", "aspiration-categories"],
    queryFn: fetchCategoryOptions,
    staleTime: 60 * 60_000,
  });
}
