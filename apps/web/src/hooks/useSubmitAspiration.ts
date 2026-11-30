import { FunctionsFetchError, FunctionsHttpError } from "@supabase/supabase-js";
import { useMutation } from "@tanstack/react-query";
// Utils
import { supabase, AspirationSubmitError, type AspirationPayload } from "@/lib";

async function submitAspiration(payload: AspirationPayload) {
  const { data, error } = await supabase.functions.invoke<{ code?: string }>(
    "submit-aspiration",
    {
      body: payload,
    },
  );

  if (error) {
    let key = "server_error";
    if (error instanceof FunctionsFetchError) {
      key = "network";
    } else if (error instanceof FunctionsHttpError) {
      const body = (await error.context.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (body?.error) key = body.error;
    }
    throw new AspirationSubmitError(key);
  }

  if (!data?.code) throw new AspirationSubmitError("server_error");
  return data.code;
}

export function useSubmitAspiration() {
  return useMutation({ mutationFn: submitAspiration });
}
