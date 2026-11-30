import type { RefObject } from "react";
// Style
import "./TurnstileField.css";
// Components
import { Alert, FieldError } from "@/components";
// Utils
import type { TurnstileStatus } from "@/lib/turnstile";

type TurnstileFieldProps = {
  containerRef: RefObject<HTMLDivElement | null>;
  status: TurnstileStatus;
  error?: string;
};

export function TurnstileField({
  containerRef,
  status,
  error,
}: TurnstileFieldProps) {
  return (
    <div className="turnstile">
      <p className="turnstile__label">Verifikasi keamanan</p>
      <div ref={containerRef} className="turnstile__box" />
      {status === "loading" && (
        <p className="turnstile__note">Memuat verifikasi...</p>
      )}
      {status === "error" && (
        <Alert tone="warning">
          Verifikasi keamanan tidak dapat dimuat. Muat ulang halaman atau
          nonaktifkan pemblokir konten, lalu coba lagi.
        </Alert>
      )}
      {error && <FieldError id="turnstile-error">{error}</FieldError>}
    </div>
  );
}
