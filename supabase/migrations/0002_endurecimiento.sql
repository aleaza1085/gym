-- 0002: endurecimiento tras auditoría

-- 1) Serializa los registros: el límite por IP ya no se puede superar con
--    peticiones simultáneas (antes el "contar y luego insertar" tenía una carrera).
create or replace function public.registro_permitido(p_ip text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare por_ip integer; total integer;
begin
  perform pg_advisory_xact_lock(724390112);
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

-- 2) Política explícita de denegación total para los roles de la API en el
--    registro de altas (ya estaba protegido; esto lo deja a la vista y limpia el aviso del linter).
create policy signup_log_deny_all on private.signup_log
  for all to anon, authenticated
  using (false) with check (false);
