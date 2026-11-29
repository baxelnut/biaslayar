export type NewsKind = "berita" | "kegiatan";

export const NEWS_KIND_LABEL: Record<NewsKind, string> = {
  berita: "Berita",
  kegiatan: "Kegiatan",
};

export type NewsCategory = {
  id: number;
  slug: string;
  name: string;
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

export type GalleryImage = {
  id: string;
  url: string;
  caption: string | null;
};

export type NewsVideo = {
  id: string;
  url: string;
  embedUrl: string | null;
  caption: string | null;
};

export type PressRelease = {
  id: string;
  title: string;
  summary: string | null;
  fileUrl: string;
  releaseDate: string;
};

export type NewsDetail = NewsSummary & {
  body: string;
  updatedAt: string;
  images: GalleryImage[];
  videos: NewsVideo[];
  pressReleases: PressRelease[];
};