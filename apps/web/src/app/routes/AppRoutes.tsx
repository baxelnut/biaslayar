import { Route, Routes } from "react-router-dom";
// Components
import { Layout } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import AboutPage from "@/pages/about/AboutPage";
import AspirationPage from "@/pages/aspiration/AspirationPage";
import TrackPage from "@/pages/aspiration/TrackPage";
import ContactPage from "@/pages/contact/ContactPage";
import HomePage from "@/pages/home/HomePage";
import NewsDetailPage from "@/pages/news/NewsDetailPage";
import NewsListPage from "@/pages/news/NewsListPage";
import PrivacyPage from "@/pages/privacy/PrivacyPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="profil" element={<AboutPage />} />
        <Route path="kegiatan" element={<NewsListPage />} />
        <Route path="kegiatan/:slug" element={<NewsDetailPage />} />
        <Route path="aspirasi" element={<AspirationPage />} />
        <Route path="aspirasi/lacak" element={<TrackPage />} />
        <Route path="kontak" element={<ContactPage />} />
        <Route path="kebijakan-privasi" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
