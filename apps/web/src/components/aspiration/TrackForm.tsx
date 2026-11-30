import type { FormEvent } from "react";
// Style
import "./TrackForm.css";
// Components
import { Button, TextField } from "@/components";

type TrackFormProps = {
  value: string;
  error?: string;
  loading: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function TrackForm({
  value,
  error,
  loading,
  onChange,
  onSubmit,
}: TrackFormProps) {
  return (
    <form className="track-form" onSubmit={onSubmit} noValidate>
      <TextField
        label="Kode pelacakan"
        required
        placeholder="ASP-XXXXXXXXXX"
        autoCapitalize="characters"
        autoComplete="off"
        spellCheck={false}
        maxLength={14}
        value={value}
        error={error}
        hint="Kode diberikan setelah aspirasi berhasil dikirim."
        onChange={(event) => onChange(event.target.value)}
      />
      <div>
        <Button type="submit" size="lg" loading={loading}>
          Lacak aspirasi
        </Button>
      </div>
    </form>
  );
}
