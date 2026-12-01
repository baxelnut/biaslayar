import { useEffect, useRef } from "react";

export function useScrollToTop(key: string) {
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (last.current === key) return;
    const initial = last.current === null;
    last.current = key;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!initial)
      document.getElementById("main")?.focus({ preventScroll: true });
  }, [key]);
}
