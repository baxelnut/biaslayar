import { useQuery } from "@tanstack/react-query";
// Hooks
import { siteSettingQuery } from "./useSiteSettings";
// Utils
import type { SocialLink, SocialSettings } from "@/types";
import { SOCIAL_NETWORKS } from "@/data/social";
import { httpsUrl } from "@/lib/links";

function toLinks(settings: SocialSettings): SocialLink[] {
  return SOCIAL_NETWORKS.flatMap(({ key, label }) => {
    const href = httpsUrl(settings[key]);
    return href ? [{ key, label, href }] : [];
  });
}

export function useSocialLinks() {
  return useQuery({ ...siteSettingQuery("social"), select: toLinks });
}
