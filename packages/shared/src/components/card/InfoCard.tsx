// Style
import "./InfoCard.css";
// Components
import { Card, CardBody } from "./Card";
import { Kicker } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

export type InfoRow = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

type InfoCardProps = {
  kicker?: string;
  title: string;
  rows: ReadonlyArray<InfoRow>;
  className?: string;
};

export function InfoCard({ kicker, title, rows, className }: InfoCardProps) {
  return (
    <Card className={cx("info-card", className)}>
      <CardBody>
        {kicker && <Kicker>{kicker}</Kicker>}
        <h3 className="info-card__title">{title}</h3>
        <dl className="info-card__list">
          {rows.map((row) => (
            <div key={row.label} className="info-card__row">
              <dt className="info-card__label">{row.label}</dt>
              <dd className="info-card__value">
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CardBody>
    </Card>
  );
}
