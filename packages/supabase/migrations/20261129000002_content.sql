create type public.news_kind as enum ('berita', 'kegiatan');
create type public.publish_status as enum ('draft', 'published');
create type public.media_kind as enum ('image', 'video');

create table public.site_settings (
  key text primary key check (key ~ '^[a-z_]+$'),
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.news_categories (
  id smallint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique check (char_length(name) between 2 and 80),
  sort_order int not null default 0
);

create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind public.news_kind not null default 'berita',
  title text not null check (char_length(title) between 3 and 200),
  summary text check (char_length(summary) <= 400),
  body text not null default '',
  category_id smallint references public.news_categories (id) on delete set null,
  cover_path text,
  cover_alt text check (char_length(cover_alt) <= 200),
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  author_id uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint news_published_has_date check (status <> 'published' or published_at is not null)
);

create index news_status_published_idx on public.news (status, published_at desc);
create index news_category_idx on public.news (category_id);
create index news_kind_idx on public.news (kind);

create table public.news_media (
  id uuid primary key default gen_random_uuid(),
  news_id uuid not null references public.news (id) on delete cascade,
  kind public.media_kind not null,
  storage_path text,
  external_url text check (external_url is null or external_url ~* '^https://'),
  caption text check (char_length(caption) <= 200),
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  constraint news_media_single_source check ((storage_path is not null) <> (external_url is not null))
);

create index news_media_news_idx on public.news_media (news_id, sort_order);

create table public.press_releases (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 200),
  summary text check (char_length(summary) <= 400),
  file_path text not null,
  release_date date not null default current_date,
  news_id uuid references public.news (id) on delete set null,
  status public.publish_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint press_published_has_date check (status <> 'published' or published_at is not null)
);

create index press_status_published_idx on public.press_releases (status, published_at desc);

create trigger site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();
create trigger news_updated_at before update on public.news
  for each row execute function public.set_updated_at();
create trigger press_updated_at before update on public.press_releases
  for each row execute function public.set_updated_at();

create trigger news_published_at before insert or update on public.news
  for each row execute function public.set_published_at();
create trigger press_published_at before insert or update on public.press_releases
  for each row execute function public.set_published_at();

create trigger site_settings_audit after insert or update or delete on public.site_settings
  for each row execute function public.log_change();
create trigger news_audit after insert or update or delete on public.news
  for each row execute function public.log_change();
create trigger news_media_audit after insert or update or delete on public.news_media
  for each row execute function public.log_change();
create trigger press_audit after insert or update or delete on public.press_releases
  for each row execute function public.log_change();

alter table public.site_settings enable row level security;
alter table public.news_categories enable row level security;
alter table public.news enable row level security;
alter table public.news_media enable row level security;
alter table public.press_releases enable row level security;

create policy site_settings_public_read
  on public.site_settings for select to anon, authenticated using (true);
create policy site_settings_editor_write
  on public.site_settings for all to authenticated
  using (public.has_role(array['editor']::public.staff_role[]))
  with check (public.has_role(array['editor']::public.staff_role[]));

create policy news_categories_public_read
  on public.news_categories for select to anon, authenticated using (true);
create policy news_categories_editor_write
  on public.news_categories for all to authenticated
  using (public.has_role(array['editor']::public.staff_role[]))
  with check (public.has_role(array['editor']::public.staff_role[]));

create policy news_public_read
  on public.news for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy news_editor_all
  on public.news for all to authenticated
  using (public.has_role(array['editor']::public.staff_role[]))
  with check (public.has_role(array['editor']::public.staff_role[]));

create policy news_media_public_read
  on public.news_media for select to anon, authenticated
  using (
    exists (
      select 1 from public.news n
      where n.id = news_media.news_id and n.status = 'published' and n.published_at <= now()
    )
  );
create policy news_media_editor_all
  on public.news_media for all to authenticated
  using (public.has_role(array['editor']::public.staff_role[]))
  with check (public.has_role(array['editor']::public.staff_role[]));

create policy press_public_read
  on public.press_releases for select to anon, authenticated
  using (status = 'published' and published_at <= now());
create policy press_editor_all
  on public.press_releases for all to authenticated
  using (public.has_role(array['editor']::public.staff_role[]))
  with check (public.has_role(array['editor']::public.staff_role[]));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('media', 'media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('press', 'press', true, 15728640, array['application/pdf'])
on conflict (id) do nothing;

create policy content_files_editor_all
  on storage.objects for all to authenticated
  using (bucket_id in ('media', 'press') and public.has_role(array['editor']::public.staff_role[]))
  with check (bucket_id in ('media', 'press') and public.has_role(array['editor']::public.staff_role[]));