import { useCallback, useEffect, useState } from "react";

export function useMobileMenu(routeKey: string) {
  const [state, setState] = useState({ open: false, key: routeKey });
  const open = state.open && state.key === routeKey;

  const close = useCallback(
    () => setState((current) => ({ ...current, open: false })),
    [],
  );
  const toggle = useCallback(
    () =>
      setState((current) => ({
        key: routeKey,
        open: !(current.open && current.key === routeKey),
      })),
    [routeKey],
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const desktop = window.matchMedia("(min-width: 60rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open, close]);

  return { open, toggle, close };
}
