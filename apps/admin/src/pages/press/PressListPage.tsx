import { Link, useSearchParams } from "react-router-dom";
// Style
import "./PressListPage.css";
// Hooks
import { usePressAdminList, type AdminNewsStatusFilter } from "@/hooks";
// Components
import { Alert, EmptyState, Pagination, Skeleton } from "@/components";
import { AdminPage, PressTable, Tabs, buttonClass } from "@/components";
// Utils
import { NEWS_STATUS_TABS } from "@/data/news";

function parseStatus(value: string | null): AdminNewsStatusFilter | undefined {
  return value === "draft" || value === "published" || value === "scheduled"
    ? value
    : undefined;
}

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1;
}

export default function PressListPage() {
  const [params, setParams] = useSearchParams();
  const status = parseStatus(params.get("status"));
  const page = parsePage(params.get("halaman"));

  const listQuery = usePressAdminList({ status, page });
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
      title="Siaran pers"
      description="Dokumen PDF yang dapat diunduh di situs publik."
      actions={
        <Link to="/siaran-pers/baru" className={buttonClass()}>
          Siaran pers baru
        </Link>
      }
    >
      <title>Siaran Pers | Admin Bias Layar</title>
      <Tabs
        label="Status siaran pers"
        items={NEWS_STATUS_TABS}
        value={status ?? ""}
        onChange={(value) => update({ status: value, halaman: "" })}
      />

      {listQuery.isError ? (
        <Alert tone="danger" title="Daftar belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      ) : listQuery.isPending ? (
        <Skeleton height="12rem" />
      ) : rows.length === 0 ? (
        <EmptyState
          title="Belum ada siaran pers"
          description="Tidak ada siaran pers yang cocok dengan filter ini."
          action={
            <Link
              to="/siaran-pers/baru"
              className={buttonClass({ variant: "secondary", size: "sm" })}
            >
              Tambah siaran pers
            </Link>
          }
        />
      ) : (
        <PressTable rows={rows} />
      )}

      <Pagination
        page={page}
        pageCount={listQuery.data?.pageCount ?? 1}
        onChange={(next) => update({ halaman: next > 1 ? String(next) : "" })}
      />
    </AdminPage>
  );
}
