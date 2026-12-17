-- Da Empathora website form entries.
-- The website calls only public.da_empathora_submit() with the publishable (anon) key.
-- The anon role cannot read, update or delete the table.

create table if not exists public.da_empathora_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form text not null check (form in ('contact','event_signup','subscribe','attend','volunteer','partner','give_interest')),
  name text check (char_length(name) <= 120),
  email text not null check (char_length(email) <= 254),
  reason text check (char_length(reason) <= 60),
  message text check (char_length(message) <= 5000),
  source_path text check (char_length(source_path) <= 200),
  ip_hash text not null,
  user_agent text check (char_length(user_agent) <= 300)
);

comment on table public.da_empathora_submissions is 'Form entries from www.daempathora.org (Da Empathora Inc.). Written only through da_empathora_submit().';

alter table public.da_empathora_submissions enable row level security;
revoke all on table public.da_empathora_submissions from anon, authenticated;

create index if not exists da_empathora_submissions_ip_time on public.da_empathora_submissions (ip_hash, created_at);
create index if not exists da_empathora_submissions_form_time on public.da_empathora_submissions (form, created_at);

create or replace function public.da_empathora_submit(
  p_form text,
  p_name text,
  p_email text,
  p_reason text,
  p_message text,
  p_source_path text,
  p_ip_hash text,
  p_user_agent text
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.da_empathora_submissions
      where ip_hash = p_ip_hash and created_at > now() - interval '10 minutes') >= 5 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  -- List signups: one row per email per form.
  if p_form <> 'contact' and exists (
    select 1 from public.da_empathora_submissions
    where form = p_form and lower(email) = lower(p_email)
  ) then
    return;
  end if;

  insert into public.da_empathora_submissions (form, name, email, reason, message, source_path, ip_hash, user_agent)
  values (p_form, nullif(p_name, ''), p_email, nullif(p_reason, ''), nullif(p_message, ''),
          nullif(p_source_path, ''), p_ip_hash, nullif(p_user_agent, ''));
end;
$$;

revoke all on function public.da_empathora_submit(text, text, text, text, text, text, text, text) from public;
grant execute on function public.da_empathora_submit(text, text, text, text, text, text, text, text) to anon;
