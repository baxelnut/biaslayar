create type public.aspiration_status as enum ('diterima', 'diteruskan', 'ditindaklanjuti', 'selesai');

create table public.regencies (
  id smallint generated always as identity primary key,
  name text not null unique,
  sort_order smallint not null default 0
);

create table public.aspiration_categories (
  id smallint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique check (char_length(name) between 2 and 80),
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table public.aspirations (
  id uuid primary key default gen_random_uuid(),
  tracking_code text not null unique,
  name text not null check (char_length(name) between 2 and 120),
  contact text check (char_length(contact) <= 120),
  regency_id smallint not null references public.regencies (id),
  category_id smallint not null references public.aspiration_categories (id),
  message text not null check (char_length(message) between 20 and 3000),
  status public.aspiration_status not null default 'diterima',
  consent_given boolean not null check (consent_given),
  consent_version text not null,
  consent_at timestamptz not null default now(),
  client_key text not null,
  message_hash text not null,
  created_at timestamptz not null default now(),
  status_updated_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index aspirations_status_idx on public.aspirations (status);
create index aspirations_regency_idx on public.aspirations (regency_id);
create index aspirations_category_idx on public.aspirations (category_id);
create index aspirations_created_idx on public.aspirations (created_at desc);
create index aspirations_client_idx on public.aspirations (client_key, created_at desc);
create index aspirations_hash_idx on public.aspirations (message_hash, client_key);

create table public.aspiration_status_history (
  id bigint generated always as identity primary key,
  aspiration_id uuid not null references public.aspirations (id) on delete cascade,
  from_status public.aspiration_status,
  to_status public.aspiration_status not null,
  note text check (char_length(note) <= 2000),
  changed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index aspiration_history_idx on public.aspiration_status_history (aspiration_id, created_at);

create table public.aspiration_notes (
  id uuid primary key default gen_random_uuid(),
  aspiration_id uuid not null references public.aspirations (id) on delete cascade,
  note text not null check (char_length(note) between 1 and 2000),
  author_id uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index aspiration_notes_idx on public.aspiration_notes (aspiration_id, created_at);

create trigger aspirations_updated_at before update on public.aspirations
  for each row execute function public.set_updated_at();

alter table public.regencies enable row level security;
alter table public.aspiration_categories enable row level security;
alter table public.aspirations enable row level security;
alter table public.aspiration_status_history enable row level security;
alter table public.aspiration_notes enable row level security;

create policy regencies_public_read
  on public.regencies for select to anon, authenticated using (true);
create policy regencies_admin_write
  on public.regencies for all to authenticated
  using (public.has_role(array['admin']::public.staff_role[]))
  with check (public.has_role(array['admin']::public.staff_role[]));

create policy aspiration_categories_public_read
  on public.aspiration_categories for select to anon, authenticated using (is_active);
create policy aspiration_categories_admin_all
  on public.aspiration_categories for all to authenticated
  using (public.has_role(array['admin']::public.staff_role[]))
  with check (public.has_role(array['admin']::public.staff_role[]));

create policy aspirations_staff_select
  on public.aspirations for select to authenticated
  using (public.has_role(array['aspirasi']::public.staff_role[]));
create policy aspirations_admin_delete
  on public.aspirations for delete to authenticated
  using (public.has_role(array['admin']::public.staff_role[]));

create policy aspiration_history_staff_select
  on public.aspiration_status_history for select to authenticated
  using (public.has_role(array['aspirasi']::public.staff_role[]));

create policy aspiration_notes_staff_select
  on public.aspiration_notes for select to authenticated
  using (public.has_role(array['aspirasi']::public.staff_role[]));
create policy aspiration_notes_staff_insert
  on public.aspiration_notes for insert to authenticated
  with check (
    public.has_role(array['aspirasi']::public.staff_role[])
    and author_id = (select auth.uid())
  );

revoke all on public.aspirations from anon, authenticated;
grant select, delete on public.aspirations to authenticated;

revoke all on public.aspiration_status_history from anon, authenticated;
grant select on public.aspiration_status_history to authenticated;

revoke all on public.aspiration_notes from anon, authenticated;
grant select, insert on public.aspiration_notes to authenticated;

create or replace function public.submit_aspiration(
  p_name text,
  p_regency_id smallint,
  p_category_id smallint,
  p_message text,
  p_consent boolean,
  p_consent_version text,
  p_contact text default null,
  p_website text default null,
  p_client_key text default null
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := btrim(coalesce(p_name, ''));
  v_message text := btrim(coalesce(p_message, ''));
  v_contact text := nullif(btrim(coalesce(p_contact, '')), '');
  v_version text := btrim(coalesce(p_consent_version, ''));
  v_ip text;
  v_key text;
  v_hash text;
  v_code text;
  v_id uuid;
  v_try int := 0;
begin
  if btrim(coalesce(p_website, '')) <> '' then
    return 'ASP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
  end if;

  if p_consent is not true or v_version = '' then
    raise exception 'consent_required';
  end if;
  if char_length(v_name) not between 2 and 120 then
    raise exception 'invalid_name';
  end if;
  if char_length(v_message) not between 20 and 3000 then
    raise exception 'invalid_message';
  end if;
  if v_contact is not null and char_length(v_contact) > 120 then
    raise exception 'invalid_contact';
  end if;
  if not exists (select 1 from public.regencies where id = p_regency_id) then
    raise exception 'invalid_region';
  end if;
  if not exists (select 1 from public.aspiration_categories where id = p_category_id and is_active) then
    raise exception 'invalid_category';
  end if;

  v_ip := coalesce(
    nullif(
      btrim(split_part(coalesce((nullif(current_setting('request.headers', true), '')::json) ->> 'x-forwarded-for', ''), ',', 1)),
      ''
    ),
    'unknown'
  );
  if auth.role() = 'service_role' and p_client_key is not null then
    v_ip := p_client_key;
  end if;

  v_key := encode(sha256(convert_to(v_ip || ':' || coalesce(current_setting('app.ip_salt', true), ''), 'utf8')), 'hex');
  v_hash := encode(sha256(convert_to(lower(regexp_replace(v_message, '\s+', ' ', 'g')), 'utf8')), 'hex');

  select a.tracking_code into v_code
  from public.aspirations a
  where a.message_hash = v_hash
    and a.client_key = v_key
    and a.created_at > now() - interval '24 hours'
  limit 1;

  if v_code is not null then
    return v_code;
  end if;

  if (select count(*) from public.aspirations a where a.client_key = v_key and a.created_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.aspirations a where a.client_key = v_key and a.created_at > now() - interval '1 day') >= 10 then
    raise exception 'rate_limited';
  end if;

  loop
    v_code := 'ASP-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));
    begin
      insert into public.aspirations (
        tracking_code, name, contact, regency_id, category_id, message,
        consent_given, consent_version, client_key, message_hash
      )
      values (
        v_code, v_name, v_contact, p_regency_id, p_category_id, v_message,
        true, v_version, v_key, v_hash
      )
      returning id into v_id;
      exit;
    exception when unique_violation then
      v_try := v_try + 1;
      if v_try >= 5 then
        raise;
      end if;
    end;
  end loop;

  insert into public.aspiration_status_history (aspiration_id, from_status, to_status)
  values (v_id, null, 'diterima');

  return v_code;
end;
$$;

create or replace function public.set_aspiration_status(
  p_id uuid,
  p_status public.aspiration_status,
  p_note text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_prev public.aspiration_status;
begin
  if not public.has_role(array['aspirasi']::public.staff_role[]) then
    raise exception 'forbidden';
  end if;

  select a.status into v_prev from public.aspirations a where a.id = p_id for update;
  if not found then
    raise exception 'not_found';
  end if;
  if v_prev = p_status then
    return;
  end if;

  update public.aspirations
  set status = p_status, status_updated_at = now()
  where id = p_id;

  insert into public.aspiration_status_history (aspiration_id, from_status, to_status, note, changed_by)
  values (p_id, v_prev, p_status, nullif(btrim(coalesce(p_note, '')), ''), (select auth.uid()));
end;
$$;

create or replace function public.track_aspiration(p_code text)
returns table (
  tracking_code text,
  regency_name text,
  category_name text,
  status public.aspiration_status,
  created_at timestamptz,
  status_updated_at timestamptz,
  timeline jsonb
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    a.tracking_code,
    r.name,
    c.name,
    a.status,
    a.created_at,
    a.status_updated_at,
    coalesce(
      (
        select jsonb_agg(jsonb_build_object('status', h.to_status, 'at', h.created_at) order by h.created_at)
        from public.aspiration_status_history h
        where h.aspiration_id = a.id
      ),
      '[]'::jsonb
    )
  from public.aspirations a
  join public.regencies r on r.id = a.regency_id
  join public.aspiration_categories c on c.id = a.category_id
  where a.tracking_code = upper(btrim(p_code))
  limit 1;
$$;

create or replace function public.aspiration_stats()
returns table (status public.aspiration_status, total bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select s.status, count(a.id)
  from unnest(enum_range(null::public.aspiration_status)) as s(status)
  left join public.aspirations a on a.status = s.status
  group by s.status
  order by s.status;
$$;

revoke all on function public.submit_aspiration(text, smallint, smallint, text, boolean, text, text, text, text) from public;
revoke all on function public.set_aspiration_status(uuid, public.aspiration_status, text) from public;
revoke all on function public.track_aspiration(text) from public;
revoke all on function public.aspiration_stats() from public;

grant execute on function public.submit_aspiration(text, smallint, smallint, text, boolean, text, text, text, text)
  to anon, authenticated, service_role;
grant execute on function public.set_aspiration_status(uuid, public.aspiration_status, text)
  to authenticated;
grant execute on function public.track_aspiration(text) to anon, authenticated;
grant execute on function public.aspiration_stats() to anon, authenticated;