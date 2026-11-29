// Utils
import { publicUrl } from "@/lib/storage";
import type { NewsKind, NewsSummary, PressRelease } from "@/types";

export const NEWS_SUMMARY_SELECT =
  "id, slug, kind, title, summary, cover_path, cover_alt, published_at, category:news_categories(name)";

export const PRESS_SELECT = "id, title, summary, file_path, release_date";

type NewsSummaryRow = {
  id: string;
  slug: string;
  kind: NewsKind;
  title: string;
  summary: string | null;
  cover_path: string | null;
  cover_alt: string | null;
  published_at: string | null;
  category: { name: string } | null;
};

type PressRow = {
  id: string;
  title: string;
  summary: string | null;
  file_path: string;
  release_date: string;
};

export function toNewsSummary(row: NewsSummaryRow): NewsSummary {
  return {
    id: row.id,
    slug: row.slug,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    coverUrl: row.cover_path ? publicUrl("media", row.cover_path) : null,
    coverAlt: row.cover_alt,
    publishedAt: row.published_at as string,
    categoryName: row.category?.name ?? null,
  };
}

export function toPressRelease(row: PressRow): PressRelease {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    fileUrl: publicUrl("press", row.file_path),
    releaseDate: row.release_date,
  };
}
