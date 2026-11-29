import { Link } from "react-router-dom";
// Style
import "./HomePage.css";
// Hooks
import { useAspirationStats, useLatestNews, useProfile } from "@/hooks";
// Components
import { Alert, EmptyState, buttonClass, Seo } from "@/components";
import { Section, SectionHeading, Skeleton, Stat } from "@/components";
import { NewsCard, NewsCardSkeleton, AspirationCta } from "@/components";
import { Hero } from "./_components";
// Utils
import { HOME, SITE } from "@/data";
import { publicUrl } from "@/lib/storage";
import { ASPIRATION_STATUSES, ASPIRATION_STATUS_LABEL } from "@/types";
import type { ProfileSettings } from "@/types";

export default function HomePage() {
  const profileQuery = useProfile();
  const newsQuery = useLatestNews(3);
  const statsQuery = useAspirationStats();

  const profile: ProfileSettings = profileQuery.data ?? {};
  const counts = statsQuery.data;
  const news = newsQuery.data ?? [];
  const tags = [
    profile.dapil ?? `Dapil ${SITE.region}`,
    profile.commission,
  ].filter((tag): tag is string => Boolean(tag));
  const portrait = profile.photo_path
    ? {
        src: publicUrl("media", profile.photo_path),
        alt: `Foto resmi ${profile.full_name ?? SITE.fullName}`,
        caption: profile.photo_caption,
      }
    : undefined;

  return (
    <>
      <Seo />
      <Hero
        kicker={profile.title ?? SITE.role}
        titleLead={HOME.titleLead}
        titleAccent={SITE.region}
        description={profile.intro ?? HOME.intro}
        tags={tags}
        portrait={portrait}
        actions={
          <>
            <Link to="/aspirasi" className={buttonClass({ size: "lg" })}>
              Sampaikan Aspirasi
            </Link>
            <Link
              to="/profil"
              className={buttonClass({ variant: "inverse", size: "lg" })}
            >
              Kenali Profil
            </Link>
          </>
        }
      />

      <Section tone="muted">
        <SectionHeading
          eyebrow="Transparansi"
          title="Aspirasi masyarakat"
          description="Ringkasan jumlah aspirasi yang masuk melalui situs ini beserta statusnya. Data bersifat agregat dan tidak memuat identitas pengirim."
        />
        {statsQuery.isError ? (
          <Alert tone="danger" title="Statistik belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        ) : (
          <div className="grid-4">
            {ASPIRATION_STATUSES.map((status) =>
              counts ? (
                <Stat
                  key={status}
                  value={counts[status]}
                  label={ASPIRATION_STATUS_LABEL[status]}
                />
              ) : (
                <Skeleton key={status} height="4.5rem" />
              ),
            )}
          </div>
        )}
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Kegiatan terbaru"
          title="Kegiatan dan berita"
          description="Ringkasan kegiatan dan berita resmi terbaru."
        />
        {newsQuery.isError ? (
          <Alert tone="danger" title="Kegiatan belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        ) : newsQuery.isPending ? (
          <div className="grid-3">
            {Array.from({ length: 3 }, (_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
        ) : news.length === 0 ? (
          <EmptyState
            title="Belum ada kegiatan"
            description="Kegiatan dan berita akan tampil di sini setelah dipublikasikan."
          />
        ) : (
          <div className="grid-3">
            {news.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}
        <div className="home__more">
          <Link
            to="/kegiatan"
            className={buttonClass({ variant: "secondary" })}
          >
            Lihat semua kegiatan
          </Link>
        </div>
      </Section>

      <AspirationCta />
    </>
  );
}
