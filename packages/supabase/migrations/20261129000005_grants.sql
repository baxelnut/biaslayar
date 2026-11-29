grant usage on schema public to anon, authenticated;

grant select on
  public.site_settings,
  public.news_categories,
  public.news,
  public.news_media,
  public.press_releases,
  public.regencies,
  public.aspiration_categories
to anon;

grant select, insert, update, delete on
  public.site_settings,
  public.news_categories,
  public.news,
  public.news_media,
  public.press_releases,
  public.regencies,
  public.aspiration_categories,
  public.staff_members
to authenticated;

grant usage, select on all sequences in schema public to authenticated;

grant execute on function public.has_role(public.staff_role[]) to authenticated;