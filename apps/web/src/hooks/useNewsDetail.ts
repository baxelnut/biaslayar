import { useQuery } from "@tanstack/react-query";
// Utils
import type { GalleryImage, NewsDetail, NewsVideo } from "@/types";
import { supabase, publicUrl, httpsUrl, videoEmbedUrl } from "@/lib";
import { PRESS_SELECT, toNewsSummary, toPressRelease } from "@/lib";

async function fetchNewsDetail(slug: string): Promise<NewsDetail | null> {
  const { data, error } = await supabase
    .from("news")
    .select(
      "id, slug, kind, title, summary, body, cover_path, cover_alt, published_at, updated_at, category:news_categories(name), media:news_media(id, kind, storage_path, external_url, caption, sort_order)",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const { data: press, error: pressError } = await supabase
    .from("press_releases")
    .select(PRESS_SELECT)
    .eq("news_id", data.id)
    .eq("status", "published")
    .order("release_date", { ascending: false });

  if (pressError) throw pressError;

  const media = [...(data.media ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  const images: GalleryImage[] = media.flatMap((item) => {
    if (item.kind !== "image") return [];
    const url = item.storage_path
      ? publicUrl("media", item.storage_path)
      : httpsUrl(item.external_url);
    return url ? [{ id: item.id, url, caption: item.caption }] : [];
  });

  const videos: NewsVideo[] = media.flatMap((item) => {
    if (item.kind !== "video") return [];
    const url = httpsUrl(item.external_url);
    return url
      ? [
          {
            id: item.id,
            url,
            embedUrl: videoEmbedUrl(url) ?? null,
            caption: item.caption,
          },
        ]
      : [];
  });

  return {
    ...toNewsSummary(data),
    body: data.body,
    updatedAt: data.updated_at,
    images,
    videos,
    pressReleases: (press ?? []).map(toPressRelease),
  };
}

export function useNewsDetail(slug: string) {
  return useQuery({
    queryKey: ["news", "detail", slug],
    queryFn: () => fetchNewsDetail(slug),
    enabled: slug.length > 0,
  });
}
