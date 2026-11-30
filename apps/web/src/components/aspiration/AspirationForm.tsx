import type { FormEvent, RefObject } from "react";
// Style
import "./AspirationForm.css";
// Components
import { SelectField, TextAreaField, TextField } from "@/components";
import { Button, CheckboxField, Panel } from "@/components";
import { TurnstileField, HoneypotField } from "@/components";
// Utils
import type { FormErrors } from "@/hooks";
import { CONTACT_MAX, MESSAGE_LIMITS, NAME_LIMITS } from "@/data/aspiration";
import type { AspirationFormValues, SelectOption } from "@/lib/aspiration";
import type { TurnstileStatus } from "@/lib/turnstile";

type AspirationFormProps = {
  values: AspirationFormValues;
  errors: FormErrors;
  regencies: ReadonlyArray<SelectOption>;
  categories: ReadonlyArray<SelectOption>;
  turnstile: {
    containerRef: RefObject<HTMLDivElement | null>;
    status: TurnstileStatus;
  };
  submitting: boolean;
  submitDisabled: boolean;
  onChange: <K extends keyof AspirationFormValues>(
    key: K,
    value: AspirationFormValues[K],
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AspirationForm({
  values,
  errors,
  regencies,
  categories,
  turnstile,
  submitting,
  submitDisabled,
  onChange,
  onSubmit,
}: AspirationFormProps) {
  return (
    <Panel
      title="Formulir aspirasi"
      description="Kolom bertanda * wajib diisi."
    >
      <form className="aspiration-form" onSubmit={onSubmit} noValidate>
        <TextField
          label="Nama"
          required
          autoComplete="name"
          maxLength={NAME_LIMITS.max}
          value={values.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />
        <TextField
          label="Kontak (opsional)"
          autoComplete="off"
          maxLength={CONTACT_MAX}
          value={values.contact}
          error={errors.contact}
          hint="Email atau nomor telepon, hanya jika Anda bersedia dihubungi staf."
          onChange={(event) => onChange("contact", event.target.value)}
        />
        <div className="aspiration-form__row">
          <SelectField
            label="Kabupaten atau kota"
            required
            placeholder="Pilih kabupaten atau kota"
            value={values.regencyId}
            options={regencies}
            error={errors.regencyId}
            onChange={(event) => onChange("regencyId", event.target.value)}
          />
          <SelectField
            label="Kategori"
            required
            placeholder="Pilih kategori"
            value={values.categoryId}
            options={categories}
            error={errors.categoryId}
            onChange={(event) => onChange("categoryId", event.target.value)}
          />
        </div>
        <TextAreaField
          label="Isi aspirasi"
          required
          rows={8}
          maxLength={MESSAGE_LIMITS.max}
          value={values.message}
          error={errors.message}
          hint={`${values.message.length}/${MESSAGE_LIMITS.max} karakter, minimal ${MESSAGE_LIMITS.min}. Hindari mencantumkan nomor identitas, rekening, atau data sensitif lainnya.`}
          onChange={(event) => onChange("message", event.target.value)}
        />
        <HoneypotField
          value={values.website}
          onChange={(value) => onChange("website", value)}
        />
        <CheckboxField
          checked={values.consent}
          error={errors.consent}
          onChange={(event) => onChange("consent", event.target.checked)}
          label={
            <>
              Saya menyetujui pemrosesan data pribadi saya untuk mencatat dan
              menindaklanjuti aspirasi ini sesuai{" "}
              <a
                className="aspiration-form__link"
                href="/kebijakan-privasi"
                target="_blank"
                rel="noopener noreferrer"
              >
                Kebijakan Privasi
              </a>
              .
            </>
          }
        />
        <TurnstileField
          containerRef={turnstile.containerRef}
          status={turnstile.status}
          error={errors.turnstile}
        />
        <Button
          type="submit"
          size="lg"
          block
          loading={submitting}
          disabled={submitDisabled}
        >
          Kirim aspirasi
        </Button>
      </form>
    </Panel>
  );
}
