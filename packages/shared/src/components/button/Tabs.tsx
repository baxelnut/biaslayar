import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
// Style
import "./Tabs.css";
// Utils
import { cx } from "@biaslayar/lib";

export type TabItem = {
  value: string;
  label: string;
};

type TabsProps = {
  label: string;
  items: ReadonlyArray<TabItem>;
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

type Indicator = { left: number; width: number };

export function Tabs({ label, items, value, onChange, className }: TabsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<Indicator | null>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;

    const measure = () => {
      const active = list.querySelector<HTMLElement>('[aria-pressed="true"]');
      const next = active
        ? { left: active.offsetLeft, width: active.offsetWidth }
        : null;
      setIndicator((current) =>
        current?.left === next?.left && current?.width === next?.width
          ? current
          : next,
      );
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list
      .querySelectorAll("button")
      .forEach((button) => observer.observe(button));
    return () => observer.disconnect();
  }, [value, items]);

  const style = indicator
    ? ({
        "--tab-left": `${indicator.left}px`,
        "--tab-width": `${indicator.width}px`,
      } as CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      className={cx("tabs", className)}
      role="group"
      aria-label={label}
      style={style}
    >
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className="tabs__tab"
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
      {indicator && <span className="tabs__indicator" aria-hidden="true" />}
    </div>
  );
}
