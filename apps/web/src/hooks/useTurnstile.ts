import { useCallback, useEffect, useRef, useState } from "react";
// Utils
import { loadTurnstile, type TurnstileStatus } from "@/lib/turnstile";

export function useTurnstile(siteKey?: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<TurnstileStatus>("loading");

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;

    loadTurnstile()
      .then((api) => {
        if (cancelled || !containerRef.current) return;
        widgetId.current = api.render(containerRef.current, {
          sitekey: siteKey,
          language: "id",
          callback: (value) => setToken(value),
          "expired-callback": () => setToken(null),
          "error-callback": () => {
            setToken(null);
            setStatus("error");
          },
        });
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [siteKey]);

  const reset = useCallback(() => {
    setToken(null);
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, []);

  return { containerRef, token, status, reset };
}
