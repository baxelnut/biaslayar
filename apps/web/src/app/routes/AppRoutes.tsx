import { Route, Routes } from "react-router-dom";
// Components
import { Layout, PageStub } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import AboutPage from "@/pages/about/AboutPage";
import ContactPage from "@/pages/contact/ContactPage";
import HomePage from "@/pages/home/HomePage";
import NewsDetailPage from "@/pages/news/NewsDetailPage";
import NewsListPage from "@/pages/news/NewsListPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="profil" element={<AboutPage />} />
        <Route path="kegiatan" element={<NewsListPage />} />
        <Route path="kegiatan/:slug" element={<NewsDetailPage />} />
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
