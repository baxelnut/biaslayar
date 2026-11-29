// Utils
import type { SocialSettings } from "@/types";

export const SOCIAL_NETWORKS = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
  { key: "x", label: "X" },
  { key: "tiktok", label: "TikTok" },
] as const satisfies ReadonlyArray<{
  key: keyof SocialSettings;
  label: string;
}>;
