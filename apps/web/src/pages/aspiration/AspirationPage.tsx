import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
// Style
import "./AspirationPage.css";
// Hooks
import { useFormDraft, useAspirationCategories } from "@/hooks";
import { useRegencies, useSubmitAspiration, useTurnstile } from "@/hooks";
// Components
import { Alert, InfoCard, PageHeader, Section, Seo } from "@/components";
import { AspirationForm, AspirationSuccess, buttonClass } from "@/components";
// Utils
import { toast } from "@/lib";
import { ASPIRATION_STATUSES, ASPIRATION_STATUS_LABEL } from "@/types";
import { ASPIRATION_ERRORS, ASPIRATION_STATUS_HINT } from "@/data/aspiration";
import { AspirationSubmitError, EMPTY_ASPIRATION_FORM } from "@/lib/aspiration";
import { toSubmitPayload, validateAspirationForm } from "@/lib/aspiration";

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

type AspirationFormBodyProps = {
  onSubmitted: (code: string) => void;
};

function AspirationFormBody({ onSubmitted }: AspirationFormBodyProps) {
  const draft = useFormDraft(EMPTY_ASPIRATION_FORM, validateAspirationForm);
  const turnstile = useTurnstile(SITE_KEY);
  const submit = useSubmitAspiration();
  const regencies = useRegencies();
  const categories = useAspirationCategories();

  const listsFailed = regencies.isError || categories.isError;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const valid = draft.validate();
    if (!turnstile.token)
      draft.setError(
        "turnstile",
        "Selesaikan verifikasi keamanan terlebih dahulu.",
      );
    if (!valid || !turnstile.token) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }

    try {
      const code = await submit.mutateAsync(
        toSubmitPayload(draft.values, turnstile.token),
      );
      onSubmitted(code);
    } catch (error) {
      const key =
        error instanceof AspirationSubmitError ? error.key : "server_error";
      toast.error(ASPIRATION_ERRORS[key] ?? ASPIRATION_ERRORS.server_error);
      turnstile.reset();
    }
  }

  return (
    <div className="aspiration__form">
      {listsFailed && (
        <Alert tone="danger" title="Formulir belum dapat dimuat sepenuhnya">
          Daftar kabupaten atau kategori gagal dimuat. Muat ulang halaman
          beberapa saat lagi.
        </Alert>
      )}
      <AspirationForm
        values={draft.values}
        errors={draft.errors}
        regencies={regencies.data ?? []}
        categories={categories.data ?? []}
        turnstile={{
          containerRef: turnstile.containerRef,
          status: turnstile.status,
        }}
        submitting={submit.isPending}
        submitDisabled={listsFailed}
        onChange={draft.setField}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default function AspirationPage() {
  const [code, setCode] = useState<string | null>(null);

  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Kode disalin.");
    } catch {
      toast.error("Kode tidak dapat disalin. Salin secara manual.");
    }
  }

  return (
    <>
      <Seo
        title="Sampaikan Aspirasi"
        description="Sampaikan aspirasi Anda melalui kanal resmi. Setiap aspirasi dicatat dan ditinjau oleh staf."
      />
      <PageHeader
        eyebrow="Aspirasi"
        title="Sampaikan aspirasi"
        description="Sampaikan masukan Anda melalui kanal resmi. Setiap aspirasi dicatat dan ditinjau oleh staf."
      />

      <Section>
        <div className="aspiration__layout">
          <div className="aspiration__main">
            {code ? (
              <AspirationSuccess
                code={code}
                trackHref={`/aspirasi/lacak?kode=${code}`}
                onCopy={copyCode}
                onReset={() => setCode(null)}
              />
            ) : SITE_KEY ? (
              <AspirationFormBody onSubmitted={setCode} />
            ) : (
              <Alert tone="warning" title="Formulir belum dapat digunakan">
                Konfigurasi keamanan formulir belum lengkap. Silakan coba lagi
                nanti.
              </Alert>
            )}
          </div>

          <aside className="aspiration__side">
            <InfoCard
              kicker="Alur"
              title="Tahapan penanganan"
              rows={ASPIRATION_STATUSES.map((status) => ({
                label: ASPIRATION_STATUS_LABEL[status],
                value: ASPIRATION_STATUS_HINT[status],
              }))}
            />
            <div className="aspiration__track">
              <p>Sudah mengirim aspirasi?</p>
              <Link
                to="/aspirasi/lacak"
                className={buttonClass({ variant: "secondary" })}
              >
                Lacak aspirasi
              </Link>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
