import type { FormEvent } from "react";
// Style
import "./NotesPanel.css";
// Components
import { Button, Panel, TextAreaField } from "@/components";
// Utils
import { NOTE_MAX } from "@/data/aspiration";
import { formatDateTime, type AspirationNoteEntry } from "@/lib";

type NotesPanelProps = {
  notes: ReadonlyArray<AspirationNoteEntry>;
  draft: string;
  error?: string;
  saving: boolean;
  onDraftChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function NotesPanel({
  notes,
  draft,
  error,
  saving,
  onDraftChange,
  onSubmit,
}: NotesPanelProps) {
  return (
    <Panel
      title="Catatan internal"
      description="Hanya terlihat oleh staf yang berwenang."
    >
      {notes.length === 0 ? (
        <p className="muted">Belum ada catatan.</p>
      ) : (
        <ul className="notes-panel__list">
          {notes.map((note) => (
            <li key={note.id} className="notes-panel__item">
              <p className="notes-panel__meta">
                {note.by || "Staf"} · {formatDateTime(note.at)}
              </p>
              <p className="notes-panel__text">{note.note}</p>
            </li>
          ))}
        </ul>
      )}
      <form className="notes-panel__form" onSubmit={onSubmit} noValidate>
        <TextAreaField
          label="Tambah catatan"
          rows={3}
          maxLength={NOTE_MAX}
          value={draft}
          error={error}
          onChange={(event) => onDraftChange(event.target.value)}
        />
        <div>
          <Button type="submit" variant="secondary" loading={saving}>
            Simpan catatan
          </Button>
        </div>
      </form>
    </Panel>
  );
}
