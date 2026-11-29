import { Link, useParams } from "react-router-dom";
// Style
import "./NewsDetailPage.css";
// Hooks
import { useNewsDetail } from "@/hooks";
// Components
import { Section, SectionHeading, Skeleton, Seo } from "@/components";
import { Alert, Badge, PageHeader, Gallery, buttonClass } from "@/components";
import { ArticleBody, PressReleaseList, VideoEmbed } from "@/components";
import NotFoundPage from "@/pages/404/NotFoundPage";
// Utils
import { formatDate } from "@/lib";
import { NEWS_KIND_LABEL } from "@/types";

export default function NewsDetailPage() {
  const { slug = "" } = useParams();
  const { data, isPending, isError } = useNewsDetail(slug);

  if (isPending) {
    return (
      <Section containerSize="narrow">
        <div className="article">
          <Skeleton width="60%" height="2.5rem" />
          <Skeleton height="16rem" />
          <Skeleton height="1.25rem" />
          <Skeleton width="80%" height="1.25rem" />
        </div>
      </Section>
    );
  }

  if (isError) {
    return (
      <Section containerSize="narrow">
        <Alert tone="danger" title="Konten belum dapat dimuat">
          Coba muat ulang halaman beberapa saat lagi.
        </Alert>
      </Section>
    );
  }

  if (!data) return <NotFoundPage />;

  return (
    <>
      <Seo
        title={data.title}
        description={data.summary ?? undefined}
        image={data.coverUrl ?? undefined}
        type="article"
      />
      <PageHeader
        eyebrow={data.categoryName ?? NEWS_KIND_LABEL[data.kind]}
        title={data.title}
        description={data.summary ?? undefined}
      />

      <Section containerSize="narrow">
        <div className="article">
          <div className="article__meta">
            <Badge tone="gold">{NEWS_KIND_LABEL[data.kind]}</Badge>
            <time className="article__date" dateTime={data.publishedAt}>
              {formatDate(data.publishedAt)}
            </time>
          </div>

          {data.coverUrl && (
            <figure className="article__cover">
              <img
                src={data.coverUrl}
                alt={data.coverAlt ?? ""}
                decoding="async"
              />
            </figure>
          )}

          {data.body.trim() && <ArticleBody markdown={data.body} />}

          {data.videos.length > 0 && (
            <div className="article__block">
              <SectionHeading as="h3" eyebrow="Video" title="Video kegiatan" />
              {data.videos.map((video) => (
                <VideoEmbed key={video.id} video={video} />
              ))}
            </div>
          )}

          {data.images.length > 0 && (
            <div className="article__block">
              <SectionHeading as="h3" eyebrow="Galeri" title="Galeri foto" />
              <Gallery images={data.images} />
            </div>
          )}

          {data.pressReleases.length > 0 && (
            <div className="article__block">
              <SectionHeading
                as="h3"
                eyebrow="Siaran pers"
                title="Dokumen terkait"
              />
              <PressReleaseList items={data.pressReleases} />
            </div>
          )}

          <div>
            <Link
              to="/kegiatan"
              className={buttonClass({ variant: "secondary" })}
            >
              Kembali ke daftar
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
