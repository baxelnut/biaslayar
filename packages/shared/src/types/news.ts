export type NewsKind = "berita" | "kegiatan";

export const NEWS_KIND_LABEL: Record<NewsKind, string> = {
  berita: "Berita",
  kegiatan: "Kegiatan",
};

export type NewsSummary = {
  id: string;
  slug: string;
  kind: NewsKind;
  title: string;
  summary: string | null;
  coverUrl: string | null;
  coverAlt: string | null;
  publishedAt: string;
  categoryName: string | null;
};
