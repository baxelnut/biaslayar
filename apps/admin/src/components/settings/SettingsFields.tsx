// Style
import "./SettingsFields.css";
// Components
import { Panel, TextAreaField, TextField } from "@/components";
// Utils
import type { SettingField } from "@/data/settings";

type SettingsFieldsProps = {
  fields: ReadonlyArray<SettingField>;
  values: Record<string, string>;
  errors: Record<string, string>;
  onChange: (key: string, value: string) => void;
};

const INPUT_TYPE = {
  text: "text",
  email: "email",
  phone: "tel",
  url: "url",
  mapEmbed: "text",
} as const;

export function SettingsFields({
  fields,
  values,
  errors,
  onChange,
}: SettingsFieldsProps) {
  const groups = fields.reduce<string[]>(
    (found, field) =>
      found.includes(field.group) ? found : [...found, field.group],
    [],
  );

  return (
    <>
      {groups.map((group) => (
        <Panel key={group} title={group}>
          {fields
            .filter((field) => field.group === group)
            .map((field) =>
              field.kind === "textarea" ? (
                <TextAreaField
                  key={field.key}
                  label={field.label}
                  rows={field.rows ?? 3}
                  value={values[field.key] ?? ""}
                  error={errors[field.key]}
                  hint={field.hint}
                  onChange={(event) => onChange(field.key, event.target.value)}
                />
              ) : (
                <TextField
                  key={field.key}
                  label={field.label}
                  type={INPUT_TYPE[field.kind]}
                  placeholder={field.placeholder}
                  value={values[field.key] ?? ""}
                  error={errors[field.key]}
                  hint={field.hint}
                  onChange={(event) => onChange(field.key, event.target.value)}
                />
              ),
            )}
        </Panel>
      ))}
    </>
  );
}
