/* oxlint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */
import { useEffect, useRef, useState } from "react";
// Style
import "./Gallery.css";
// Components
import { Button } from "@/components";
// Utils
import type { GalleryImage } from "@/types";

type GalleryProps = {
  images: ReadonlyArray<GalleryImage>;
};

export function Gallery({ images }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  const current = active !== null ? images[active] : undefined;
  const step = (delta: number) =>
    setActive((value) =>
      value === null ? value : (value + delta + images.length) % images.length,
    );

  return (
    <>
      <ul className="gallery">
        {images.map((image, index) => (
          <li key={image.id}>
            <button
              type="button"
              className="gallery__thumb"
              onClick={() => setActive(index)}
              aria-label={
                image.caption
                  ? `Perbesar foto: ${image.caption}`
                  : `Perbesar foto ${index + 1}`
              }
            >
              <img
                src={image.url}
                alt={image.caption ?? ""}
                loading="lazy"
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="gallery__dialog on-dark"
        aria-label="Pratinjau foto"
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}
      >
        {current && (
          <figure className="gallery__figure">
            <img src={current.url} alt={current.caption ?? ""} />
            {current.caption && (
              <figcaption className="gallery__caption">
                {current.caption}
              </figcaption>
            )}
            <div className="gallery__controls">
              {images.length > 1 && (
                <Button variant="inverse" size="sm" onClick={() => step(-1)}>
                  Sebelumnya
                </Button>
              )}
              <Button
                variant="inverse"
                size="sm"
                onClick={() => setActive(null)}
              >
                Tutup
              </Button>
              {images.length > 1 && (
                <Button variant="inverse" size="sm" onClick={() => step(1)}>
                  Berikutnya
                </Button>
              )}
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
