import type { FormEvent } from "react";
// Style
import "./FieldsSettingsBody.css";
// Hooks
import { useFormDraft, useSaveSetting } from "@/hooks";
// Components
import { SettingsForm } from "@/components";
// Utils
import { toast, describeError, toFieldPayload, toFieldValues } from "@/lib";
import { validateFields, type FieldValues } from "@/lib";
import type { SettingField } from "@/data/settings";
import type { SiteSettingKey } from "@/types";

type FieldsSettingsBodyProps = {
  settingKey: SiteSettingKey;
  label: string;
  fields: ReadonlyArray<SettingField>;
  existing: Record<string, unknown>;
};

export function FieldsSettingsBody({
  settingKey,
  label,
  fields,
  existing,
}: FieldsSettingsBodyProps) {
  const draft = useFormDraft<FieldValues>(
    toFieldValues(fields, existing),
    (values) => validateFields(fields, values),
  );
  const save = useSaveSetting(settingKey);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.validate()) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }

    const next = toFieldPayload(fields, draft.values);
    try {
      await save.mutateAsync({
        existing,
        managed: fields.map((field) => field.key),
        next,
      });
      draft.patch(toFieldValues(fields, next));
      toast.success(`${label} tersimpan.`);
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  return (
    <SettingsForm
      fields={fields}
      values={draft.values}
      errors={draft.errors}
      saving={save.isPending}
      onChange={draft.setField}
      onSubmit={handleSubmit}
    />
  );
}
