import { Route, Routes } from "react-router-dom";
// Routes
import { LocaleLayout } from "./LocaleLayout";
// Components
import { PageStub } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import AboutPage from "@/pages/about/AboutPage";
import ContactPage from "@/pages/contact/ContactPage";
import HomePage from "@/pages/home/HomePage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<LocaleLayout />}>
        <Route index element={<HomePage />} />
        <Route path="profil" element={<AboutPage />} />
        <Route
          path="kegiatan"
          element={<PageStub title="Kegiatan dan Berita" />}
        />
        <Route
          path="kegiatan/:slug"
          element={<PageStub title="Detail Kegiatan" />}
        />
        <Route
          path="aspirasi"
          element={<PageStub title="Sampaikan Aspirasi" />}
        />
        <Route path="kontak" element={<ContactPage />} />
        <Route
          path="kebijakan-privasi"
          element={<PageStub title="Kebijakan Privasi" />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
