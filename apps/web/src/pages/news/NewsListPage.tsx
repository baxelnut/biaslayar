import { useSearchParams } from "react-router-dom";
// Style
import "./NewsListPage.css";
// Hooks
import { useNewsCategories, useNewsList } from "@/hooks";
import { usePressReleases, useSocialLinks } from "@/hooks";
// Components
import { Section, SectionHeading, SelectField, Skeleton } from "@/components";
import { Alert, EmptyState, PageHeader, Pagination, Tabs } from "@/components";
import { NewsCard, NewsCardSkeleton, PressReleaseList } from "@/components";
import { Seo, SocialLinks } from "@/components";
// Utils
import { NEWS_KIND_TABS } from "@/data";
import type { NewsKind } from "@/types";

function parseKind(value: string | null): NewsKind | undefined {
  return value === "berita" || value === "kegiatan" ? value : undefined;
}

function parsePage(value: string | null) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1;
}

export default function NewsListPage() {
  const [params, setParams] = useSearchParams();
  const kind = parseKind(params.get("jenis"));
  const categorySlug = params.get("kategori") ?? "";
  const page = parsePage(params.get("halaman"));

  const categoriesQuery = useNewsCategories();
  const categories = categoriesQuery.data ?? [];
  const category = categories.find((item) => item.slug === categorySlug);

  const listQuery = useNewsList({
    kind,
    categoryId: category?.id,
    page,
    enabled:
      !categorySlug || categoriesQuery.isSuccess || categoriesQuery.isError,
  });
  const pressQuery = usePressReleases(6);
  const socialQuery = useSocialLinks();

  const items = listQuery.data?.items ?? [];
  const press = pressQuery.data ?? [];
  const socialLinks = socialQuery.data ?? [];

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (value) merged.set(key, value);
      else merged.delete(key);
    }
    setParams(merged, { replace: true });
  }

  function changePage(next: number) {
    update({ halaman: next > 1 ? String(next) : "" });
    document
      .getElementById("daftar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <Seo
        title="Kegiatan dan Berita"
        description="Kegiatan, berita, galeri, dan siaran pers resmi Bias Layar, S.H. bersama masyarakat Kalimantan Tengah."
      />
      <PageHeader
        eyebrow="Kegiatan"
        title="Kegiatan dan berita"
        description="Dokumentasi kegiatan, berita, dan siaran pers resmi."
      />

      <Section id="daftar">
        <div className="news-list__filters">
          <Tabs
            label="Jenis konten"
            items={NEWS_KIND_TABS}
            value={kind ?? ""}
            onChange={(value) => update({ jenis: value, halaman: "" })}
          />
          {categories.length > 0 && (
            <div className="news-list__category">
              <SelectField
                label="Kategori"
                value={category?.slug ?? ""}
                onChange={(event) =>
                  update({ kategori: event.target.value, halaman: "" })
                }
                options={[
                  { value: "", label: "Semua kategori" },
                  ...categories.map((item) => ({
                    value: item.slug,
                    label: item.name,
                  })),
                ]}
              />
            </div>
          )}
        </div>

        {listQuery.isError ? (
          <Alert tone="danger" title="Kegiatan belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        ) : listQuery.isPending ? (
          <div className="grid-3">
            {Array.from({ length: 6 }, (_, index) => (
              <NewsCardSkeleton key={index} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="Belum ada konten"
            description="Tidak ada kegiatan atau berita yang cocok dengan filter ini."
          />
        ) : (
          <div className="grid-3">
            {items.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        )}

        <div className="news-list__pagination">
          <Pagination
            page={page}
            pageCount={listQuery.data?.pageCount ?? 1}
            onChange={changePage}
          />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Siaran pers"
          title="Siaran pers resmi"
          description="Dokumen siaran pers yang dapat diunduh."
        />
        {pressQuery.isError ? (
          <Alert tone="danger" title="Siaran pers belum dapat dimuat">
            Coba muat ulang halaman beberapa saat lagi.
          </Alert>
        ) : pressQuery.isPending ? (
          <Skeleton height="6rem" />
        ) : press.length === 0 ? (
          <EmptyState
            title="Belum ada siaran pers"
            description="Siaran pers akan tampil di sini setelah dipublikasikan."
          />
        ) : (
          <PressReleaseList items={press} />
        )}
      </Section>

      {socialLinks.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Media sosial" title="Ikuti akun resmi" />
          <SocialLinks links={socialLinks} />
        </Section>
      )}
    </>
  );
}
