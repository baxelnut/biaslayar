// Style
import "./Spinner.css";
// Utils
import { cx } from "@biaslayar/lib";

type SpinnerProps = {
  size?: "sm" | "md";
  label?: string;
  className?: string;
};

export function Spinner({
  size = "md",
  label = "Memuat",
  className,
}: SpinnerProps) {
  return (
    <output
      className={cx("spinner", size === "sm" && "sm", className)}
      aria-label={label}
    />
  );
}
