import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// Utils
import { supabase } from "@/lib";
import type { StaffRole } from "@/types";

export type StaffProfile = {
  id: string;
  email: string;
  fullName: string;
  role: StaffRole;
};

export type AuthState =
  | { status: "anonymous" }
  | { status: "forbidden"; email: string }
  | { status: "staff"; staff: StaffProfile };

const AUTH_KEY = ["auth", "state"] as const;
const ANONYMOUS: AuthState = { status: "anonymous" };

async function fetchAuthState(): Promise<AuthState> {
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();
  if (sessionError) throw sessionError;

  const user = sessionData.session?.user;
  if (!user) return ANONYMOUS;

  const email = user.email ?? "";
  const { data, error } = await supabase
    .from("staff_members")
    .select("full_name, role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (error) throw error;
  if (!data || !data.is_active) return { status: "forbidden", email };

  return {
    status: "staff",
    staff: { id: user.id, email, fullName: data.full_name, role: data.role },
  };
}

export function useAuthSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") return;
      window.setTimeout(
        () => void queryClient.invalidateQueries({ queryKey: AUTH_KEY }),
        0,
      );
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);
}

export function useAuth() {
  return useQuery({
    queryKey: AUTH_KEY,
    queryFn: fetchAuthState,
    staleTime: Infinity,
    retry: false,
  });
}

export function useSignIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { email: string; password: string }) => {
      const { error } = await supabase.auth.signInWithPassword(input);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: AUTH_KEY }),
  });
}

export function useSignOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== "auth",
      });
      queryClient.setQueryData(AUTH_KEY, ANONYMOUS);
    },
  });
}
