// Utils
import type { Tone } from "@biaslayar/lib";
import type { NewsKind } from "@biaslayar/types";
import { fromLocalInput, toLocalInput } from "@/lib/datetime";
import { validateImageFile } from "@/lib/storage";

export type PublishStatus = "draft" | "published";

export type NewsFormValues = {
  title: string;
  slug: string;
  kind: NewsKind;
  categoryId: string;
  summary: string;
  body: string;
  status: PublishStatus;
  publishedAt: string;
  coverPath: string | null;
  coverAlt: string;
  coverFile: File | null;
};

export type NewsFormErrorKey =
  | "title"
  | "slug"
  | "summary"
  | "coverAlt"
  | "coverFile"
  | "publishedAt";
export type NewsFormErrors = Partial<Record<NewsFormErrorKey, string>>;

export type NewsItemRow = {
  slug: string;
  kind: NewsKind;
  title: string;
  summary: string | null;
  body: string;
  category_id: number | null;
  cover_path: string | null;
  cover_alt: string | null;
  status: PublishStatus;
  published_at: string | null;
};

export type AdminNewsRow = {
  id: string;
  slug: string;
  title: string;
  kind: NewsKind;
  status: PublishStatus;
  publishedAt: string | null;
  updatedAt: string;
  categoryName: string | null;
};

export type MediaItem = {
  id: string;
  kind: "image" | "video";
  url: string;
  storagePath: string | null;
  caption: string | null;
};

export const EMPTY_NEWS_FORM: NewsFormValues = {
  title: "",
  slug: "",
  kind: "berita",
  categoryId: "",
  summary: "",
  body: "",
  status: "draft",
  publishedAt: "",
  coverPath: null,
  coverAlt: "",
  coverFile: null,
};

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function validateNewsForm(values: NewsFormValues): NewsFormErrors {
  const errors: NewsFormErrors = {};
  const title = values.title.trim();
  const slug = values.slug.trim();

  if (title.length < 3 || title.length > 200)
    errors.title = "Judul harus 3 sampai 200 karakter.";
  if (!SLUG_PATTERN.test(slug) || slug.length > 120) {
    errors.slug =
      "Slug hanya boleh huruf kecil, angka, dan tanda hubung (maksimal 120 karakter).";
  }
  if (values.summary.trim().length > 400)
    errors.summary = "Ringkasan maksimal 400 karakter.";
  if (values.coverAlt.trim().length > 200)
    errors.coverAlt = "Teks alternatif maksimal 200 karakter.";
  if (values.publishedAt && fromLocalInput(values.publishedAt) === null)
    errors.publishedAt = "Tanggal tidak valid.";
  if (values.coverFile) {
    const problem = validateImageFile(values.coverFile);
    if (problem) errors.coverFile = problem;
  }

  return errors;
}

export function toFormValues(row: NewsItemRow): NewsFormValues {
  return {
    title: row.title,
    slug: row.slug,
    kind: row.kind,
    categoryId: row.category_id === null ? "" : String(row.category_id),
    summary: row.summary ?? "",
    body: row.body,
    status: row.status,
    publishedAt: toLocalInput(row.published_at),
    coverPath: row.cover_path,
    coverAlt: row.cover_alt ?? "",
    coverFile: null,
  };
}

export function toNewsPayload(
  values: NewsFormValues,
  coverPath: string | null,
) {
  return {
    title: values.title.trim(),
    slug: values.slug.trim(),
    kind: values.kind,
    category_id: values.categoryId ? Number(values.categoryId) : null,
    summary: values.summary.trim() || null,
    body: values.body,
    cover_path: coverPath,
    cover_alt: coverPath ? values.coverAlt.trim() || null : null,
    status: values.status,
    published_at: fromLocalInput(values.publishedAt),
  };
}

export function getDisplayStatus(
  status: PublishStatus,
  publishedAt: string | null,
): { label: string; tone: Tone } {
  if (status === "draft") return { label: "Draf", tone: "neutral" };
  if (publishedAt && new Date(publishedAt).getTime() > Date.now())
    return { label: "Terjadwal", tone: "info" };
  return { label: "Terbit", tone: "safe" };
}
