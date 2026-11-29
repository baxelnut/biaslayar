import { Outlet } from "react-router-dom";
// Style
import "./AdminLayout.css";
// Hooks
import { useToasts, useAuth, useSignOut } from "@/hooks";
// Components
import { AdminHeader, ToastViewport } from "@/components";
// Utils
import { toast, canAccess, describeError } from "@/lib";
import { ADMIN_NAV } from "@/data/nav";
import { STAFF_ROLE_LABEL } from "@/types";

export function AdminLayout() {
  const auth = useAuth();
  const signOut = useSignOut();
  const { toasts, dismiss } = useToasts();

  const staff = auth.data?.status === "staff" ? auth.data.staff : null;
  const items = staff
    ? ADMIN_NAV.filter((item) => canAccess(staff.role, item.roles)).map(
        ({ label, to, end }) => ({ label, to, end }),
      )
    : [];

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>
      <AdminHeader
        items={items}
        name={staff?.fullName ?? ""}
        role={staff ? STAFF_ROLE_LABEL[staff.role] : ""}
        signingOut={signOut.isPending}
        onSignOut={() =>
          signOut.mutate(undefined, {
            onError: (error) => toast.error(describeError(error)),
          })
        }
      />
      <main id="main" className="page admin" tabIndex={-1}>
        <Outlet />
      </main>
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
