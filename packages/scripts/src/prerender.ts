import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
// Utils
import { PATHS, SITE, escapeText, log } from "@/config";
import { getRoutes, type RouteEntry } from "@/routes";

const SAFE_SEGMENT = /^[a-z0-9-]+$/i;
const JOB_TITLE = "Anggota DPR RI dan MPR RI";

function jsonLd(
  route: RouteEntry,
  description: string,
  url: string,
  image: string,
) {
  if (route.path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          name: SITE.name,
          url: SITE.url,
          inLanguage: "id-ID",
        },
        {
          "@type": "Person",
          name: SITE.name,
          jobTitle: JOB_TITLE,
          url: SITE.url,
        },
      ],
    };
  }

  if (route.type === "article" && route.title) {
    return {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: route.title.slice(0, 110),
      description,
      image: [image],
      datePublished: route.publishedAt,
      dateModified: route.lastmod,
      inLanguage: "id-ID",
      mainEntityOfPage: url,
      author: { "@type": "Person", name: SITE.name },
    };
  }

  return null;
}

function buildHtml(shell: string, route: RouteEntry) {
  const title = route.title ? `${route.title} | ${SITE.name}` : SITE.title;
  const description = route.description ?? SITE.description;
  const url = SITE.url + route.path;
  const image = route.image ?? SITE.url + SITE.image;

  const tags = [
    `<link data-static-seo rel="canonical" href="${escapeText(url)}" />`,
    `<meta data-static-seo property="og:site_name" content="${escapeText(SITE.name)}" />`,
    `<meta data-static-seo property="og:locale" content="${SITE.locale}" />`,
    `<meta data-static-seo property="og:type" content="${route.type ?? "website"}" />`,
    `<meta data-static-seo property="og:title" content="${escapeText(title)}" />`,
    `<meta data-static-seo property="og:description" content="${escapeText(description)}" />`,
    `<meta data-static-seo property="og:url" content="${escapeText(url)}" />`,
    `<meta data-static-seo property="og:image" content="${escapeText(image)}" />`,
    `<meta data-static-seo name="twitter:card" content="summary_large_image" />`,
  ];

  const data = jsonLd(route, description, url, image);
  if (data) {
    const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${serialized}</script>`);
  }

  return shell
    .replace(
      /<title[^>]*>[\s\S]*?<\/title>/,
      () => `<title data-static-seo>${escapeText(title)}</title>`,
    )
    .replace(
      /<meta[^>]*name="description"[^>]*\/?>/,
      () =>
        `<meta data-static-seo name="description" content="${escapeText(description)}" />`,
    )
    .replace("</head>", () => `    ${tags.join("\n    ")}\n  </head>`);
}

function outputFile(route: RouteEntry) {
  if (route.path === "/") return resolve(PATHS.dist, "index.html");
  const segments = route.path.split("/").filter(Boolean);
  if (!segments.every((segment) => SAFE_SEGMENT.test(segment))) return null;
  return resolve(PATHS.dist, ...segments, "index.html");
}

async function main() {
  const shellPath = resolve(PATHS.dist, "index.html");
  if (!existsSync(shellPath)) {
    throw new Error(
      "apps/web/dist/index.html tidak ditemukan. Jalankan vite build lebih dulu.",
    );
  }

  const shell = await readFile(shellPath, "utf8");
  await writeFile(resolve(PATHS.dist, "app-shell.html"), shell, "utf8");

  const routes = await getRoutes();
  let written = 0;

  for (const route of routes) {
    const file = outputFile(route);
    if (!file) {
      log.warn(`Rute dilewati karena slug tidak aman: ${route.path}`);
      continue;
    }
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, buildHtml(shell, route), "utf8");
    written += 1;
  }

  log.info(`Prerender selesai (${written} halaman).`);
}

main().catch((error) => {
  log.error(error);
  process.exitCode = 1;
});
