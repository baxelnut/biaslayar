import type { ReactNode } from "react";
// Style
import "./CtaBand.css";
// Components
import { Kicker, Section, Reveal } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

type CtaBandProps = {
  kicker?: string;
  title: string;
  description?: string;
  action: ReactNode;
  className?: string;
};

export function CtaBand({
  kicker,
  title,
  description,
  action,
  className,
}: CtaBandProps) {
  return (
    <Section tone="dark" className={cx("cta-band", className)}>
      <Reveal className="cta-band__inner">
        <div className="cta-band__copy">
          {kicker && <Kicker>{kicker}</Kicker>}
          <h2>{title}</h2>
          {description && <p className="lede">{description}</p>}
        </div>
        <div className="cta-band__action">{action}</div>
      </Reveal>
    </Section>
  );
}
