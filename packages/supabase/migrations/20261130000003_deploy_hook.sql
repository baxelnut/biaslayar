create extension if not exists pg_net;
create extension if not exists pg_cron;

create table public.deploy_state (
  id boolean primary key default true check (id),
  pending boolean not null default false,
  last_fired_at timestamptz not null default now()
);

insert into public.deploy_state (id) values (true);

alter table public.deploy_state enable row level security;
revoke all on public.deploy_state from anon, authenticated;

create or replace function public.mark_deploy_pending()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.deploy_state set pending = true where id;
  return null;
end;
$$;

create trigger news_deploy_insert after insert on public.news
  for each row when (new.status = 'published') execute function public.mark_deploy_pending();
create trigger news_deploy_update after update on public.news
  for each row when (old.status = 'published' or new.status = 'published') execute function public.mark_deploy_pending();
create trigger news_deploy_delete after delete on public.news
  for each row when (old.status = 'published') execute function public.mark_deploy_pending();

create or replace function public.fire_deploy_hook()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_url text;
  v_due boolean;
begin
  select
    s.pending
    or exists (
      select 1
      from public.news n
      where n.status = 'published'
        and n.published_at > s.last_fired_at
        and n.published_at <= now()
    )
  into v_due
  from public.deploy_state s
  where s.id;

  if not coalesce(v_due, false) then
    return;
  end if;

  select decrypted_secret into v_url
  from vault.decrypted_secrets
  where name = 'vercel_deploy_hook'
  limit 1;

  if v_url is null then
    return;
  end if;

  perform net.http_post(url := v_url, body := '{}'::jsonb);

  update public.deploy_state set pending = false, last_fired_at = now() where id;
end;
$$;

revoke all on function public.mark_deploy_pending() from public, anon, authenticated;
revoke all on function public.fire_deploy_hook() from public, anon, authenticated;

select cron.schedule('fire-deploy-hook', '*/5 * * * *', 'select public.fire_deploy_hook()');