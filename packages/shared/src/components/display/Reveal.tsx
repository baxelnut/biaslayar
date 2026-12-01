import type { CSSProperties, ElementType, ReactNode } from "react";
// Style
import "./Reveal.css";
// Hooks
import { useInView } from "@biaslayar/hooks";
// Utils
import { cx } from "@biaslayar/lib";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode | ((inView: boolean) => ReactNode);
};

export function Reveal({
  as: Tag = "div",
  delay,
  className,
  children,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const style = delay
    ? ({ "--delay": `${delay}ms` } as CSSProperties)
    : undefined;

  return (
    <Tag
      ref={ref}
      className={cx("reveal", inView && "in", className)}
      style={style}
    >
      {typeof children === "function" ? children(inView) : children}
    </Tag>
  );
}
