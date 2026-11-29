export type ProfileSettings = {
  full_name?: string;
  title?: string;
  intro?: string;
  photo_path?: string;
  photo_caption?: string;
  biography?: string;
  dapil?: string;
  commission?: string;
  facts?: Array<{ label: string; value: string }>;
  career?: Array<{ period: string; position: string; organization?: string }>;
};

export type ContactSettings = {
  office_name?: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
  map_url?: string;
  map_embed_url?: string;
  media_name?: string;
  media_phone?: string;
  media_email?: string;
};

export type SocialSettings = {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  x?: string;
  tiktok?: string;
};

export type SiteSettingsMap = {
  profile: ProfileSettings;
  contact: ContactSettings;
  social: SocialSettings;
};

export type SiteSettingKey = keyof SiteSettingsMap;

export type SocialLink = { key: string; label: string; href: string };
