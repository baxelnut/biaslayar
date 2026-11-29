import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { removeFiles } from "@/lib/storage";
import { supabase } from "@/lib/supabase";

export function useDeletePress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data: row } = await supabase
        .from("press_releases")
        .select("file_path")
        .eq("id", id)
        .maybeSingle();

      const { error } = await supabase
        .from("press_releases")
        .delete()
        .eq("id", id);
      if (error) throw error;

      if (row?.file_path) await removeFiles([row.file_path], "press");
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "press"] }),
  });
}
