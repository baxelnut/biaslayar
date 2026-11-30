import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
// Routes
import { RequireStaff } from "./RequireStaff";
// Components
import { AdminLayout } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import HomePage from "@/pages/home/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
// Utils
import { ASPIRATION_ROLES, CONTENT_ROLES } from "@/lib/access";

const AspirationDetailPage = lazy(() =>
  import("@/pages/aspiration/AspirationDetailPage").then((module) => ({
    default: module.default,
  })),
);
const AspirationListPage = lazy(() =>
  import("@/pages/aspiration/AspirationListPage").then((module) => ({
    default: module.default,
  })),
);
const NewsEditorPage = lazy(() =>
  import("@/pages/news/NewsEditorPage").then((module) => ({
    default: module.default,
  })),
);
const NewsListPage = lazy(() =>
  import("@/pages/news/NewsListPage").then((module) => ({
    default: module.default,
  })),
);
const PressEditorPage = lazy(() =>
  import("@/pages/press/PressEditorPage").then((module) => ({
    default: module.default,
  })),
);
const PressListPage = lazy(() =>
  import("@/pages/press/PressListPage").then((module) => ({
    default: module.default,
  })),
);
const SettingsPage = lazy(() =>
  import("@/pages/settings/SettingsPage").then((module) => ({
    default: module.default,
  })),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route path="masuk" element={<LoginPage />} />
      <Route element={<RequireStaff />}>
        <Route element={<AdminLayout />}>
          <Route index element={<HomePage />} />
          <Route element={<RequireStaff roles={ASPIRATION_ROLES} />}>
            <Route path="aspirasi" element={<AspirationListPage />} />
            <Route path="aspirasi/:id" element={<AspirationDetailPage />} />
          </Route>
          <Route element={<RequireStaff roles={CONTENT_ROLES} />}>
            <Route path="berita" element={<NewsListPage />} />
            <Route path="berita/baru" element={<NewsEditorPage />} />
            <Route path="berita/:id" element={<NewsEditorPage />} />
            <Route path="siaran-pers" element={<PressListPage />} />
            <Route path="siaran-pers/baru" element={<PressEditorPage />} />
            <Route path="siaran-pers/:id" element={<PressEditorPage />} />
            <Route
              path="pengaturan"
              element={<Navigate to="/pengaturan/profil" replace />}
            />
            <Route path="pengaturan/:bagian" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
