import type { ReactNode } from "react";
// Style
import "./Hero.css";
// Components
import { Badge, Container, Kicker, Portrait } from "@/components";
// Utils
import { cx } from "@/lib";

type HeroProps = {
  kicker: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  tags: ReadonlyArray<string>;
  portrait?: { src: string; alt: string; caption?: string };
  actions: ReactNode;
};

export function Hero({
  kicker,
  titleLead,
  titleAccent,
  description,
  tags,
  portrait,
  actions,
}: HeroProps) {
  return (
    <section className="hero on-dark">
      <Container className={cx("hero__inner", portrait && "with-portrait")}>
        <div className="hero__copy">
          <Kicker>{kicker}</Kicker>
          <h1 className="hero__title">
            {titleLead} <span className="hero__accent">{titleAccent}</span>
          </h1>
          <p className="lede">{description}</p>
          {tags.length > 0 && (
            <ul className="hero__tags">
              {tags.map((tag) => (
                <li key={tag}>
                  <Badge tone="gold" outline>
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
          <div className="hero__actions">{actions}</div>
        </div>
        {portrait && (
          <Portrait
            src={portrait.src}
            alt={portrait.alt}
            caption={portrait.caption}
            eager
          />
        )}
      </Container>
    </section>
  );
}
