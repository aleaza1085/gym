create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.user_state (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  kdf_salt text not null,
  kdf_iter integer not null,
  iv text not null,
  ct text not null,
  u bigint not null,
  updated_at timestamptz not null default now(),
  constraint user_state_salt_fmt check (kdf_salt ~ '^[A-Za-z0-9+/]{22}==$'),
  constraint user_state_iv_fmt check (iv ~ '^[A-Za-z0-9+/]{16}$'),
  constraint user_state_iter_rng check (kdf_iter between 100000 and 10000000),
  constraint user_state_ct_size check (octet_length(ct) between 16 and 3000000),
  constraint user_state_u_rng check (u >= 0)
);

create or replace function private.touch_user_state()
returns trigger language plpgsql security invoker set search_path = ''
as $$
begin
  new.updated_at := now();
  new.user_id := old.user_id;
  return new;
end;
$$;

create trigger user_state_touch before update on public.user_state
for each row execute function private.touch_user_state();

alter table public.user_state enable row level security;
alter table public.user_state force row level security;

revoke all on public.user_state from public, anon, authenticated;
grant select, insert, update, delete on public.user_state to authenticated;

create policy user_state_select_own on public.user_state for select to authenticated using ((select auth.uid()) = user_id);
create policy user_state_insert_own on public.user_state for insert to authenticated with check ((select auth.uid()) = user_id);
create policy user_state_update_own on public.user_state for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy user_state_delete_own on public.user_state for delete to authenticated using ((select auth.uid()) = user_id);

create table private.signup_log (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  at timestamptz not null default now()
);
create index signup_log_ip_at_idx on private.signup_log (ip_hash, at);
create index signup_log_at_idx on private.signup_log (at);
alter table private.signup_log enable row level security;
alter table private.signup_log force row level security;

create or replace function public.registro_permitido(p_ip text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare por_ip integer; total integer;
begin
  delete from private.signup_log where at < now() - interval '2 days';
  select count(*) into por_ip from private.signup_log where ip_hash = p_ip and at > now() - interval '1 hour';
  select count(*) into total from private.signup_log where at > now() - interval '1 day';
  if por_ip >= 5 or total >= 200 then return false; end if;
  insert into private.signup_log (ip_hash) values (p_ip);
  return true;
end;
$$;

revoke all on function public.registro_permitido(text) from public, anon, authenticated;
grant execute on function public.registro_permitido(text) to service_role;
