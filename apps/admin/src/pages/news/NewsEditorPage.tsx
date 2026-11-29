import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// Style
import "./NewsEditorPage.css";
// Hooks
import { useNewsDraft, useNewsItem, useDeleteNews, useSaveNews } from "@/hooks";
import { useNewsCategories, useNewsMedia, useNewsMediaActions } from "@/hooks";
import { useObjectUrl } from "@/hooks";
// Components
import { Alert, Button, ConfirmDialog } from "@/components";
import { NewsForm, Panel, Skeleton, buttonClass } from "@/components";
import { AdminPage, GalleryManager, VideoManager } from "@/components";
import NotFoundPage from "@/pages/404/NotFoundPage";
// Utils
import { httpsUrl, toast } from "@/lib";
import { publicUrl, validateImageFile } from "@/lib";
import { EMPTY_NEWS_FORM, describeError, isUniqueViolation } from "@/lib";
import type { MediaItem, NewsFormValues } from "@/lib";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type NewsEditorBodyProps = {
  id?: string;
  initial: NewsFormValues;
};

function NewsEditorBody({ id, initial }: NewsEditorBodyProps) {
  const navigate = useNavigate();
  const categoriesQuery = useNewsCategories();
  const draft = useNewsDraft(initial, id === undefined);
  const saveNews = useSaveNews();
  const deleteNews = useDeleteNews();
  const mediaQuery = useNewsMedia(id);
  const media = useNewsMediaActions(id ?? "");
  const [savedCoverPath, setSavedCoverPath] = useState(initial.coverPath);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [mediaToDelete, setMediaToDelete] = useState<MediaItem | null>(null);

  const filePreview = useObjectUrl(draft.values.coverFile);
  const coverPreviewUrl =
    filePreview ??
    (draft.values.coverPath
      ? publicUrl("media", draft.values.coverPath)
      : null);
  const categoryOptions = [
    { value: "", label: "Tanpa kategori" },
    ...(categoriesQuery.data ?? []).map((item) => ({
      value: String(item.id),
      label: item.name,
    })),
  ];
  const items = mediaQuery.data ?? [];
  const images = items.filter((item) => item.kind === "image");
  const videos = items.filter((item) => item.kind === "video");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.validate()) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }

    try {
      const saved = await saveNews.mutateAsync({
        id,
        values: draft.values,
        previousCoverPath: savedCoverPath,
      });
      toast.success("Konten tersimpan.");

      if (!id) {
        navigate(`/berita/${saved.id}`, { replace: true });
        return;
      }
      setSavedCoverPath(saved.coverPath);
      draft.patch({ coverPath: saved.coverPath, coverFile: null });
    } catch (error) {
      if (isUniqueViolation(error))
        draft.setError("slug", "Slug sudah dipakai konten lain.");
      toast.error(describeError(error));
    }
  }

  function handleCoverFile(file: File | null) {
    if (!file) {
      draft.setField("coverFile", null);
      return;
    }
    const problem = validateImageFile(file);
    if (problem) {
      draft.setError("coverFile", problem);
      return;
    }
    draft.setField("coverFile", file);
  }

  function handleCoverRemove() {
    draft.patch({ coverFile: null, coverPath: null, coverAlt: "" });
  }

  async function handleDeleteNews() {
    if (!id) return;
    try {
      await deleteNews.mutateAsync(id);
      toast.success("Konten dihapus.");
      navigate("/berita", { replace: true });
    } catch (error) {
      toast.error(describeError(error));
      setConfirmDelete(false);
    }
  }

  async function handleUpload(files: File[]) {
    for (const file of files) {
      const problem = validateImageFile(file);
      if (problem) {
        toast.error(`${file.name}: ${problem}`);
        return;
      }
    }
    try {
      const count = await media.addImages.mutateAsync(files);
      toast.success(`${count} foto ditambahkan.`);
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  async function handleAddVideo(url: string, caption: string) {
    const href = httpsUrl(url.trim());
    if (!href) return "Tautan harus valid dan diawali https://.";
    try {
      await media.addVideo.mutateAsync({ url: href, caption });
      toast.success("Video ditambahkan.");
      return undefined;
    } catch (error) {
      return describeError(error);
    }
  }

  async function handleDeleteMedia() {
    if (!mediaToDelete) return;
    try {
      await media.remove.mutateAsync(mediaToDelete);
      toast.success("Media dihapus.");
    } catch (error) {
      toast.error(describeError(error));
    }
    setMediaToDelete(null);
  }

  return (
    <AdminPage
      size="narrow"
      title={id ? "Sunting konten" : "Konten baru"}
      description={
        id
          ? "Perubahan tampil di situs setelah disimpan."
          : "Isi konten, lalu simpan untuk menambah galeri dan video."
      }
      actions={
        <>
          <Link to="/berita" className={buttonClass({ variant: "secondary" })}>
            Kembali
          </Link>
          {id && (
            <Button variant="secondary" onClick={() => setConfirmDelete(true)}>
              Hapus konten
            </Button>
          )}
        </>
      }
    >
      <title>{id ? "Sunting konten" : "Konten baru"} | Admin Bias Layar</title>

      <NewsForm
        values={draft.values}
        errors={draft.errors}
        categories={categoryOptions}
        coverPreviewUrl={coverPreviewUrl}
        saving={saveNews.isPending}
        submitLabel={id ? "Simpan perubahan" : "Simpan konten"}
        onChange={draft.setField}
        onCoverFile={handleCoverFile}
        onCoverRemove={handleCoverRemove}
        onSubmit={handleSubmit}
      />

      {id ? (
        <>
          <Panel
            title="Galeri foto"
            description="Foto tampil di halaman konten sesuai urutan unggahan."
          >
            <GalleryManager
              items={images}
              uploading={media.addImages.isPending}
              onUpload={handleUpload}
              onCaptionCommit={(mediaId, caption) =>
                media.updateCaption.mutate(
                  { id: mediaId, caption },
                  { onError: (error) => toast.error(describeError(error)) },
                )
              }
              onDelete={setMediaToDelete}
            />
          </Panel>
          <Panel
            title="Video"
            description="Tautan video eksternal, misalnya YouTube."
          >
            <VideoManager
              items={videos}
              adding={media.addVideo.isPending}
              onAdd={handleAddVideo}
              onDelete={setMediaToDelete}
            />
          </Panel>
        </>
      ) : (
        <Alert tone="info">
          Galeri foto dan video dapat ditambahkan setelah konten disimpan.
        </Alert>
      )}

      <ConfirmDialog
        open={confirmDelete}
        title="Hapus konten ini?"
        description="Konten beserta foto sampul dan galerinya dihapus permanen dan tidak dapat dikembalikan."
        loading={deleteNews.isPending}
        onConfirm={handleDeleteNews}
        onCancel={() => setConfirmDelete(false)}
      />
      <ConfirmDialog
        open={mediaToDelete !== null}
        title="Hapus media ini?"
        description="Media dihapus permanen dari konten ini."
        loading={media.remove.isPending}
        onConfirm={handleDeleteMedia}
        onCancel={() => setMediaToDelete(null)}
      />
    </AdminPage>
  );
}

export default function NewsEditorPage() {
  const { id } = useParams();
  const isNew = id === undefined;
  const validId = isNew || UUID_PATTERN.test(id);
  const itemQuery = useNewsItem(!isNew && validId ? id : undefined);

  if (!validId) return <NotFoundPage />;

  if (!isNew && itemQuery.isPending) {
    return (
      <AdminPage size="narrow" title="Memuat konten">
        <Skeleton height="20rem" />
      </AdminPage>
    );
  }

  if (!isNew && itemQuery.isError) {
    return (
      <AdminPage size="narrow" title="Konten">
        <Alert tone="danger" title="Konten belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      </AdminPage>
    );
  }

  if (!isNew && !itemQuery.data) return <NotFoundPage />;

  return (
    <NewsEditorBody
      key={id ?? "new"}
      id={id}
      initial={itemQuery.data ?? EMPTY_NEWS_FORM}
    />
  );
}
