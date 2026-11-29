// Style
import "./ContactPage.css";
// Contexts & Hooks
import { useContact, useSocialLinks } from "@/hooks";
// Components
import { PageHeader, Section, SectionHeading, Skeleton } from "@/components";
import { Alert, EmptyState, InfoCard, buttonClass } from "@/components";
import { Seo, SocialLinks } from "@/components";
import { MapEmbed } from "./_components";
// Utils
import { compactRows } from "@/lib/rows";
import { httpsUrl, mailHref, mapEmbedUrl, telHref } from "@/lib/links";
import type { ContactSettings } from "@/types";

export default function ContactPage() {
  const contactQuery = useContact();
  const socialQuery = useSocialLinks();

  const contact: ContactSettings = contactQuery.data ?? {};
  const socialLinks = socialQuery.data ?? [];
  const embed = mapEmbedUrl(contact.map_embed_url);
  const mapLink = httpsUrl(contact.map_url);

  const officeRows = compactRows([
    contact.address && { label: "Alamat", value: contact.address },
    contact.phone && {
      label: "Telepon",
      value: contact.phone,
      href: telHref(contact.phone),
    },
    contact.email && {
      label: "Email",
      value: contact.email,
      href: mailHref(contact.email),
    },
    contact.hours && { label: "Jam layanan", value: contact.hours },
  ]);
  const mediaRows = compactRows([
    contact.media_name && { label: "Narahubung", value: contact.media_name },
    contact.media_phone && {
      label: "Telepon",
      value: contact.media_phone,
      href: telHref(contact.media_phone),
    },
    contact.media_email && {
      label: "Email",
      value: contact.media_email,
      href: mailHref(contact.media_email),
    },
  ]);
  const hasContent = officeRows.length > 0 || mediaRows.length > 0;

  return (
    <>
      <Seo
        title="Kontak"
        description="Alamat kantor, kontak media, dan lokasi resmi Bias Layar, S.H."
      />
      <PageHeader
        eyebrow="Kontak"
        title="Kantor dan kontak media"
        description="Saluran resmi untuk korespondensi dan permintaan media."
      />

      <Section>
        {contactQuery.isError ? (
          <Alert tone="danger" title="Kontak belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        ) : contactQuery.isPending ? (
          <div className="grid-2">
            <Skeleton height="14rem" />
            <Skeleton height="14rem" />
          </div>
        ) : !hasContent ? (
          <EmptyState
            title="Informasi kontak belum tersedia"
            description="Data kontak sedang disiapkan."
          />
        ) : (
          <div className="grid-2">
            {officeRows.length > 0 && (
              <InfoCard
                kicker="Kantor"
                title={contact.office_name ?? "Kantor resmi"}
                rows={officeRows}
              />
            )}
            {mediaRows.length > 0 && (
              <InfoCard kicker="Media" title="Kontak media" rows={mediaRows} />
            )}
          </div>
        )}
      </Section>

      {(embed || mapLink) && (
        <Section tone="muted">
          <SectionHeading eyebrow="Lokasi" title="Peta kantor" />
          <div className="contact__map">
            {embed && <MapEmbed src={embed} title="Peta lokasi kantor" />}
            {mapLink && (
              <a
                className={buttonClass({ variant: "secondary" })}
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di peta
              </a>
            )}
          </div>
        </Section>
      )}

      {socialLinks.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Media sosial" title="Akun resmi" />
          <SocialLinks links={socialLinks} />
        </Section>
      )}
    </>
  );
}
