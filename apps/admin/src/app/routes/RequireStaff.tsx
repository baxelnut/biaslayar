import { Navigate, Outlet, useLocation } from "react-router-dom";
// Style
import "./RequireStaff.css";
// Hooks
import { useAuth } from "@/hooks";
// Components
import { AdminPage, Alert, Spinner } from "@/components";
// Utils
import { canAccess } from "@/lib/access";
import type { StaffRole } from "@/types";

type RequireStaffProps = {
  roles?: ReadonlyArray<StaffRole>;
};

export function RequireStaff({ roles }: RequireStaffProps) {
  const location = useLocation();
  const { data, isPending, isError } = useAuth();

  if (isPending) {
    return (
      <div className="require-staff">
        <Spinner label="Memeriksa sesi" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="require-staff">
        <Alert tone="danger" title="Sesi belum dapat diperiksa">
          Periksa koneksi Anda, lalu muat ulang halaman.
        </Alert>
      </div>
    );
  }

  if (!data || data.status === "anonymous") {
    return <Navigate to="/masuk" replace state={{ from: location.pathname }} />;
  }

  if (data.status === "forbidden") return <Navigate to="/masuk" replace />;

  if (roles && !canAccess(data.staff.role, roles)) {
    return (
      <AdminPage title="Akses ditolak">
        <Alert tone="warning" title="Halaman tidak tersedia untuk peran Anda">
          Hubungi admin bila Anda memerlukan akses ke halaman ini.
        </Alert>
      </AdminPage>
    );
  }

  return <Outlet />;
}
