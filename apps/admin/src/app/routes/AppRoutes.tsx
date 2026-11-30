import { Navigate, Route, Routes } from "react-router-dom";
// Routes
import { RequireStaff } from "./RequireStaff";
// Components
import { AdminLayout } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import AspirationDetailPage from "@/pages/aspiration/AspirationDetailPage";
import AspirationListPage from "@/pages/aspiration/AspirationListPage";
import HomePage from "@/pages/home/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import NewsEditorPage from "@/pages/news/NewsEditorPage";
import NewsListPage from "@/pages/news/NewsListPage";
import PressEditorPage from "@/pages/press/PressEditorPage";
import PressListPage from "@/pages/press/PressListPage";
import SettingsPage from "@/pages/settings/SettingsPage";
// Utils
import { ASPIRATION_ROLES, CONTENT_ROLES } from "@/lib/access";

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
