import { useMutation } from "@tanstack/react-query";
// Utils
import { ASPIRATION_STATUS_LABEL } from "@/types";
import { EXPORT_BATCH, EXPORT_MAX_ROWS } from "@/data/aspiration";
import { formatDateTime, downloadCsv, toCsv } from "@/lib";
import { toAdminAspirationRow, aspirationQuery } from "@/lib";
import type { AdminAspirationRow, AspirationFilters } from "@/lib";

const HEADER = [
  "Kode",
  "Diterima",
  "Nama",
  "Kontak",
  "Kabupaten atau kota",
  "Kategori",
  "Status",
  "Isi aspirasi",
];

async function exportAspirations(filters: AspirationFilters) {
  const rows: AdminAspirationRow[] = [];
  let truncated = false;

  for (let from = 0; from < EXPORT_MAX_ROWS; from += EXPORT_BATCH) {
    const { data, error } = await aspirationQuery(filters).range(
      from,
      from + EXPORT_BATCH - 1,
    );

    if (error?.code === "PGRST103") break;
    if (error) throw error;

    rows.push(...(data ?? []).map(toAdminAspirationRow));
    if ((data ?? []).length < EXPORT_BATCH) break;
    if (from + EXPORT_BATCH >= EXPORT_MAX_ROWS) truncated = true;
  }

  const body = rows.map((row) => [
    row.code,
    formatDateTime(row.createdAt),
    row.name,
    row.contact ?? "",
    row.regency,
    row.category,
    ASPIRATION_STATUS_LABEL[row.status],
    row.message,
  ]);

  const stamp = new Date().toISOString().slice(0, 10);
  downloadCsv(`aspirasi-${stamp}.csv`, toCsv([HEADER, ...body]));

  return { count: rows.length, truncated };
}

export function useExportAspirations() {
  return useMutation({ mutationFn: exportAspirations });
}
