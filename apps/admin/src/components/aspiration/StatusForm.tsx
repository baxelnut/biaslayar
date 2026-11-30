import type { FormEvent } from "react";
// Style
import "./StatusForm.css";
// Components
import { Badge, Button, Panel } from "@/components";
import { SelectField, TextAreaField } from "@/components";
// Utils
import { NOTE_MAX, STATUS_CHANGE_OPTIONS } from "@/data/aspiration";
import { ASPIRATION_STATUS_LABEL, ASPIRATION_STATUS_TONE } from "@/types";
import type { AspirationStatus } from "@/types";

type StatusFormProps = {
  current: AspirationStatus;
  status: AspirationStatus;
  note: string;
  saving: boolean;
  onStatusChange: (value: AspirationStatus) => void;
  onNoteChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function StatusForm({
  current,
  status,
  note,
  saving,
  onStatusChange,
  onNoteChange,
  onSubmit,
}: StatusFormProps) {
  return (
    <Panel title="Status penanganan">
      <div className="status-form__current">
        <span className="muted">Saat ini</span>
        <Badge tone={ASPIRATION_STATUS_TONE[current]}>
          {ASPIRATION_STATUS_LABEL[current]}
        </Badge>
      </div>
      <form className="status-form" onSubmit={onSubmit} noValidate>
        <SelectField
          label="Ubah status menjadi"
          value={status}
          options={STATUS_CHANGE_OPTIONS}
          onChange={(event) =>
            onStatusChange(event.target.value as AspirationStatus)
          }
        />
        <TextAreaField
          label="Catatan perubahan (opsional)"
          rows={3}
          maxLength={NOTE_MAX}
          value={note}
          hint="Tercatat pada riwayat status. Tidak tampil kepada pengirim."
          onChange={(event) => onNoteChange(event.target.value)}
        />
        <Button type="submit" loading={saving} disabled={status === current}>
          Simpan status
        </Button>
      </form>
    </Panel>
  );
}
