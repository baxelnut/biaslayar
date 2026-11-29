// Style
import "./Timeline.css";
// Utils
import { cx } from "@biaslayar/lib";

export type TimelineItem = {
  id: string;
  period: string;
  title: string;
  subtitle?: string;
};

type TimelineProps = {
  items: ReadonlyArray<TimelineItem>;
  className?: string;
};

export function Timeline({ items, className }: TimelineProps) {
  return (
    <ol className={cx("timeline", className)}>
      {items.map((item) => (
        <li key={item.id} className="timeline__item">
          <p className="timeline__period">{item.period}</p>
          <h3 className="timeline__title">{item.title}</h3>
          {item.subtitle && (
            <p className="timeline__subtitle">{item.subtitle}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
