// Utils
import { httpsUrl, mapEmbedUrl } from "@/lib";
import type { SettingField } from "@/data/settings";

export type FieldValues = Record<string, string>;
export type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\-\s.]{5,30}$/;
const IFRAME_SRC = /src=["']([^"']+)["']/i;

export function cleanFieldValue(field: SettingField, raw: string) {
  const value = raw.trim();
  if (field.kind === "mapEmbed") {
    const match = value.match(IFRAME_SRC);
    return match ? match[1].trim() : value;
  }
  return value;
}

export function toFieldValues(
  fields: ReadonlyArray<SettingField>,
  source: Record<string, unknown>,
): FieldValues {
  return Object.fromEntries(
    fields.map((field) => {
      const value = source[field.key];
      return [field.key, typeof value === "string" ? value : ""];
    }),
  );
}

export function validateFields(
  fields: ReadonlyArray<SettingField>,
  values: FieldValues,
): FieldErrors {
  const errors: FieldErrors = {};

  for (const field of fields) {
    const value = cleanFieldValue(field, values[field.key] ?? "");
    if (!value) continue;

    if (value.length > field.maxLength) {
      errors[field.key] =
        `${field.label} maksimal ${field.maxLength} karakter.`;
    } else if (field.kind === "email" && !EMAIL_PATTERN.test(value)) {
      errors[field.key] = "Format email tidak valid.";
    } else if (field.kind === "phone" && !PHONE_PATTERN.test(value)) {
      errors[field.key] = "Format nomor telepon tidak valid.";
    } else if (field.kind === "url" && !httpsUrl(value)) {
      errors[field.key] = "Tautan harus valid dan diawali https://.";
    } else if (field.kind === "mapEmbed" && !mapEmbedUrl(value)) {
      errors[field.key] =
        "Gunakan sematan Google Maps (https://www.google.com/maps/embed...).";
    }
  }

  return errors;
}

export function toFieldPayload(
  fields: ReadonlyArray<SettingField>,
  values: FieldValues,
) {
  const payload: Record<string, string> = {};
  for (const field of fields) {
    const value = cleanFieldValue(field, values[field.key] ?? "");
    if (value) payload[field.key] = value;
  }
  return payload;
}

export function mergeSetting(
  existing: Record<string, unknown>,
  managed: ReadonlyArray<string>,
  next: Record<string, unknown>,
) {
  const result: Record<string, unknown> = { ...existing };
  for (const key of managed) delete result[key];
  return { ...result, ...next };
}
