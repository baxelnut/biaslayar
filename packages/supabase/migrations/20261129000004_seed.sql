insert into public.regencies (name, sort_order) values
  ('Kotawaringin Barat', 1),
  ('Kotawaringin Timur', 2),
  ('Kapuas', 3),
  ('Barito Selatan', 4),
  ('Barito Utara', 5),
  ('Sukamara', 6),
  ('Lamandau', 7),
  ('Seruyan', 8),
  ('Katingan', 9),
  ('Pulang Pisau', 10),
  ('Gunung Mas', 11),
  ('Barito Timur', 12),
  ('Murung Raya', 13),
  ('Kota Palangka Raya', 14)
on conflict (name) do nothing;

insert into public.aspiration_categories (slug, name, sort_order) values
  ('infrastruktur-jalan', 'Infrastruktur dan Jalan', 1),
  ('pendidikan', 'Pendidikan', 2),
  ('kesehatan', 'Kesehatan', 3),
  ('ekonomi-umkm', 'Ekonomi dan UMKM', 4),
  ('pertanian-perkebunan', 'Pertanian dan Perkebunan', 5),
  ('lingkungan-kehutanan', 'Lingkungan dan Kehutanan', 6),
  ('bantuan-sosial', 'Bantuan Sosial', 7),
  ('layanan-publik', 'Layanan Publik', 8),
  ('lainnya', 'Lainnya', 99)
on conflict (slug) do nothing;

insert into public.news_categories (slug, name, sort_order) values
  ('reses', 'Reses', 1),
  ('kunjungan-kerja', 'Kunjungan Kerja', 2),
  ('rapat-dan-sidang', 'Rapat dan Sidang', 3),
  ('kegiatan-masyarakat', 'Kegiatan Masyarakat', 4)
on conflict (slug) do nothing;

insert into public.site_settings (key, value) values
  ('profile', '{}'::jsonb),
  ('contact', '{}'::jsonb),
  ('social', '{}'::jsonb)
on conflict (key) do nothing;