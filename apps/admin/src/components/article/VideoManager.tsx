import { useState, type FormEvent } from "react";
// Style
import "./VideoManager.css";
// Components
import { Button, TextField } from "@/components";
// Utils
import type { MediaItem } from "@/lib/news";

type VideoManagerProps = {
  items: ReadonlyArray<MediaItem>;
  adding: boolean;
  onAdd: (url: string, caption: string) => Promise<string | undefined>;
  onDelete: (item: MediaItem) => void;
};

export function VideoManager({
  items,
  adding,
  onAdd,
  onDelete,
}: VideoManagerProps) {
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [error, setError] = useState<string>();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = await onAdd(url, caption);
    if (problem) {
      setError(problem);
      return;
    }
    setUrl("");
    setCaption("");
    setError(undefined);
  }

  return (
    <div className="video-manager">
      <form className="video-manager__form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Tautan video"
          type="url"
          placeholder="https://www.youtube.com/watch?v=..."
          value={url}
          error={error}
          hint="Tautan https. Tautan YouTube tampil sebagai pemutar, tautan lain tampil sebagai tombol."
          onChange={(event) => {
            setUrl(event.target.value);
            setError(undefined);
          }}
        />
        <TextField
          label="Keterangan"
          maxLength={200}
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
        />
        <div>
          <Button type="submit" variant="secondary" loading={adding}>
            Tambah video
          </Button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="muted">Belum ada video.</p>
      ) : (
        <ul className="video-manager__list">
          {items.map((item) => (
            <li key={item.id} className="video-manager__item">
              <div className="video-manager__info">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-manager__url"
                >
                  {item.url}
                </a>
                {item.caption && <span className="muted">{item.caption}</span>}
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onDelete(item)}
              >
                Hapus
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
