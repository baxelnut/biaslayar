import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
// Style
import "./NewsListPage.css";
// Hooks
import { useNewsAdminList, type AdminNewsStatusFilter } from "@/hooks";
// Components
import { Alert, EmptyState, Pagination, Skeleton } from "@/components";
import { AdminPage, NewsFilters, NewsTable, buttonClass } from "@/components";

function parseStatus(value: string | null): AdminNewsStatusFilter | undefined {
  return value === "draft" || value === "published" || value === "scheduled"
    ? value
    : undefined;
}

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1;
}

export default function NewsListPage() {
  const [params, setParams] = useSearchParams();
  const status = parseStatus(params.get("status"));
  const term = params.get("q") ?? "";
  const page = parsePage(params.get("halaman"));
  const [draftTerm, setDraftTerm] = useState(term);

  const listQuery = useNewsAdminList({ status, term, page });
  const rows = listQuery.data?.items ?? [];

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (value) merged.set(key, value);
      else merged.delete(key);
    }
    setParams(merged, { replace: true });
  }

  return (
    <AdminPage
      title="Berita dan kegiatan"
      description="Kelola konten yang tampil di situs publik."
      actions={
        <Link to="/berita/baru" className={buttonClass()}>
          Konten baru
        </Link>
      }
    >
      <title>Berita | Admin Bias Layar</title>
      <NewsFilters
        status={status ?? ""}
        term={draftTerm}
        onStatusChange={(value) => update({ status: value, halaman: "" })}
        onTermChange={setDraftTerm}
        onSearch={() => update({ q: draftTerm.trim(), halaman: "" })}
      />

      {listQuery.isError ? (
        <Alert tone="danger" title="Daftar belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      ) : listQuery.isPending ? (
        <Skeleton height="16rem" />
      ) : rows.length === 0 ? (
        <EmptyState
          title="Belum ada konten"
          description="Tidak ada konten yang cocok dengan filter ini."
          action={
            <Link
              to="/berita/baru"
              className={buttonClass({ variant: "secondary", size: "sm" })}
            >
              Tulis konten baru
            </Link>
          }
        />
      ) : (
        <NewsTable rows={rows} />
      )}

      <Pagination
        page={page}
        pageCount={listQuery.data?.pageCount ?? 1}
        onChange={(next) => update({ halaman: next > 1 ? String(next) : "" })}
      />
    </AdminPage>
  );
}
