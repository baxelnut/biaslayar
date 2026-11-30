import { Link } from "react-router-dom";
// Style
import "./HomePage.css";
// Hooks
import { useAuth, useAspirationStats, useNewsStats } from "@/hooks";
// Components
import { Panel, Skeleton, Stat, buttonClass } from "@/components";
import { AdminPage, Alert, EmptyState } from "@/components";
// Utils
import { ASPIRATION_ROLES, CONTENT_ROLES, canAccess } from "@/lib/access";
import { ASPIRATION_STATUSES, ASPIRATION_STATUS_LABEL } from "@/types";

export default function HomePage() {
  const auth = useAuth();
  const staff = auth.data?.status === "staff" ? auth.data.staff : null;
  const canManage = staff ? canAccess(staff.role, CONTENT_ROLES) : false;
  const canInbox = staff ? canAccess(staff.role, ASPIRATION_ROLES) : false;
  const newsStats = useNewsStats(canManage);
  const aspirationStats = useAspirationStats(canInbox);

  return (
    <AdminPage
      title="Dashboard"
      description={staff ? `Masuk sebagai ${staff.fullName}.` : undefined}
    >
      <title>Dashboard | Admin Bias Layar</title>

      {canInbox && (
        <>
          <Panel title="Aspirasi masuk">
            {aspirationStats.isError ? (
              <Alert tone="danger" title="Ringkasan belum dapat dimuat">
                Coba muat ulang halaman beberapa saat lagi.
              </Alert>
            ) : (
              <div className="grid-4">
                {ASPIRATION_STATUSES.map((status) =>
                  aspirationStats.data ? (
                    <Stat
                      key={status}
                      value={aspirationStats.data[status]}
                      label={ASPIRATION_STATUS_LABEL[status]}
                    />
                  ) : (
                    <Skeleton key={status} height="4.5rem" />
                  ),
                )}
              </div>
            )}
          </Panel>
          <div className="stack row">
            <Link to="/aspirasi" className={buttonClass()}>
              Buka kotak masuk
            </Link>
          </div>
        </>
      )}

      {canManage && (
        <>
          <Panel title="Ringkasan konten">
            {newsStats.isError ? (
              <Alert tone="danger" title="Ringkasan belum dapat dimuat">
                Coba muat ulang halaman beberapa saat lagi.
              </Alert>
            ) : (
              <div className="grid-3">
                {newsStats.data ? (
                  <>
                    <Stat value={newsStats.data.published} label="Terbit" />
                    <Stat value={newsStats.data.scheduled} label="Terjadwal" />
                    <Stat value={newsStats.data.draft} label="Draf" />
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
            <Link
              to="/berita/baru"
              className={buttonClass(canInbox ? { variant: "secondary" } : {})}
            >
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
      )}

      {!canInbox && !canManage && (
        <EmptyState
          title="Belum ada menu untuk peran Anda"
          description="Hubungi admin untuk pengaturan akses."
        />
      )}
    </AdminPage>
  );
}
