import { useMutation, useQueryClient } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib/supabase";
import type { AspirationStatus } from "@/types";

const ROOT_KEY = ["admin", "aspirations"] as const;

export function useSetAspirationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: {
      id: string;
      status: AspirationStatus;
      note: string;
    }) => {
      const { error } = await supabase.rpc("set_aspiration_status", {
        p_id: input.id,
        p_status: input.status,
        p_note: input.note.trim() || undefined,
      });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ROOT_KEY }),
  });
}

export function useAddAspirationNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { id: string; note: string }) => {
      const { error } = await supabase
        .from("aspiration_notes")
        .insert({ aspiration_id: input.id, note: input.note.trim() });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ROOT_KEY }),
  });
}

export function useDeleteAspiration() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("aspirations")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ROOT_KEY }),
  });
}
