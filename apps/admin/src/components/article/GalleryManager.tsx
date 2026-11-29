// Style
import "./GalleryManager.css";
// Components
import { Button, FileField, TextField } from "@/components";
// Utils
import { IMAGE_ACCEPT, type MediaItem } from "@/lib";

type GalleryManagerProps = {
  items: ReadonlyArray<MediaItem>;
  uploading: boolean;
  onUpload: (files: File[]) => void;
  onCaptionCommit: (id: string, caption: string) => void;
  onDelete: (item: MediaItem) => void;
};

export function GalleryManager({
  items,
  uploading,
  onUpload,
  onCaptionCommit,
  onDelete,
}: GalleryManagerProps) {
  return (
    <div className="gallery-manager">
      <FileField
        label="Tambah foto"
        multiple
        accept={IMAGE_ACCEPT}
        disabled={uploading}
        hint={
          uploading
            ? "Mengunggah foto..."
            : "JPG, PNG, WebP, atau AVIF. Maksimal 10 MB per foto."
        }
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length > 0) onUpload(files);
        }}
      />

      {items.length === 0 ? (
        <p className="muted">Belum ada foto di galeri.</p>
      ) : (
        <ul className="gallery-manager__list">
          {items.map((item) => (
            <li key={item.id} className="gallery-manager__item">
              <img
                className="gallery-manager__thumb"
                src={item.url}
                alt={item.caption ?? ""}
                loading="lazy"
                decoding="async"
              />
              <div className="gallery-manager__meta">
                <TextField
                  key={`${item.id}:${item.caption ?? ""}`}
                  label="Keterangan"
                  maxLength={200}
                  defaultValue={item.caption ?? ""}
                  onBlur={(event) => {
                    const next = event.target.value.trim();
                    if (next !== (item.caption ?? ""))
                      onCaptionCommit(item.id, next);
                  }}
                />
                <div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onDelete(item)}
                  >
                    Hapus foto
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
