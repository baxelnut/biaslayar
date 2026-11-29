import { Link } from "react-router-dom";
// Style
import "./HomePage.css";
// Hooks
import { useAuth, useNewsStats } from "@/hooks";
// Components
import { AdminPage, Alert, EmptyState } from "@/components";
import { Panel, Skeleton, Stat, buttonClass } from "@/components";
// Utils
import { CONTENT_ROLES, canAccess } from "@/lib/access";

export default function HomePage() {
  const auth = useAuth();
  const staff = auth.data?.status === "staff" ? auth.data.staff : null;
  const canManage = staff ? canAccess(staff.role, CONTENT_ROLES) : false;
  const stats = useNewsStats(canManage);

  return (
    <AdminPage
      title="Dashboard"
      description={staff ? `Masuk sebagai ${staff.fullName}.` : undefined}
    >
      <title>Dashboard | Admin Bias Layar</title>
      {canManage ? (
        <>
          <Panel title="Ringkasan konten">
            {stats.isError ? (
              <Alert tone="danger" title="Ringkasan belum dapat dimuat">
                Coba muat ulang halaman beberapa saat lagi.
              </Alert>
            ) : (
              <div className="grid-3">
                {stats.data ? (
                  <>
                    <Stat value={stats.data.published} label="Terbit" />
                    <Stat value={stats.data.scheduled} label="Terjadwal" />
                    <Stat value={stats.data.draft} label="Draf" />
                  </>
                ) : (
                  <>
                    <Skeleton height="4.5rem" />
                    <Skeleton height="4.5rem" />
                    <Skeleton height="4.5rem" />
                  </>
                )}
              </div>
            )}
          </Panel>
          <div className="stack row">
            <Link to="/berita/baru" className={buttonClass()}>
              Tulis konten baru
            </Link>
            <Link
              to="/berita"
              className={buttonClass({ variant: "secondary" })}
            >
              Kelola berita
            </Link>
          </div>
        </>
      ) : (
        <EmptyState
          title="Belum ada menu untuk peran Anda"
          description="Kotak masuk aspirasi akan tersedia di tahap berikutnya."
        />
      )}
    </AdminPage>
  );
}
