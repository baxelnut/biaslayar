import type { FormEvent } from "react";
// Style
import "./SettingsForm.css";
// Components
import { Button } from "@/components";
import { SettingsFields } from "./SettingsFields";
// Utils
import type { SettingField } from "@/data/settings";

type SettingsFormProps = {
  fields: ReadonlyArray<SettingField>;
  values: Record<string, string>;
  errors: Record<string, string>;
  saving: boolean;
  onChange: (key: string, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function SettingsForm({
  fields,
  values,
  errors,
  saving,
  onChange,
  onSubmit,
}: SettingsFormProps) {
  return (
    <form className="settings-form" onSubmit={onSubmit} noValidate>
      <SettingsFields
        fields={fields}
        values={values}
        errors={errors}
        onChange={onChange}
      />
      <div>
        <Button type="submit" size="lg" loading={saving}>
          Simpan perubahan
        </Button>
      </div>
    </form>
  );
}
