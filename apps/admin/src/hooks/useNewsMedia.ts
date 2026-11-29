import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// Utils
import type { MediaItem } from "@/lib/news";
import { publicUrl, removeFiles, uploadImage } from "@/lib/storage";
import { supabase } from "@/lib/supabase";

const mediaKey = (newsId: string | undefined) =>
  ["admin", "news", "media", newsId] as const;

async function fetchMedia(newsId: string): Promise<MediaItem[]> {
  const { data, error } = await supabase
    .from("news_media")
    .select("id, kind, storage_path, external_url, caption")
    .eq("news_id", newsId)
    .order("sort_order", { ascending: true });

  if (error) throw error;

  return (data ?? []).flatMap((row) => {
    const url = row.storage_path
      ? publicUrl("media", row.storage_path)
      : row.external_url;
    return url
      ? [
          {
            id: row.id,
            kind: row.kind,
            url,
            storagePath: row.storage_path,
            caption: row.caption,
          },
        ]
      : [];
  });
}

async function nextSortOrder(newsId: string) {
  const { data, error } = await supabase
    .from("news_media")
    .select("sort_order")
    .eq("news_id", newsId)
    .order("sort_order", { ascending: false })
    .limit(1);

  if (error) throw error;
  return (data?.[0]?.sort_order ?? 0) + 1;
}

export function useNewsMedia(newsId?: string) {
  return useQuery({
    queryKey: mediaKey(newsId),
    queryFn: () => fetchMedia(newsId as string),
    enabled: Boolean(newsId),
  });
}

export function useNewsMediaActions(newsId: string) {
  const queryClient = useQueryClient();
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: mediaKey(newsId) });

  const addImages = useMutation({
    mutationFn: async (files: File[]) => {
      let order = await nextSortOrder(newsId);
      let added = 0;

      for (const file of files) {
        const path = await uploadImage(file, `news/${newsId}`);
        const { error } = await supabase
          .from("news_media")
          .insert({
            news_id: newsId,
            kind: "image",
            storage_path: path,
            sort_order: order,
          });

        if (error) {
          await removeFiles([path]);
          throw error;
        }
        order += 1;
        added += 1;
      }

      return added;
    },
    onSettled: refresh,
  });

  const addVideo = useMutation({
    mutationFn: async (input: { url: string; caption: string }) => {
      const order = await nextSortOrder(newsId);
      const { error } = await supabase.from("news_media").insert({
        news_id: newsId,
        kind: "video",
        external_url: input.url,
        caption: input.caption.trim() || null,
        sort_order: order,
      });
      if (error) throw error;
    },
    onSettled: refresh,
  });

  const updateCaption = useMutation({
    mutationFn: async (input: { id: string; caption: string }) => {
      const { error } = await supabase
        .from("news_media")
        .update({ caption: input.caption.trim() || null })
        .eq("id", input.id);
      if (error) throw error;
    },
    onSettled: refresh,
  });

  const remove = useMutation({
    mutationFn: async (item: MediaItem) => {
      const { error } = await supabase
        .from("news_media")
        .delete()
        .eq("id", item.id);
      if (error) throw error;
      if (item.storagePath) await removeFiles([item.storagePath]);
    },
    onSettled: refresh,
  });

  return { addImages, addVideo, updateCaption, remove };
}
