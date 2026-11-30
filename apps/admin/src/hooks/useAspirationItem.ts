import { useQuery } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";
import { toAdminAspirationRow, type AspirationDetail } from "@/lib/aspiration";

async function fetchItem(id: string): Promise<AspirationDetail | null> {
  const { data, error } = await supabase
    .from("aspirations")
    .select(
      "id, tracking_code, name, contact, message, status, consent_version, consent_at, created_at, status_updated_at, regency:regencies(name), category:aspiration_categories(name)",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const [history, notes] = await Promise.all([
    supabase
      .from("aspiration_status_history")
      .select("id, from_status, to_status, note, changed_by, created_at")
      .eq("aspiration_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("aspiration_notes")
      .select("id, note, author_id, created_at")
      .eq("aspiration_id", id)
      .order("created_at", { ascending: true }),
  ]);

  if (history.error) throw history.error;
  if (notes.error) throw notes.error;

  const ids = [
    ...new Set(
      [
        ...(history.data ?? []).map((row) => row.changed_by),
        ...(notes.data ?? []).map((row) => row.author_id),
      ].filter((value): value is string => Boolean(value)),
    ),
  ];

  const names = new Map<string, string>();
  if (ids.length > 0) {
    const { data: staff } = await supabase
      .from("staff_members")
      .select("id, full_name")
      .in("id", ids);
    for (const row of staff ?? []) names.set(row.id, row.full_name);
  }
  const nameOf = (value: string | null) =>
    value ? (names.get(value) ?? "Staf") : "";

  return {
    ...toAdminAspirationRow(data),
    consentVersion: data.consent_version,
    consentAt: data.consent_at,
    statusUpdatedAt: data.status_updated_at,
    history: (history.data ?? []).map((row) => ({
      id: row.id,
      from: row.from_status,
      to: row.to_status,
      note: row.note,
      by: nameOf(row.changed_by),
      at: row.created_at,
    })),
    notes: (notes.data ?? []).map((row) => ({
      id: row.id,
      note: row.note,
      by: nameOf(row.author_id),
      at: row.created_at,
    })),
  };
}

export function useAspirationItem(id?: string) {
  return useQuery({
    queryKey: ["admin", "aspirations", "item", id],
    queryFn: () => fetchItem(id as string),
    enabled: Boolean(id),
    staleTime: 0,
  });
}
