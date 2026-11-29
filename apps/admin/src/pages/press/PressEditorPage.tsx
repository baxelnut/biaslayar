import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
// Style
import "./PressEditorPage.css";
// Hooks
import { useSavePress, useDeletePress, usePressItem } from "@/hooks";
import { useFormDraft, useNewsOptions } from "@/hooks";
// Components
import { Alert, Button, ConfirmDialog, Skeleton } from "@/components";
import { AdminPage, PressForm, buttonClass } from "@/components";
import NotFoundPage from "@/pages/404/NotFoundPage";
// Utils
import { toast, isUuid, describeError } from "@/lib";
import { publicUrl, validatePdfFile } from "@/lib";
import { emptyPressForm, validatePressForm, type PressFormValues } from "@/lib";

type PressEditorBodyProps = {
  id?: string;
  initial: PressFormValues;
};

function PressEditorBody({ id, initial }: PressEditorBodyProps) {
  const navigate = useNavigate();
  const draft = useFormDraft(initial, validatePressForm);
  const save = useSavePress();
  const remove = useDeletePress();
  const optionsQuery = useNewsOptions();
  const [savedFilePath, setSavedFilePath] = useState(initial.filePath);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const newsOptions = [
    { value: "", label: "Tidak terkait berita" },
    ...(optionsQuery.data ?? []),
  ];
  const currentFileUrl = draft.values.filePath
    ? publicUrl("press", draft.values.filePath)
    : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.validate()) {
      toast.error("Periksa kembali isian yang ditandai.");
      return;
    }

    try {
      const saved = await save.mutateAsync({
        id,
        values: draft.values,
        previousFilePath: savedFilePath,
      });
      toast.success("Siaran pers tersimpan.");

      if (!id) {
        navigate(`/siaran-pers/${saved.id}`, { replace: true });
        return;
      }
      setSavedFilePath(saved.filePath);
      draft.patch({ filePath: saved.filePath, file: null });
    } catch (error) {
      toast.error(describeError(error));
    }
  }

  function handleFile(file: File | null) {
    if (!file) {
      draft.setField("file", null);
      return;
    }
    const problem = validatePdfFile(file);
    if (problem) {
      draft.setError("file", problem);
      return;
    }
    draft.setField("file", file);
  }

  async function handleDelete() {
    if (!id) return;
    try {
      await remove.mutateAsync(id);
      toast.success("Siaran pers dihapus.");
      navigate("/siaran-pers", { replace: true });
    } catch (error) {
      toast.error(describeError(error));
      setConfirmDelete(false);
    }
  }

  return (
    <AdminPage
      size="narrow"
      title={id ? "Sunting siaran pers" : "Siaran pers baru"}
      actions={
        <>
          <Link
            to="/siaran-pers"
            className={buttonClass({ variant: "secondary" })}
          >
            Kembali
          </Link>
          {id && (
            <Button variant="secondary" onClick={() => setConfirmDelete(true)}>
              Hapus
            </Button>
          )}
        </>
      }
    >
      <title>
        {id ? "Sunting siaran pers" : "Siaran pers baru"} | Admin Bias Layar
      </title>
      <PressForm
        values={draft.values}
        errors={draft.errors}
        newsOptions={newsOptions}
        currentFileUrl={currentFileUrl}
        saving={save.isPending}
        submitLabel={id ? "Simpan perubahan" : "Simpan siaran pers"}
        onChange={draft.setField}
        onFile={handleFile}
        onSubmit={handleSubmit}
      />
      <ConfirmDialog
        open={confirmDelete}
        title="Hapus siaran pers ini?"
        description="Data dan berkas PDF dihapus permanen dan tidak dapat dikembalikan."
        loading={remove.isPending}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </AdminPage>
  );
}

export default function PressEditorPage() {
  const { id } = useParams();
  const isNew = id === undefined;
  const validId = isNew || isUuid(id);
  const itemQuery = usePressItem(!isNew && validId ? id : undefined);

  if (!validId) return <NotFoundPage />;

  if (!isNew && itemQuery.isPending) {
    return (
      <AdminPage size="narrow" title="Memuat siaran pers">
        <Skeleton height="18rem" />
      </AdminPage>
    );
  }

  if (!isNew && itemQuery.isError) {
    return (
      <AdminPage size="narrow" title="Siaran pers">
        <Alert tone="danger" title="Siaran pers belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      </AdminPage>
    );
  }

  if (!isNew && !itemQuery.data) return <NotFoundPage />;

  return (
    <PressEditorBody
      key={id ?? "new"}
      id={id}
      initial={itemQuery.data ?? emptyPressForm()}
    />
  );
}
