import type { FormEvent } from "react";
// Style
import "./PressForm.css";
// Components
import { Button, FileField, Panel } from "@/components";
import { SelectField, TextAreaField, TextField } from "@/components";
// Utils
import { STATUS_OPTIONS } from "@/data/news";
import { PDF_ACCEPT, type PressFormValues, type PublishStatus } from "@/lib";

type PressFormProps = {
  values: PressFormValues;
  errors: Record<string, string>;
  newsOptions: ReadonlyArray<{ value: string; label: string }>;
  currentFileUrl: string | null;
  saving: boolean;
  submitLabel: string;
  onChange: <K extends keyof PressFormValues>(
    key: K,
    value: PressFormValues[K],
  ) => void;
  onFile: (file: File | null) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function PressForm({
  values,
  errors,
  newsOptions,
  currentFileUrl,
  saving,
  submitLabel,
  onChange,
  onFile,
  onSubmit,
}: PressFormProps) {
  return (
    <form className="press-form" onSubmit={onSubmit} noValidate>
      <Panel title="Dokumen">
        <TextField
          label="Judul"
          required
          maxLength={200}
          value={values.title}
          error={errors.title}
          onChange={(event) => onChange("title", event.target.value)}
        />
        <TextAreaField
          label="Ringkasan"
          rows={3}
          value={values.summary}
          error={errors.summary}
          hint={`${values.summary.length}/400 karakter.`}
          onChange={(event) => onChange("summary", event.target.value)}
        />
        <div className="press-form__row">
          <TextField
            label="Tanggal rilis"
            type="date"
            required
            value={values.releaseDate}
            error={errors.releaseDate}
            onChange={(event) => onChange("releaseDate", event.target.value)}
          />
          <SelectField
            label="Berita terkait"
            value={values.newsId}
            options={newsOptions}
            onChange={(event) => onChange("newsId", event.target.value)}
          />
        </div>
        <FileField
          label={currentFileUrl ? "Ganti berkas PDF" : "Berkas PDF"}
          required={!currentFileUrl}
          accept={PDF_ACCEPT}
          error={errors.file}
          hint="Format PDF, maksimal 15 MB. Diunggah saat siaran pers disimpan."
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            event.target.value = "";
            onFile(file);
          }}
        />
        {values.file && (
          <p className="press-form__chosen">
            Berkas dipilih: {values.file.name}
          </p>
        )}
        {currentFileUrl && (
          <a
            className="press-form__current"
            href={currentFileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Lihat berkas saat ini
          </a>
        )}
      </Panel>

      <Panel title="Penerbitan">
        <div className="press-form__row">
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
