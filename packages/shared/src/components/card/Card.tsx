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
  src?: string | null;
  alt?: string;
  ratio?: string;
  fallback?: ReactNode;
  children?: ReactNode;
};

export function CardMedia({
  src,
  alt = "",
  ratio,
  fallback,
  children,
}: CardMediaProps) {
  const style = ratio ? ({ "--ratio": ratio } as CSSProperties) : undefined;

  return (
    <div
      className={cx("card__media", children ? "with-overlay" : "")}
      style={style}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        fallback
      )}
      {children}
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
