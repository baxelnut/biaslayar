export function httpsUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function mapEmbedUrl(value?: string | null) {
  const href = httpsUrl(value);
  if (!href) return undefined;
  const url = new URL(href);
  return url.hostname === "www.google.com" &&
    url.pathname.startsWith("/maps/embed")
    ? href
    : undefined;
}
