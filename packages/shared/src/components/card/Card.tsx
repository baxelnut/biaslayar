import type { CSSProperties, ReactNode } from "react";
// Style
import "./Card.css";
// Components
import { Reveal } from "@biaslayar/components";
// Utils
import { cx } from "@biaslayar/lib";

type CardProps = {
  as?: "div" | "article" | "li";
  interactive?: boolean;
  reveal?: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
};

export function Card({
  as: Tag = "div",
  interactive,
  reveal,
  delay,
  className,
  children,
}: CardProps) {
  const classes = cx("card", interactive && "interactive", className);

  if (reveal) {
    return (
      <Reveal as={Tag} delay={delay} className={classes}>
        {children}
      </Reveal>
    );
  }

  return <Tag className={classes}>{children}</Tag>;
}

type CardMediaProps = {
  src: string;
  alt: string;
  ratio?: string;
};

export function CardMedia({ src, alt, ratio }: CardMediaProps) {
  const style = ratio ? ({ "--ratio": ratio } as CSSProperties) : undefined;
  return (
    <div className="card__media" style={style}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

export function CardBody({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cx("card__body", className)}>{children}</div>;
}
