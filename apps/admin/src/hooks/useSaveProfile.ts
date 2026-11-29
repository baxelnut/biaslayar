import { useMutation, useQueryClient } from "@tanstack/react-query";
// Hooks
import { saveSetting } from "./useSaveSetting";
// Utils
import { PROFILE_KEYS, toProfilePayload, type ProfileFormValues } from "@/lib";
import { removeFiles, uploadImage } from "@/lib";

type SaveProfileInput = {
  existing: Record<string, unknown>;
  values: ProfileFormValues;
  previousPhotoPath: string | null;
};

export function useSaveProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      existing,
      values,
      previousPhotoPath,
    }: SaveProfileInput) => {
      let photoPath = values.photoPath;
      let uploaded: string | null = null;

      if (values.photoFile) {
        uploaded = await uploadImage(values.photoFile, "profile");
        photoPath = uploaded;
      }

      try {
        await saveSetting("profile", {
          existing,
          managed: PROFILE_KEYS,
          next: toProfilePayload(values, photoPath),
        });
      } catch (error) {
        if (uploaded) await removeFiles([uploaded]);
        throw error;
      }

      if (previousPhotoPath && previousPhotoPath !== photoPath)
        await removeFiles([previousPhotoPath]);
      return photoPath;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["admin", "settings", "profile"],
      }),
  });
}
