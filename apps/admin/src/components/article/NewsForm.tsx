import type { FormEvent } from "react";
// Style
import "./NewsForm.css";
// Components
import { Button, FileField, Panel } from "@/components";
import { SelectField, TextAreaField, TextField } from "@/components";
// Utils
import { KIND_OPTIONS, STATUS_OPTIONS } from "@/data/news";
import { IMAGE_ACCEPT } from "@/lib/storage";
import type { NewsFormErrors, NewsFormValues, PublishStatus } from "@/lib/news";
import type { NewsKind } from "@/types";

type NewsFormProps = {
  values: NewsFormValues;
  errors: NewsFormErrors;
  categories: ReadonlyArray<{ value: string; label: string }>;
  coverPreviewUrl: string | null;
  saving: boolean;
  submitLabel: string;
  onChange: <K extends keyof NewsFormValues>(
    key: K,
    value: NewsFormValues[K],
  ) => void;
  onCoverFile: (file: File | null) => void;
  onCoverRemove: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function NewsForm({
  values,
  errors,
  categories,
  coverPreviewUrl,
  saving,
  submitLabel,
  onChange,
  onCoverFile,
  onCoverRemove,
  onSubmit,
}: NewsFormProps) {
  return (
    <form className="news-form" onSubmit={onSubmit} noValidate>
      <Panel title="Konten">
        <TextField
          label="Judul"
          required
          maxLength={200}
          value={values.title}
          error={errors.title}
          onChange={(event) => onChange("title", event.target.value)}
        />
        <TextField
          label="Slug"
          required
          value={values.slug}
          error={errors.slug}
          hint="Bagian akhir alamat halaman. Terisi otomatis dari judul."
          onChange={(event) => onChange("slug", event.target.value)}
        />
        <div className="news-form__row">
          <SelectField
            label="Jenis"
            value={values.kind}
            options={KIND_OPTIONS}
            onChange={(event) =>
              onChange("kind", event.target.value as NewsKind)
            }
          />
          <SelectField
            label="Kategori"
            value={values.categoryId}
            options={categories}
            onChange={(event) => onChange("categoryId", event.target.value)}
          />
        </div>
        <TextAreaField
          label="Ringkasan"
          rows={3}
          value={values.summary}
          error={errors.summary}
          hint={`${values.summary.length}/400 karakter. Tampil di daftar dan pratinjau tautan.`}
          onChange={(event) => onChange("summary", event.target.value)}
        />
        <TextAreaField
          label="Isi"
          rows={16}
          value={values.body}
          hint="Format Markdown. Foto ditambahkan lewat galeri, gambar di dalam isi tidak ditampilkan."
          onChange={(event) => onChange("body", event.target.value)}
        />
      </Panel>

      <Panel title="Foto sampul">
        {coverPreviewUrl && (
          <figure className="news-form__cover">
            <img src={coverPreviewUrl} alt="Pratinjau foto sampul" />
          </figure>
        )}
        <FileField
          label={coverPreviewUrl ? "Ganti foto sampul" : "Foto sampul"}
          accept={IMAGE_ACCEPT}
          error={errors.coverFile}
          hint="JPG, PNG, WebP, atau AVIF. Maksimal 10 MB. Diunggah saat konten disimpan."
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            event.target.value = "";
            onCoverFile(file);
          }}
        />
        {coverPreviewUrl && (
          <>
            <TextField
              label="Teks alternatif sampul"
              value={values.coverAlt}
              error={errors.coverAlt}
              hint="Deskripsi singkat untuk pembaca layar."
              onChange={(event) => onChange("coverAlt", event.target.value)}
            />
            <div>
              <Button variant="secondary" size="sm" onClick={onCoverRemove}>
                Hapus sampul
              </Button>
            </div>
          </>
        )}
      </Panel>

      <Panel title="Penerbitan">
        <div className="news-form__row">
          <SelectField
            label="Status"
            value={values.status}
            options={STATUS_OPTIONS}
            onChange={(event) =>
              onChange("status", event.target.value as PublishStatus)
            }
          />
          <TextField
            label="Tanggal terbit"
            type="datetime-local"
            value={values.publishedAt}
            error={errors.publishedAt}
            hint="Kosongkan untuk terbit sekarang. Tanggal mendatang menjadwalkan penayangan."
            onChange={(event) => onChange("publishedAt", event.target.value)}
          />
        </div>
      </Panel>

      <div>
        <Button type="submit" size="lg" loading={saving}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
