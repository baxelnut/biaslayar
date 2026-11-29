export const ADMIN_PAGE_SIZE = 15;

export const NEWS_STATUS_TABS = [
  { value: "", label: "Semua" },
  { value: "draft", label: "Draf" },
  { value: "published", label: "Terbit" },
  { value: "scheduled", label: "Terjadwal" },
] as const;

export const KIND_OPTIONS = [
  { value: "berita", label: "Berita" },
  { value: "kegiatan", label: "Kegiatan" },
] as const;

export const STATUS_OPTIONS = [
  { value: "draft", label: "Draf (belum tampil di situs)" },
  { value: "published", label: "Terbitkan" },
] as const;
