// Utils
import type { AspirationFilters } from "@/lib/aspiration";
import { supabase } from "@/lib/supabase";

const COLUMNS =
  "id, tracking_code, name, contact, message, status, created_at, regency:regencies(name), category:aspiration_categories(name)";

export function cleanSearchTerm(term: string) {
  return term
    .replace(/[%_,()*"'\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function aspirationQuery(filters: AspirationFilters) {
  let query = supabase
    .from("aspirations")
    .select(COLUMNS, { count: "exact" })
    .order("created_at", { ascending: false });

  if (filters.status) query = query.eq("status", filters.status);
  if (filters.regencyId) query = query.eq("regency_id", filters.regencyId);
  if (filters.categoryId) query = query.eq("category_id", filters.categoryId);
  if (filters.from)
    query = query.gte(
      "created_at",
      new Date(`${filters.from}T00:00:00`).toISOString(),
    );
  if (filters.to)
    query = query.lte(
      "created_at",
      new Date(`${filters.to}T23:59:59.999`).toISOString(),
    );

  const term = cleanSearchTerm(filters.term);
  if (term) {
    query = query.or(
      `name.ilike.%${term}%,tracking_code.ilike.%${term}%,message.ilike.%${term}%`,
    );
  }

  return query;
}
