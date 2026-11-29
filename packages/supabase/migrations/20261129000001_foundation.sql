create type public.staff_role as enum ('admin', 'editor', 'aspirasi');

create table public.staff_members (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  role public.staff_role not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create or replace function public.set_published_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

create trigger staff_members_updated_at
  before update on public.staff_members
  for each row execute function public.set_updated_at();

create or replace function public.has_role(roles public.staff_role[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_members s
    where s.id = (select auth.uid())
      and s.is_active
      and (s.role = 'admin' or s.role = any (roles))
  );
$$;

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid,
  action text not null,
  table_name text not null,
  record_id text,
  created_at timestamptz not null default now()
);

create index audit_log_created_at_idx on public.audit_log (created_at desc);

create or replace function public.log_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v jsonb;
begin
  if tg_op = 'DELETE' then
    v := to_jsonb(old);
  else
    v := to_jsonb(new);
  end if;

  insert into public.audit_log (actor_id, action, table_name, record_id)
  values ((select auth.uid()), tg_op, tg_table_name, coalesce(v ->> 'id', v ->> 'key'));

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

alter table public.staff_members enable row level security;
alter table public.audit_log enable row level security;

create policy staff_members_select
  on public.staff_members for select to authenticated
  using (id = (select auth.uid()) or public.has_role(array['admin']::public.staff_role[]));

create policy staff_members_admin_write
  on public.staff_members for all to authenticated
  using (public.has_role(array['admin']::public.staff_role[]))
  with check (public.has_role(array['admin']::public.staff_role[]));

create policy audit_log_select_admin
  on public.audit_log for select to authenticated
  using (public.has_role(array['admin']::public.staff_role[]));

revoke all on public.audit_log from anon, authenticated;
grant select on public.audit_log to authenticated;