// Utils
import type { FormErrors } from "@/hooks";
import { CONSENT_VERSION, CONTACT_MAX } from "@/data/aspiration";
import { MESSAGE_LIMITS, NAME_LIMITS } from "@/data/aspiration";
import { ASPIRATION_STATUSES, type AspirationStatus } from "@/types";

export type SelectOption = { value: string; label: string };

export type AspirationFormValues = {
  name: string;
  contact: string;
  regencyId: string;
  categoryId: string;
  message: string;
  consent: boolean;
  website: string;
};

export type AspirationPayload = {
  name: string;
  contact: string;
  regencyId: number;
  categoryId: number;
  message: string;
  consent: boolean;
  consentVersion: string;
  website: string;
  turnstileToken: string;
};

export type TimelineEntry = { status: AspirationStatus; at: string };

export type TrackedAspiration = {
  code: string;
  regency: string;
  category: string;
  status: AspirationStatus;
  createdAt: string;
  statusUpdatedAt: string;
  timeline: TimelineEntry[];
};

export const EMPTY_ASPIRATION_FORM: AspirationFormValues = {
  name: "",
  contact: "",
  regencyId: "",
  categoryId: "",
  message: "",
  consent: false,
  website: "",
};

export class AspirationSubmitError extends Error {
  key: string;

  constructor(key: string) {
    super(key);
    this.key = key;
  }
}

export function validateAspirationForm(
  values: AspirationFormValues,
): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const message = values.message.trim();

  if (name.length < NAME_LIMITS.min || name.length > NAME_LIMITS.max) {
    errors.name = `Nama harus ${NAME_LIMITS.min} sampai ${NAME_LIMITS.max} karakter.`;
  }
  if (values.contact.trim().length > CONTACT_MAX)
    errors.contact = `Kontak maksimal ${CONTACT_MAX} karakter.`;
  if (!values.regencyId) errors.regencyId = "Pilih kabupaten atau kota.";
  if (!values.categoryId) errors.categoryId = "Pilih kategori aspirasi.";
  if (
    message.length < MESSAGE_LIMITS.min ||
    message.length > MESSAGE_LIMITS.max
  ) {
    errors.message = `Isi aspirasi harus ${MESSAGE_LIMITS.min} sampai ${MESSAGE_LIMITS.max} karakter.`;
  }
  if (!values.consent)
    errors.consent = "Persetujuan pemrosesan data pribadi wajib diberikan.";

  return errors;
}

export function toSubmitPayload(
  values: AspirationFormValues,
  turnstileToken: string,
): AspirationPayload {
  return {
    name: values.name.trim(),
    contact: values.contact.trim(),
    regencyId: Number(values.regencyId),
    categoryId: Number(values.categoryId),
    message: values.message.trim(),
    consent: values.consent,
    consentVersion: CONSENT_VERSION,
    website: values.website,
    turnstileToken,
  };
}

export function parseTimeline(value: unknown): TimelineEntry[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry) => {
    if (typeof entry !== "object" || entry === null) return [];
    const { status, at } = entry as { status?: unknown; at?: unknown };
    if (
      !ASPIRATION_STATUSES.includes(status as AspirationStatus) ||
      typeof at !== "string"
    )
      return [];
    return [{ status: status as AspirationStatus, at }];
  });
}
