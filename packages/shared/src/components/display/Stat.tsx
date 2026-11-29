// Style
import "./Stat.css";
// Utils
import { cx } from "@biaslayar/lib";

type StatProps = {
  value: number | string;
  label: string;
  className?: string;
};

const numberFormat = new Intl.NumberFormat("id-ID");

export function Stat({ value, label, className }: StatProps) {
  return (
    <div className={cx("stat", className)}>
      <p className="stat__value">
        {typeof value === "number" ? numberFormat.format(value) : value}
      </p>
      <p className="stat__label">{label}</p>
    </div>
  );
}
