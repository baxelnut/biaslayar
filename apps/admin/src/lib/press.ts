// Utils
import { fromLocalInput, toLocalInput, todayInput } from "@/lib";
import { validatePdfFile, type PublishStatus } from "@/lib";

export type PressFormValues = {
  title: string;
  summary: string;
  releaseDate: string;
  newsId: string;
  status: PublishStatus;
  publishedAt: string;
  filePath: string | null;
  file: File | null;
};

export type PressItemRow = {
  title: string;
  summary: string | null;
  release_date: string;
  news_id: string | null;
  file_path: string;
  status: PublishStatus;
  published_at: string | null;
};

export type AdminPressRow = {
  id: string;
  title: string;
  releaseDate: string;
  status: PublishStatus;
  publishedAt: string | null;
  newsTitle: string | null;
};

export function emptyPressForm(): PressFormValues {
  return {
    title: "",
    summary: "",
    releaseDate: todayInput(),
    newsId: "",
    status: "draft",
    publishedAt: "",
    filePath: null,
    file: null,
  };
}

export function validatePressForm(
  values: PressFormValues,
): Record<string, string> {
  const errors: Record<string, string> = {};
  const title = values.title.trim();

  if (title.length < 3 || title.length > 200)
    errors.title = "Judul harus 3 sampai 200 karakter.";
  if (values.summary.trim().length > 400)
    errors.summary = "Ringkasan maksimal 400 karakter.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.releaseDate))
    errors.releaseDate = "Tanggal rilis wajib diisi.";
  if (values.publishedAt && fromLocalInput(values.publishedAt) === null)
    errors.publishedAt = "Tanggal tidak valid.";

  if (values.file) {
    const problem = validatePdfFile(values.file);
    if (problem) errors.file = problem;
  } else if (!values.filePath) {
    errors.file = "Unggah berkas PDF siaran pers.";
  }

  return errors;
}

export function toPressForm(row: PressItemRow): PressFormValues {
  return {
    title: row.title,
    summary: row.summary ?? "",
    releaseDate: row.release_date,
    newsId: row.news_id ?? "",
    status: row.status,
    publishedAt: toLocalInput(row.published_at),
    filePath: row.file_path,
    file: null,
  };
}

export function toPressPayload(values: PressFormValues, filePath: string) {
  return {
    title: values.title.trim(),
    summary: values.summary.trim() || null,
    release_date: values.releaseDate,
    news_id: values.newsId || null,
    status: values.status,
    published_at: fromLocalInput(values.publishedAt),
    file_path: filePath,
  };
}
