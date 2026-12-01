import { useEffect, useState } from "react";
// Utils
import { prefersReducedMotion } from "@biaslayar/lib";

export function useCountUp(target: number, active: boolean, duration = 900) {
  const [value, setValue] = useState(0);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!active || reduced) return;

    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active, reduced, target, duration]);

  if (reduced) return target;
  return active ? value : 0;
}
