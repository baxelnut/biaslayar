// Utils
import type { SiteSettingKey } from "@/types";

export type SettingFieldKind =
  | "text"
  | "textarea"
  | "email"
  | "phone"
  | "url"
  | "mapEmbed";

export type SettingField = {
  key: string;
  label: string;
  kind: SettingFieldKind;
  maxLength: number;
  group: string;
  hint?: string;
  placeholder?: string;
  rows?: number;
};

export type RowField = {
  key: string;
  label: string;
  required?: boolean;
  maxLength?: number;
};

export type SettingsSection = {
  slug: string;
  key: SiteSettingKey;
  label: string;
  fields?: ReadonlyArray<SettingField>;
};

export const PROFILE_FIELDS: ReadonlyArray<SettingField> = [
  {
    key: "full_name",
    label: "Nama lengkap dan gelar",
    kind: "text",
    maxLength: 120,
    group: "Identitas",
  },
  {
    key: "title",
    label: "Jabatan",
    kind: "text",
    maxLength: 160,
    group: "Identitas",
  },
  {
    key: "dapil",
    label: "Daerah pemilihan",
    kind: "text",
    maxLength: 120,
    group: "Identitas",
    hint: "Tampil sebagai label di Beranda.",
  },
  {
    key: "commission",
    label: "Komisi",
    kind: "text",
    maxLength: 120,
    group: "Identitas",
    hint: "Opsional. Tampil sebagai label di Beranda.",
  },
  {
    key: "photo_caption",
    label: "Keterangan foto",
    kind: "text",
    maxLength: 200,
    group: "Foto",
  },
  {
    key: "intro",
    label: "Ringkasan profil",
    kind: "textarea",
    maxLength: 600,
    group: "Ringkasan dan biografi",
    rows: 4,
    hint: "Tampil di Beranda dan pratinjau tautan.",
  },
  {
    key: "biography",
    label: "Biografi",
    kind: "textarea",
    maxLength: 20000,
    group: "Ringkasan dan biografi",
    rows: 14,
    hint: "Pisahkan paragraf dengan satu baris kosong.",
  },
];

export const CONTACT_FIELDS: ReadonlyArray<SettingField> = [
  {
    key: "office_name",
    label: "Nama kantor",
    kind: "text",
    maxLength: 120,
    group: "Kantor",
  },
  {
    key: "address",
    label: "Alamat",
    kind: "textarea",
    maxLength: 300,
    group: "Kantor",
    rows: 3,
  },
  {
    key: "phone",
    label: "Telepon",
    kind: "phone",
    maxLength: 30,
    group: "Kantor",
  },
  {
    key: "email",
    label: "Email",
    kind: "email",
    maxLength: 120,
    group: "Kantor",
  },
  {
    key: "hours",
    label: "Jam layanan",
    kind: "text",
    maxLength: 160,
    group: "Kantor",
  },
  {
    key: "media_name",
    label: "Narahubung media",
    kind: "text",
    maxLength: 120,
    group: "Kontak media",
  },
  {
    key: "media_phone",
    label: "Telepon media",
    kind: "phone",
    maxLength: 30,
    group: "Kontak media",
  },
  {
    key: "media_email",
    label: "Email media",
    kind: "email",
    maxLength: 120,
    group: "Kontak media",
  },
  {
    key: "map_url",
    label: "Tautan peta",
    kind: "url",
    maxLength: 500,
    group: "Peta",
    placeholder: "https://maps.app.goo.gl/...",
    hint: "Tautan https untuk tombol Buka di peta.",
  },
  {
    key: "map_embed_url",
    label: "Kode sematan peta",
    kind: "mapEmbed",
    maxLength: 800,
    group: "Peta",
    hint: "Di Google Maps pilih Bagikan, Sematkan peta, lalu tempel kodenya. Alamat src diambil otomatis.",
  },
];

export const SOCIAL_FIELDS: ReadonlyArray<SettingField> = [
  {
    key: "instagram",
    label: "Instagram",
    kind: "url",
    maxLength: 300,
    group: "Akun resmi",
    placeholder: "https://www.instagram.com/...",
  },
  {
    key: "facebook",
    label: "Facebook",
    kind: "url",
    maxLength: 300,
    group: "Akun resmi",
    placeholder: "https://www.facebook.com/...",
  },
  {
    key: "youtube",
    label: "YouTube",
    kind: "url",
    maxLength: 300,
    group: "Akun resmi",
    placeholder: "https://www.youtube.com/...",
  },
  {
    key: "x",
    label: "X",
    kind: "url",
    maxLength: 300,
    group: "Akun resmi",
    placeholder: "https://x.com/...",
  },
  {
    key: "tiktok",
    label: "TikTok",
    kind: "url",
    maxLength: 300,
    group: "Akun resmi",
    placeholder: "https://www.tiktok.com/@...",
  },
];

export const FACT_ROW_FIELDS: ReadonlyArray<RowField> = [
  { key: "label", label: "Label", required: true, maxLength: 80 },
  { key: "value", label: "Isi", required: true, maxLength: 200 },
];

export const CAREER_ROW_FIELDS: ReadonlyArray<RowField> = [
  { key: "period", label: "Periode", required: true, maxLength: 40 },
  { key: "position", label: "Jabatan", required: true, maxLength: 160 },
  { key: "organization", label: "Organisasi", maxLength: 160 },
];

export const SETTINGS_SECTIONS: ReadonlyArray<SettingsSection> = [
  { slug: "profil", key: "profile", label: "Profil", fields: PROFILE_FIELDS },
  { slug: "kontak", key: "contact", label: "Kontak", fields: CONTACT_FIELDS },
  {
    slug: "sosial",
    key: "social",
    label: "Media sosial",
    fields: SOCIAL_FIELDS,
  },
];

export function byGroup(
  fields: ReadonlyArray<SettingField>,
  ...groups: string[]
) {
  return fields.filter((field) => groups.includes(field.group));
}
