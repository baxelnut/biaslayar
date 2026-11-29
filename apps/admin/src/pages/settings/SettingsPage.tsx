import { useParams } from "react-router-dom";
// Style
import "./SettingsPage.css";
// Hooks
import { useSetting } from "@/hooks";
// Components
import { Alert, Skeleton, AdminPage, SettingsNav } from "@/components";
import { FieldsSettingsBody, ProfileSettingsBody } from "./_components";
import NotFoundPage from "@/pages/404/NotFoundPage";
// Utils
import { SETTINGS_SECTIONS } from "@/data/settings";

export default function SettingsPage() {
  const { bagian } = useParams();
  const section = SETTINGS_SECTIONS.find((item) => item.slug === bagian);
  const query = useSetting(section?.key);

  if (!section) return <NotFoundPage />;

  return (
    <AdminPage
      size="narrow"
      title="Pengaturan situs"
      description="Konten halaman Profil, Kontak, dan tautan media sosial di situs publik."
    >
      <title>{section.label} | Pengaturan | Admin Bias Layar</title>
      <SettingsNav items={SETTINGS_SECTIONS} />

      {query.isError ? (
        <Alert tone="danger" title="Pengaturan belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      ) : query.isPending ? (
        <Skeleton height="18rem" />
      ) : section.slug === "profil" ? (
        <ProfileSettingsBody key={section.slug} existing={query.data} />
      ) : (
        <FieldsSettingsBody
          key={section.slug}
          settingKey={section.key}
          label={section.label}
          fields={section.fields ?? []}
          existing={query.data}
        />
      )}
    </AdminPage>
  );
}
