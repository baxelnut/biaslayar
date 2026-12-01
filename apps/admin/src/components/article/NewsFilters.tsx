// Style
import "./NewsFilters.css";
// Components
import { Button, Tabs, TextField } from "@/components";
// Utils
import { NEWS_STATUS_TABS } from "@/data/news";

type NewsFiltersProps = {
  status: string;
  term: string;
  onStatusChange: (value: string) => void;
  onTermChange: (value: string) => void;
  onSearch: () => void;
};

export function NewsFilters({
  status,
  term,
  onStatusChange,
  onTermChange,
  onSearch,
}: NewsFiltersProps) {
  return (
    <div className="news-filters">
      <Tabs
        label="Status konten"
        items={NEWS_STATUS_TABS}
        value={status}
        onChange={onStatusChange}
      />
      <form
        className="news-filters__search"
        aria-label="Cari berita"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
      >
        <TextField
          label="Cari judul"
          type="search"
          value={term}
          onChange={(event) => onTermChange(event.target.value)}
        />
        <Button type="submit" variant="secondary">
          Cari
        </Button>
      </form>
    </div>
  );
}
