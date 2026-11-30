create policy staff_members_colleagues_select
  on public.staff_members for select to authenticated
  using (public.has_role(array['editor', 'aspirasi']::public.staff_role[]));