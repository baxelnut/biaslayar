// Utils
import type { ProfileSettings } from "@/types";
import { PROFILE_FIELDS } from "@/data/settings";
import { toFieldPayload, toFieldValues, validateFields } from "@/lib";
import { validateImageFile, type FieldValues } from "@/lib";

export type RowItem = Record<string, string>;

export type ProfileFormValues = {
  texts: FieldValues;
  photoPath: string | null;
  photoFile: File | null;
  facts: RowItem[];
  career: RowItem[];
};

export const PROFILE_KEYS: ReadonlyArray<string> = [
  ...PROFILE_FIELDS.map((field) => field.key),
  "photo_path",
  "facts",
  "career",
];

const isBlank = (row: RowItem) =>
  Object.values(row).every((value) => value.trim() === "");

export function toProfileForm(profile: ProfileSettings): ProfileFormValues {
  return {
    texts: toFieldValues(PROFILE_FIELDS, profile),
    photoPath: profile.photo_path ?? null,
    photoFile: null,
    facts: (profile.facts ?? []).map((fact) => ({
      label: fact.label ?? "",
      value: fact.value ?? "",
    })),
    career: (profile.career ?? []).map((item) => ({
      period: item.period ?? "",
      position: item.position ?? "",
      organization: item.organization ?? "",
    })),
  };
}

export function validateProfileForm(
  values: ProfileFormValues,
): Record<string, string> {
  const errors: Record<string, string> = validateFields(
    PROFILE_FIELDS,
    values.texts,
  );

  if (values.photoFile) {
    const problem = validateImageFile(values.photoFile);
    if (problem) errors.photoFile = problem;
  }

  const facts = values.facts.filter((row) => !isBlank(row));
  if (facts.length > 12) errors.facts = "Maksimal 12 baris.";
  else if (facts.some((row) => !row.label.trim() || !row.value.trim())) {
    errors.facts = "Setiap baris harus mengisi label dan isi.";
  } else if (
    facts.some(
      (row) => row.label.trim().length > 80 || row.value.trim().length > 200,
    )
  ) {
    errors.facts = "Label maksimal 80 karakter dan isi maksimal 200 karakter.";
  }

  const career = values.career.filter((row) => !isBlank(row));
  if (career.length > 30) errors.career = "Maksimal 30 baris.";
  else if (career.some((row) => !row.period.trim() || !row.position.trim())) {
    errors.career = "Setiap baris harus mengisi periode dan jabatan.";
  } else if (
    career.some(
      (row) =>
        row.period.trim().length > 40 ||
        row.position.trim().length > 160 ||
        (row.organization ?? "").trim().length > 160,
    )
  ) {
    errors.career =
      "Periode maksimal 40 karakter, jabatan dan organisasi maksimal 160 karakter.";
  }

  return errors;
}

export function toProfilePayload(
  values: ProfileFormValues,
  photoPath: string | null,
) {
  const payload: Record<string, unknown> = toFieldPayload(
    PROFILE_FIELDS,
    values.texts,
  );

  if (photoPath) payload.photo_path = photoPath;
  else delete payload.photo_caption;

  const facts = values.facts
    .filter((row) => !isBlank(row))
    .map((row) => ({ label: row.label.trim(), value: row.value.trim() }));
  if (facts.length > 0) payload.facts = facts;

  const career = values.career
    .filter((row) => !isBlank(row))
    .map((row) => {
      const organization = (row.organization ?? "").trim();
      return {
        period: row.period.trim(),
        position: row.position.trim(),
        ...(organization ? { organization } : {}),
      };
    });
  if (career.length > 0) payload.career = career;

  return payload;
}
