import type { FormEvent } from "react";
// Style
import "./ProfileForm.css";
// Components
import { Button, FileField, Panel, TextField } from "@/components";
import { RowsEditor, SettingsFields } from ".";
// Utils
import { CAREER_ROW_FIELDS, FACT_ROW_FIELDS } from "@/data";
import { PROFILE_FIELDS, byGroup } from "@/data/settings";
import { IMAGE_ACCEPT, type ProfileFormValues, type RowItem } from "@/lib";

type ProfileFormProps = {
  values: ProfileFormValues;
  errors: Record<string, string>;
  photoPreviewUrl: string | null;
  saving: boolean;
  onTextChange: (key: string, value: string) => void;
  onPhotoFile: (file: File | null) => void;
  onPhotoRemove: () => void;
  onFactsChange: (rows: RowItem[]) => void;
  onCareerChange: (rows: RowItem[]) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function ProfileForm({
  values,
  errors,
  photoPreviewUrl,
  saving,
  onTextChange,
  onPhotoFile,
  onPhotoRemove,
  onFactsChange,
  onCareerChange,
  onSubmit,
}: ProfileFormProps) {
  return (
    <form className="profile-form" onSubmit={onSubmit} noValidate>
      <SettingsFields
        fields={byGroup(PROFILE_FIELDS, "Identitas")}
        values={values.texts}
        errors={errors}
        onChange={onTextChange}
      />

      <Panel title="Foto resmi">
        {photoPreviewUrl && (
          <figure className="profile-form__photo">
            <img src={photoPreviewUrl} alt="Pratinjau foto resmi" />
          </figure>
        )}
        <FileField
          label={photoPreviewUrl ? "Ganti foto resmi" : "Foto resmi"}
          accept={IMAGE_ACCEPT}
          error={errors.photoFile}
          hint="JPG, PNG, WebP, atau AVIF. Maksimal 10 MB. Rasio potret (4:5) paling pas. Diunggah saat disimpan."
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            event.target.value = "";
            onPhotoFile(file);
          }}
        />
        {photoPreviewUrl && (
          <>
            <TextField
              label="Keterangan foto"
              maxLength={200}
              value={values.texts.photo_caption ?? ""}
              error={errors.photo_caption}
              onChange={(event) =>
                onTextChange("photo_caption", event.target.value)
              }
            />
            <div>
              <Button variant="secondary" size="sm" onClick={onPhotoRemove}>
                Hapus foto
              </Button>
            </div>
          </>
        )}
      </Panel>

      <SettingsFields
        fields={byGroup(PROFILE_FIELDS, "Ringkasan dan biografi")}
        values={values.texts}
        errors={errors}
        onChange={onTextChange}
      />

      <RowsEditor
        title="Data ringkas"
        description="Tampil sebagai kartu di halaman Profil, misalnya daerah pemilihan atau komisi."
        rows={values.facts}
        fields={FACT_ROW_FIELDS}
        max={12}
        addLabel="Tambah data"
        error={errors.facts}
        onChange={onFactsChange}
      />

      <RowsEditor
        title="Karier dan organisasi"
        description="Tampil sebagai lini masa di halaman Profil, urutkan dari yang terbaru."
        rows={values.career}
        fields={CAREER_ROW_FIELDS}
        max={30}
        addLabel="Tambah riwayat"
        error={errors.career}
        onChange={onCareerChange}
      />

      <div>
        <Button type="submit" size="lg" loading={saving}>
          Simpan profil
        </Button>
      </div>
    </form>
  );
}
