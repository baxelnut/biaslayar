// Style
import "./AboutPage.css";
// Hooks
import { useProfile } from "@/hooks";
// Components
import { PageHeader, InfoCard, Timeline } from "@/components";
import { Section, SectionHeading, Skeleton } from "@/components";
import { AspirationCta, Alert, EmptyState, Portrait, Seo } from "@/components";
import type { InfoRow, TimelineItem } from "@/components";
// Utils
import { SITE } from "@/data";
import { cx, publicUrl, toParagraphs } from "@/lib";
import type { ProfileSettings } from "@/types";
// Assets
import { Profil } from "@/assets";

export default function AboutPage() {
  const { data, isPending, isError } = useProfile();
  const profile: ProfileSettings = data ?? {};

  const name = profile.full_name ?? SITE.fullName;
  const paragraphs = toParagraphs(profile.biography);
  const photo = profile.photo_path
    ? publicUrl("media", profile.photo_path)
    : Profil.BL_Palm;
  const facts: InfoRow[] = (profile.facts ?? []).map((fact) => ({
    label: fact.label,
    value: fact.value,
  }));
  const career: TimelineItem[] = (profile.career ?? []).map((item, index) => ({
    id: String(index),
    period: item.period,
    title: item.position,
    subtitle: item.organization,
  }));
  const hasSide = Boolean(photo) || facts.length > 0;

  return (
    <>
      <Seo title="Profil" description={profile.intro ?? SITE.description} />
      <PageHeader
        eyebrow="Profil"
        title={name}
        description={profile.title ?? SITE.role}
      />

      <Section>
        {isError && (
          <Alert tone="danger" title="Profil belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        )}
        <div className={cx("about__layout", hasSide && "with-side")}>
          {hasSide && (
            <aside className="about__side">
              {photo && (
                <Portrait
                  src={photo}
                  alt={`Foto resmi ${name}`}
                  caption={profile.photo_caption}
                />
              )}
              {facts.length > 0 && (
                <InfoCard
                  kicker="Data"
                  title="Ringkasan jabatan"
                  rows={facts}
                />
              )}
            </aside>
          )}
          <div className="about__main">
            <SectionHeading eyebrow="Biografi" title="Latar belakang" />

            {isPending ? (
              <div className="about__skeleton">
                <Skeleton height="1.25rem" />
                <Skeleton height="1.25rem" />
                <Skeleton width="70%" height="1.25rem" />
              </div>
            ) : paragraphs.length > 0 ? (
              <div className="prose">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Biografi belum tersedia"
                description="Konten profil sedang disiapkan."
              />
            )}
          </div>
        </div>
      </Section>

      {career.length > 0 && (
        <Section tone="muted">
          <SectionHeading eyebrow="Rekam jejak" title="Karier dan organisasi" />
          <Timeline items={career} />
        </Section>
      )}

      <AspirationCta />
    </>
  );
}
