import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { removeFiles } from "@/lib/storage";
import { supabase } from "@/lib/supabase";

export function useDeleteNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data: row } = await supabase
        .from("news")
        .select("cover_path, media:news_media(storage_path)")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;

      const paths = [
        row?.cover_path,
        ...(row?.media ?? []).map((item) => item.storage_path),
      ].filter((path): path is string => Boolean(path));
      await removeFiles(paths);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "news"] }),
  });
}
