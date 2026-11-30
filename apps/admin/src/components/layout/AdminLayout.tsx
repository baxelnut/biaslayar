import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
// Style
import "./AdminLayout.css";
// Hooks
import { useToasts, useAuth, useSignOut } from "@/hooks";
// Components
import { ErrorBoundary, Spinner, ToastViewport } from "@/components";
import { AdminHeader } from "@/components";
// Utils
import { toast, canAccess, describeError } from "@/lib";
import { STAFF_ROLE_LABEL } from "@/types";
import { ADMIN_NAV } from "@/data/nav";

export function AdminLayout() {
  const { pathname } = useLocation();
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
        <ErrorBoundary resetKey={pathname}>
          <Suspense
            fallback={
              <div className="page-loading">
                <Spinner label="Memuat halaman" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
