const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
]);
const VIDEO_ID = /^[\w-]{11}$/;

export function telHref(phone?: string) {
  const digits = (phone ?? "").replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : undefined;
}

export function mailHref(email?: string) {
  const value = (email ?? "").trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ? `mailto:${value}`
    : undefined;
}

export function httpsUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function mapEmbedUrl(value?: string) {
  const href = httpsUrl(value);
  if (!href) return undefined;
  const url = new URL(href);
  return url.hostname === "www.google.com" &&
    url.pathname.startsWith("/maps/embed")
    ? href
    : undefined;
}

export function videoEmbedUrl(value?: string | null) {
  const href = httpsUrl(value);
  if (!href) return undefined;

  const url = new URL(href);
  let id: string | undefined;

  if (url.hostname === "youtu.be") {
    id = url.pathname.slice(1);
  } else if (YOUTUBE_HOSTS.has(url.hostname)) {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v") ?? undefined;
    } else {
      const [, type, videoId] = url.pathname.split("/");
      if (type === "shorts" || type === "embed" || type === "live")
        id = videoId;
    }
  }

  return id && VIDEO_ID.test(id)
    ? `https://www.youtube-nocookie.com/embed/${id}`
    : undefined;
}
