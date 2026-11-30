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

  v_ip := nullif(btrim(coalesce(p_client_key, '')), '');
  if v_ip is null then
    v_ip := coalesce(
      nullif(
        btrim(split_part(coalesce((nullif(current_setting('request.headers', true), '')::json) ->> 'x-forwarded-for', ''), ',', 1)),
        ''
      ),
      'unknown'
    );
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

revoke execute on function public.submit_aspiration(text, smallint, smallint, text, boolean, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.submit_aspiration(text, smallint, smallint, text, boolean, text, text, text, text)
  to service_role;