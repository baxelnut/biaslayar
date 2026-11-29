import { useState, type FormEvent } from "react";
// Style
import "./ProfileSettingsBody.css";
// Hooks
import { useFormDraft, useObjectUrl, useSaveProfile } from "@/hooks";
// Components
import { ProfileForm } from "@/components";
// Utils
import { toast, toProfileForm, validateProfileForm } from "@/lib";
import { describeError, publicUrl, validateImageFile } from "@/lib";
import type { ProfileSettings } from "@/types";

type ProfileSettingsBodyProps = {
  existing: Record<string, unknown>;
};

export function ProfileSettingsBody({ existing }: ProfileSettingsBodyProps) {
  const draft = useFormDraft(
    toProfileForm(existing as ProfileSettings),
    validateProfileForm,
  );
  const save = useSaveProfile();
  const [savedPhotoPath, setSavedPhotoPath] = useState(draft.values.photoPath);

  const filePreview = useObjectUrl(draft.values.photoFile);
  const photoPreviewUrl =
    filePreview ??
    (draft.values.photoPath
      ? publicUrl("media", draft.values.photoPath)
      : null);

  function handleTextChange(key: string, value: string) {
    draft.patch({ texts: { ...draft.values.texts, [key]: value } });
    draft.clearError(key);
  }

  function handlePhotoFile(file: File | null) {
    if (!file) {
      draft.setField("photoFile", null);
      return;
    }
    const problem = validateImageFile(file);
    if (problem) {
      draft.setError("photoFile", problem);
      return;
    }
    draft.setField("photoFile", file);
  }

  function handlePhotoRemove() {
    draft.patch({ photoFile: null, photoPath: null });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.validate()) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }

    try {
      const photoPath = await save.mutateAsync({
        existing,
        values: draft.values,
        previousPhotoPath: savedPhotoPath,
      });
      setSavedPhotoPath(photoPath);
      draft.patch({ photoPath, photoFile: null });
      toast.success("Profil tersimpan.");
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  return (
    <ProfileForm
      values={draft.values}
      errors={draft.errors}
      photoPreviewUrl={photoPreviewUrl}
      saving={save.isPending}
      onTextChange={handleTextChange}
      onPhotoFile={handlePhotoFile}
      onPhotoRemove={handlePhotoRemove}
      onFactsChange={(rows) => draft.setField("facts", rows)}
      onCareerChange={(rows) => draft.setField("career", rows)}
      onSubmit={handleSubmit}
    />
  );
}
