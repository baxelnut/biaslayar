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

export function Tabs({ label, items, value, onChange, className }: TabsProps) {
  return (
    <div className={cx("tabs", className)} role="group" aria-label={label}>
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
    </div>
  );
}
