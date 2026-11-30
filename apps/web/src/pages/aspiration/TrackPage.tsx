import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
// Style
import "./TrackPage.css";
// Hooks
import { useTrackAspiration } from "@/hooks";
// Components
import { Alert, PageHeader, Section, Skeleton } from "@/components";
import { Seo, TrackForm, TrackResult } from "@/components";
// Utils
import { TRACKING_CODE_PATTERN } from "@/data/aspiration";

const FORMAT_ERROR = "Format kode tidak valid. Contoh: ASP-1A2B3C4D5E.";

export default function TrackPage() {
  const [params, setParams] = useSearchParams();
  const code = (params.get("kode") ?? "").trim().toUpperCase();
  const validCode = TRACKING_CODE_PATTERN.test(code);
  const [input, setInput] = useState(code);
  const [error, setError] = useState<string>();

  const query = useTrackAspiration(validCode ? code : undefined);
  const formatError = error ?? (code && !validCode ? FORMAT_ERROR : undefined);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = input.trim().toUpperCase();

    if (!TRACKING_CODE_PATTERN.test(next)) {
      setError(FORMAT_ERROR);
      return;
    }
    setError(undefined);
    setInput(next);
    setParams({ kode: next }, { replace: true });
  }

  return (
    <>
      <Seo title="Lacak Aspirasi" noindex />
      <PageHeader
        eyebrow="Aspirasi"
        title="Lacak aspirasi"
        description="Masukkan kode pelacakan untuk melihat status penanganan aspirasi Anda."
      />

      <Section>
        <div className="track">
          <TrackForm
            value={input}
            error={formatError}
            loading={validCode && query.isFetching}
            onChange={(value) => {
              setInput(value);
              setError(undefined);
            }}
            onSubmit={handleSubmit}
          />

          {validCode && query.isPending && <Skeleton height="14rem" />}
          {validCode && query.isError && (
            <Alert tone="danger" title="Status belum dapat dimuat">
              Coba lagi beberapa saat lagi.
            </Alert>
          )}
          {validCode && query.isSuccess && !query.data && (
            <Alert tone="warning" title="Kode tidak ditemukan">
              Periksa kembali kode pelacakan Anda.
            </Alert>
          )}
          {query.data && <TrackResult item={query.data} />}
        </div>
      </Section>
    </>
  );
}
