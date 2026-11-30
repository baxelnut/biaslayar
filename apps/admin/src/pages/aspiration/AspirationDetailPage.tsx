import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// Style
import "./AspirationDetailPage.css";
// Hooks
import { useAuth, useAddAspirationNote, useDeleteAspiration } from "@/hooks";
import { useSetAspirationStatus, useAspirationItem } from "@/hooks";
// Components
import { Alert, Button, ConfirmDialog, buttonClass } from "@/components";
import { AdminPage, Skeleton, StatusForm } from "@/components";
import { AspirationSummary, HistoryPanel, NotesPanel } from "@/components";
import NotFoundPage from "@/pages/404/NotFoundPage";
// Utils
import { NOTE_MAX } from "@/data/aspiration";
import { toast, describeError, isUuid, type AspirationDetail } from "@/lib";
import type { AspirationStatus } from "@/types";

type AspirationDetailBodyProps = {
  item: AspirationDetail;
};

function AspirationDetailBody({ item }: AspirationDetailBodyProps) {
  const navigate = useNavigate();
  const auth = useAuth();
  const setStatus = useSetAspirationStatus();
  const addNote = useAddAspirationNote();
  const remove = useDeleteAspiration();

  const [statusDraft, setStatusDraft] = useState<AspirationStatus>(item.status);
  const [statusNote, setStatusNote] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [noteError, setNoteError] = useState<string>();
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isAdmin =
    auth.data?.status === "staff" && auth.data.staff.role === "admin";

  async function handleStatusSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (statusDraft === item.status) return;

    try {
      await setStatus.mutateAsync({
        id: item.id,
        status: statusDraft,
        note: statusNote,
      });
      setStatusNote("");
      toast.success("Status diperbarui.");
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  async function handleNoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = noteDraft.trim();

    if (note.length < 1 || note.length > NOTE_MAX) {
      setNoteError(`Catatan harus 1 sampai ${NOTE_MAX} karakter.`);
      return;
    }

    try {
      await addNote.mutateAsync({ id: item.id, note });
      setNoteDraft("");
      setNoteError(undefined);
      toast.success("Catatan tersimpan.");
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  async function handleDelete() {
    try {
      await remove.mutateAsync(item.id);
      toast.success("Aspirasi dihapus.");
      navigate("/aspirasi", { replace: true });
    } catch (error) {
      toast.error(describeError(error));
      setConfirmDelete(false);
    }
  }

  return (
    <AdminPage
      title="Detail aspirasi"
      description={item.code}
      actions={
        <>
          <Link
            to="/aspirasi"
            className={buttonClass({ variant: "secondary" })}
          >
            Kembali
          </Link>
          {isAdmin && (
            <Button variant="secondary" onClick={() => setConfirmDelete(true)}>
              Hapus aspirasi
            </Button>
          )}
        </>
      }
    >
      <title>{item.code} | Admin Bias Layar</title>
      <div className="aspiration-detail__layout">
        <div className="aspiration-detail__main">
          <AspirationSummary item={item} />
          <HistoryPanel entries={item.history} />
          <NotesPanel
            notes={item.notes}
            draft={noteDraft}
            error={noteError}
            saving={addNote.isPending}
            onDraftChange={(value) => {
              setNoteDraft(value);
              setNoteError(undefined);
            }}
            onSubmit={handleNoteSubmit}
          />
        </div>
        <aside className="aspiration-detail__side">
          <StatusForm
            current={item.status}
            status={statusDraft}
            note={statusNote}
            saving={setStatus.isPending}
            onStatusChange={setStatusDraft}
            onNoteChange={setStatusNote}
            onSubmit={handleStatusSubmit}
          />
        </aside>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Hapus aspirasi ini?"
        description="Data pribadi pengirim beserta riwayat dan catatannya dihapus permanen dan tidak dapat dikembalikan. Gunakan untuk permintaan penghapusan data."
        loading={remove.isPending}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </AdminPage>
  );
}

export default function AspirationDetailPage() {
  const { id } = useParams();
  const validId = id !== undefined && isUuid(id);
  const query = useAspirationItem(validId ? id : undefined);

  if (!validId) return <NotFoundPage />;

  if (query.isPending) {
    return (
      <AdminPage title="Memuat aspirasi">
        <Skeleton height="20rem" />
      </AdminPage>
    );
  }

  if (query.isError) {
    return (
      <AdminPage title="Detail aspirasi">
        <Alert tone="danger" title="Aspirasi belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      </AdminPage>
    );
  }

  if (!query.data) return <NotFoundPage />;

  return (
    <AspirationDetailBody
      key={`${query.data.id}:${query.data.status}`}
      item={query.data}
    />
  );
}
