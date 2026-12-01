// Style
import "./Stat.css";
// Hooks
import { useCountUp } from "@biaslayar/hooks";
// Components
import { Reveal } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

type StatProps = {
  value: number | string;
  label: string;
  className?: string;
};

const numberFormat = new Intl.NumberFormat("id-ID");

function StatValue({
  value,
  active,
}: {
  value: number | string;
  active: boolean;
}) {
  const counted = useCountUp(typeof value === "number" ? value : 0, active);
  return (
    <p className="stat__value">
      {typeof value === "number" ? numberFormat.format(counted) : value}
    </p>
  );
}

export function Stat({ value, label, className }: StatProps) {
  return (
    <Reveal className={cx("stat", className)}>
      {(inView) => (
        <>
          <StatValue value={value} active={inView} />
          <p className="stat__label">{label}</p>
        </>
      )}
    </Reveal>
  );
}
