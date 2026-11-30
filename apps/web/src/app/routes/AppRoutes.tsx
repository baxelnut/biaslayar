import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
// Components
import { Layout } from "@/components";
// Pages
import NotFoundPage from "@/pages/404/NotFoundPage";
import HomePage from "@/pages/home/HomePage";

const AboutPage = lazy(() =>
  import("@/pages/about/AboutPage").then((module) => ({
    default: module.default,
  })),
);
const AspirationPage = lazy(() =>
  import("@/pages/aspiration/AspirationPage").then((module) => ({
    default: module.default,
  })),
);
const TrackPage = lazy(() =>
  import("@/pages/aspiration/TrackPage").then((module) => ({
    default: module.default,
  })),
);
const ContactPage = lazy(() =>
  import("@/pages/contact/ContactPage").then((module) => ({
    default: module.default,
  })),
);
const NewsDetailPage = lazy(() =>
  import("@/pages/news/NewsDetailPage").then((module) => ({
    default: module.default,
  })),
);
const NewsListPage = lazy(() =>
  import("@/pages/news/NewsListPage").then((module) => ({
    default: module.default,
  })),
);
const PrivacyPage = lazy(() =>
  import("@/pages/privacy/PrivacyPage").then((module) => ({
    default: module.default,
  })),
);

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
