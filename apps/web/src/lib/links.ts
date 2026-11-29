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

export function httpsUrl(value?: string) {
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
