import type { ReactNode } from "react";
// Style
import "./Panel.css";
// Utils
import { cx } from "@biaslayar/lib";

type PanelProps = {
  title?: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, description, className, children }: PanelProps) {
  return (
    <section className={cx("panel", className)}>
      {(title || description) && (
        <header className="panel__head">
          {title && <h2 className="panel__title">{title}</h2>}
          {description && <p>{description}</p>}
        </header>
      )}
      <div className="panel__body">{children}</div>
    </section>
  );
}
