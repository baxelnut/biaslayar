import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
// Style
import "./Layout.css";
// Hooks
import { useScrolled, useToasts, useMobileMenu, useScrollToTop } from "@/hooks";
// Components
import { ErrorBoundary, Spinner, ToastViewport } from "@/components";
import { Footer, Header } from "@/components";
// Utils
import { SITE, FOOTER_LEGAL, NAV_CTA, NAV_ITEMS } from "@/data";

export function Layout() {
  const { pathname } = useLocation();
  const menu = useMobileMenu(pathname);
  const scrolled = useScrolled();
  const { toasts, dismiss } = useToasts();
  useScrollToTop(pathname);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Lewati ke konten utama
      </a>
      <Header
        siteName={SITE.fullName}
        role={SITE.role}
        items={NAV_ITEMS}
        cta={NAV_CTA}
        menuOpen={menu.open}
        scrolled={scrolled}
        onToggleMenu={menu.toggle}
        onCloseMenu={menu.close}
      />
      <main id="main" className="page" tabIndex={-1}>
        <ErrorBoundary resetKey={pathname}>
          <div key={pathname} className="page-enter">
            <Suspense
              fallback={
                <div className="page-loading">
                  <Spinner label="Memuat halaman" />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </div>
        </ErrorBoundary>
      </main>
      <Footer
        siteName={SITE.fullName}
        role={SITE.role}
        tagline={SITE.tagline}
        navItems={NAV_ITEMS}
        legalItems={FOOTER_LEGAL}
      />
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
