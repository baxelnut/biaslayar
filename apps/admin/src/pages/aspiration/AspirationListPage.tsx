import { useState } from "react";
import { useSearchParams } from "react-router-dom";
// Style
import "./AspirationListPage.css";
// Hooks
import { useAspirationList, useExportAspirations } from "@/hooks";
import { useCategoryOptions, useRegencyOptions } from "@/hooks";
// Components
import { Alert, Button, EmptyState, Pagination, Skeleton } from "@/components";
import { AdminPage, AspirationFilters, AspirationTable } from "@/components";
// Utils
import { toast, describeError } from "@/lib";
import { hasActiveFilters, parseAspirationFilters } from "@/lib";

export default function AspirationListPage() {
  const [params, setParams] = useSearchParams();
  const filters = parseAspirationFilters(params);
  const [draftTerm, setDraftTerm] = useState(filters.term);

  const listQuery = useAspirationList(filters);
  const regencies = useRegencyOptions();
  const categories = useCategoryOptions();
  const exporter = useExportAspirations();

  const rows = listQuery.data?.items ?? [];
  const total = listQuery.data?.total ?? 0;

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (value) merged.set(key, value);
      else merged.delete(key);
    }
    setParams(merged, { replace: true });
  }

  function reset() {
    setParams(new URLSearchParams(), { replace: true });
    setDraftTerm("");
  }

  async function handleExport() {
    try {
      const result = await exporter.mutateAsync(filters);
      toast.success(`${result.count} aspirasi diekspor.`);
      if (result.truncated)
        toast.warning(
          "Ekspor dibatasi 5.000 baris. Persempit filter untuk data lainnya.",
        );
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  return (
    <AdminPage
      title="Kotak masuk aspirasi"
      description={
        listQuery.data
          ? `${total} aspirasi sesuai filter.`
          : "Aspirasi yang masuk melalui situs publik."
      }
      actions={
        <Button
          variant="secondary"
          loading={exporter.isPending}
          disabled={total === 0}
          onClick={handleExport}
        >
          Ekspor CSV
        </Button>
      }
    >
      <title>Aspirasi | Admin Bias Layar</title>
      <AspirationFilters
        values={{
          status: filters.status ?? "",
          regencyId: filters.regencyId ? String(filters.regencyId) : "",
          categoryId: filters.categoryId ? String(filters.categoryId) : "",
          from: filters.from,
          to: filters.to,
        }}
        term={draftTerm}
        regencies={regencies.data ?? []}
        categories={categories.data ?? []}
        canReset={hasActiveFilters(filters) || draftTerm.trim() !== ""}
        onFilterChange={(key, value) => update({ [key]: value, halaman: "" })}
        onTermChange={setDraftTerm}
        onSearch={() => update({ q: draftTerm.trim(), halaman: "" })}
        onReset={reset}
      />

      {listQuery.isError ? (
        <Alert tone="danger" title="Daftar belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      ) : listQuery.isPending ? (
        <Skeleton height="16rem" />
      ) : rows.length === 0 ? (
        <EmptyState
          title="Belum ada aspirasi"
          description="Tidak ada aspirasi yang cocok dengan filter ini."
        />
      ) : (
        <AspirationTable rows={rows} />
      )}

      <Pagination
        page={filters.page}
        pageCount={listQuery.data?.pageCount ?? 1}
        onChange={(next) => update({ halaman: next > 1 ? String(next) : "" })}
      />
    </AdminPage>
  );
}
