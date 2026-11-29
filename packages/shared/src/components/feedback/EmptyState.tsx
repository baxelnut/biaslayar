import type { ReactNode } from "react";
// Style
import "./EmptyState.css";
// Utils
import { cx } from "@biaslayar/lib";

type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cx("empty-state", className)}>
      <h3 className="empty-state__title">{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
