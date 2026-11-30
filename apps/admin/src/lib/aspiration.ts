// Utils
import { ASPIRATION_STATUSES, type AspirationStatus } from "@/types";

export type AspirationFilters = {
  status?: AspirationStatus;
  regencyId?: number;
  categoryId?: number;
  from: string;
  to: string;
  term: string;
  page: number;
};

export type AdminAspirationRow = {
  id: string;
  code: string;
  name: string;
  contact: string | null;
  regency: string;
  category: string;
  message: string;
  status: AspirationStatus;
  createdAt: string;
};

export type AspirationHistoryEntry = {
  id: number;
  from: AspirationStatus | null;
  to: AspirationStatus;
  note: string | null;
  by: string;
  at: string;
};

export type AspirationNoteEntry = {
  id: string;
  note: string;
  by: string;
  at: string;
};

export type AspirationDetail = AdminAspirationRow & {
  consentVersion: string;
  consentAt: string;
  statusUpdatedAt: string;
  history: AspirationHistoryEntry[];
  notes: AspirationNoteEntry[];
};

type RowSource = {
  id: string;
  tracking_code: string;
  name: string;
  contact: string | null;
  message: string;
  status: AspirationStatus;
  created_at: string;
  regency: { name: string } | null;
  category: { name: string } | null;
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseId(value: string | null) {
  const id = Number(value);
  return Number.isInteger(id) && id >= 1 && id <= 32767 ? id : undefined;
}

function parseDate(value: string | null) {
  return value && DATE_PATTERN.test(value) ? value : "";
}

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1;
}

export function parseAspirationFilters(
  params: URLSearchParams,
): AspirationFilters {
  const status = params.get("status");

  return {
    status: ASPIRATION_STATUSES.includes(status as AspirationStatus)
      ? (status as AspirationStatus)
      : undefined,
    regencyId: parseId(params.get("kabupaten")),
    categoryId: parseId(params.get("kategori")),
    from: parseDate(params.get("dari")),
    to: parseDate(params.get("sampai")),
    term: (params.get("q") ?? "").slice(0, 100),
    page: parsePage(params.get("halaman")),
  };
}

export function hasActiveFilters(filters: AspirationFilters) {
  return Boolean(
    filters.status ||
    filters.regencyId ||
    filters.categoryId ||
    filters.from ||
    filters.to ||
    filters.term.trim(),
  );
}

export function toAdminAspirationRow(row: RowSource): AdminAspirationRow {
  return {
    id: row.id,
    code: row.tracking_code,
    name: row.name,
    contact: row.contact,
    regency: row.regency?.name ?? "-",
    category: row.category?.name ?? "-",
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
  };
}
