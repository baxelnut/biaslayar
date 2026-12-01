import { useCallback, useEffect, useRef, useState } from "react";

type InViewOptions = {
  threshold?: number;
  rootMargin?: string;
};

export function useInView<T extends Element>({
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px",
}: InViewOptions = {}) {
  const [inView, setInView] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const ref = useCallback(
    (node: T | null) => {
      observer.current?.disconnect();
      observer.current = null;
      if (!node) return;

      if (typeof IntersectionObserver === "undefined") {
        setInView(true);
        return;
      }

      const next = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            setInView(true);
            next.disconnect();
          }
        },
        { threshold, rootMargin },
      );
      next.observe(node);
      observer.current = next;
    },
    [threshold, rootMargin],
  );

  useEffect(() => () => observer.current?.disconnect(), []);

  return { ref, inView };
}
