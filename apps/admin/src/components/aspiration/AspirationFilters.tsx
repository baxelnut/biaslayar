// Style
import "./AspirationFilters.css";
// Components
import { Button, SelectField, TextField } from "@/components";
// Utils
import { STATUS_FILTER_OPTIONS } from "@/data/aspiration";

type Option = { value: string; label: string };
type FilterKey = "status" | "kabupaten" | "kategori" | "dari" | "sampai";

type AspirationFiltersProps = {
  values: {
    status: string;
    regencyId: string;
    categoryId: string;
    from: string;
    to: string;
  };
  term: string;
  regencies: ReadonlyArray<Option>;
  categories: ReadonlyArray<Option>;
  canReset: boolean;
  onFilterChange: (key: FilterKey, value: string) => void;
  onTermChange: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
};

export function AspirationFilters({
  values,
  term,
  regencies,
  categories,
  canReset,
  onFilterChange,
  onTermChange,
  onSearch,
  onReset,
}: AspirationFiltersProps) {
  return (
    <form
      className="aspiration-filters"
      aria-label="Filter aspirasi"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <div className="aspiration-filters__grid">
        <SelectField
          label="Status"
          value={values.status}
          options={STATUS_FILTER_OPTIONS}
          onChange={(event) => onFilterChange("status", event.target.value)}
        />
        <SelectField
          label="Kabupaten atau kota"
          value={values.regencyId}
          options={[{ value: "", label: "Semua wilayah" }, ...regencies]}
          onChange={(event) => onFilterChange("kabupaten", event.target.value)}
        />
        <SelectField
          label="Kategori"
          value={values.categoryId}
          options={[{ value: "", label: "Semua kategori" }, ...categories]}
          onChange={(event) => onFilterChange("kategori", event.target.value)}
        />
        <TextField
          label="Dari tanggal"
          type="date"
          value={values.from}
          onChange={(event) => onFilterChange("dari", event.target.value)}
        />
        <TextField
          label="Sampai tanggal"
          type="date"
          value={values.to}
          onChange={(event) => onFilterChange("sampai", event.target.value)}
        />
      </div>
      <div className="aspiration-filters__search">
        <TextField
          label="Cari"
          type="search"
          maxLength={100}
          value={term}
          placeholder="Nama, kode, atau isi aspirasi"
          onChange={(event) => onTermChange(event.target.value)}
        />
        <Button type="submit" variant="secondary">
          Cari
        </Button>
        <Button variant="ghost" disabled={!canReset} onClick={onReset}>
          Atur ulang
        </Button>
      </div>
    </form>
  );
}
