// Style
import "./Portrait.css";
// Utils
import { cx } from "@biaslayar/lib";

type PortraitProps = {
  src: string;
  alt: string;
  caption?: string;
  eager?: boolean;
  className?: string;
};

export function Portrait({
  src,
  alt,
  caption,
  eager,
  className,
}: PortraitProps) {
  return (
    <figure className={cx("portrait", className)}>
      <div className="portrait__frame">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      {caption && (
        <figcaption className="portrait__caption">{caption}</figcaption>
      )}
    </figure>
  );
}
