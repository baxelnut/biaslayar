import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { supabase, mergeSetting } from "@/lib";
import type { Database, SiteSettingKey } from "@/types";

type SettingValue =
  Database["public"]["Tables"]["site_settings"]["Insert"]["value"];

type SaveSettingInput = {
  existing: Record<string, unknown>;
  managed: ReadonlyArray<string>;
  next: Record<string, unknown>;
};

export async function saveSetting(
  key: SiteSettingKey,
  { existing, managed, next }: SaveSettingInput,
) {
  const value = mergeSetting(
    existing,
    managed,
    next,
  ) as unknown as SettingValue;
  const { error } = await supabase.from("site_settings").upsert({ key, value });
  if (error) throw error;
}

export function useSaveSetting(key: SiteSettingKey) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SaveSettingInput) => saveSetting(key, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "settings", key] }),
  });
}
