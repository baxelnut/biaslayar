import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { toNewsPayload, type NewsFormValues } from "@/lib/news";
import { removeFiles, uploadImage } from "@/lib/storage";
import { supabase } from "@/lib/supabase";

type SaveInput = {
  id?: string;
  values: NewsFormValues;
  previousCoverPath: string | null;
};

export type SavedNews = {
  id: string;
  slug: string;
  coverPath: string | null;
};

export function useSaveNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      values,
      previousCoverPath,
    }: SaveInput): Promise<SavedNews> => {
      let coverPath = values.coverPath;
      let uploadedPath: string | null = null;

      if (values.coverFile) {
        uploadedPath = await uploadImage(values.coverFile, "covers");
        coverPath = uploadedPath;
      }

      const payload = toNewsPayload(values, coverPath);
      const result = id
        ? await supabase
            .from("news")
            .update(payload)
            .eq("id", id)
            .select("id, slug")
            .single()
        : await supabase
            .from("news")
            .insert(payload)
            .select("id, slug")
            .single();

      if (result.error) {
        if (uploadedPath) await removeFiles([uploadedPath]);
        throw result.error;
      }

      if (previousCoverPath && previousCoverPath !== coverPath)
        await removeFiles([previousCoverPath]);

      return { id: result.data.id, slug: result.data.slug, coverPath };
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "news"] }),
  });
}
