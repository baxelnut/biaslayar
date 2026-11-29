// Style
import "./RowsEditor.css";
// Components
import { Alert, Button, Panel, TextField } from "@/components";
// Utils
import type { RowField } from "@/data/settings";

type Row = Record<string, string>;

type RowsEditorProps = {
  title: string;
  description?: string;
  rows: ReadonlyArray<Row>;
  fields: ReadonlyArray<RowField>;
  max: number;
  addLabel: string;
  error?: string;
  onChange: (rows: Row[]) => void;
};

export function RowsEditor({
  title,
  description,
  rows,
  fields,
  max,
  addLabel,
  error,
  onChange,
}: RowsEditorProps) {
  const update = (index: number, key: string, value: string) =>
    onChange(
      rows.map((row, position) =>
        position === index ? { ...row, [key]: value } : row,
      ),
    );
  const remove = (index: number) =>
    onChange(rows.filter((_, position) => position !== index));
  const add = () =>
    onChange([
      ...rows,
      Object.fromEntries(fields.map((field) => [field.key, ""])),
    ]);

  return (
    <Panel title={title} description={description}>
      {error && <Alert tone="danger">{error}</Alert>}
      {rows.length === 0 && <p className="muted">Belum ada baris.</p>}
      <ul className="rows-editor__list">
        {rows.map((row, index) => (
          <li key={index} className="rows-editor__row">
            <div className="rows-editor__fields">
              {fields.map((field) => (
                <TextField
                  key={field.key}
                  label={field.label}
                  required={field.required}
                  maxLength={field.maxLength}
                  value={row[field.key] ?? ""}
                  onChange={(event) =>
                    update(index, field.key, event.target.value)
                  }
                />
              ))}
            </div>
            <div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => remove(index)}
              >
                Hapus baris
              </Button>
            </div>
          </li>
        ))}
      </ul>
      <div>
        <Button
          variant="secondary"
          size="sm"
          disabled={rows.length >= max}
          onClick={add}
        >
          {addLabel}
        </Button>
      </div>
    </Panel>
  );
}
