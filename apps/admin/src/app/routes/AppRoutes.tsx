import { Route, Routes } from "react-router-dom";
// Routes
import { RequireStaff } from ".";
// Style
import "./AppRoutes.css";
// Components
import { AdminLayout } from "@/components";
import NotFoundPage from "@/pages/404/NotFoundPage";
import HomePage from "@/pages/home/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import NewsEditorPage from "@/pages/news/NewsEditorPage";
import NewsListPage from "@/pages/news/NewsListPage";
// Utils
import { CONTENT_ROLES } from "@/lib/access";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="masuk" element={<LoginPage />} />
      <Route element={<RequireStaff />}>
        <Route element={<AdminLayout />}>
          <Route index element={<HomePage />} />
          <Route element={<RequireStaff roles={CONTENT_ROLES} />}>
            <Route path="berita" element={<NewsListPage />} />
            <Route path="berita/baru" element={<NewsEditorPage />} />
            <Route path="berita/:id" element={<NewsEditorPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
