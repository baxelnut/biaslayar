import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { toPressPayload, type PressFormValues } from "@/lib/press";
import { removeFiles, uploadPdf } from "@/lib/storage";
import { supabase } from "@/lib/supabase";

type SaveInput = {
  id?: string;
  values: PressFormValues;
  previousFilePath: string | null;
};

export function useSavePress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, values, previousFilePath }: SaveInput) => {
      let filePath = values.filePath;
      let uploaded: string | null = null;

      if (values.file) {
        uploaded = await uploadPdf(values.file, "siaran-pers");
        filePath = uploaded;
      }
      if (!filePath) throw new Error("Berkas PDF belum dipilih.");

      const payload = toPressPayload(values, filePath);
      const result = id
        ? await supabase
            .from("press_releases")
            .update(payload)
            .eq("id", id)
            .select("id")
            .single()
        : await supabase
            .from("press_releases")
            .insert(payload)
            .select("id")
            .single();

      if (result.error) {
        if (uploaded) await removeFiles([uploaded], "press");
        throw result.error;
      }

      if (previousFilePath && previousFilePath !== filePath)
        await removeFiles([previousFilePath], "press");

      return { id: result.data.id, filePath };
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["admin", "press"] }),
  });
}
