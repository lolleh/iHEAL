do $$
declare
  disabled_tables text;
begin
  select string_agg(t.tablename, ', ' order by t.tablename)
  into disabled_tables
  from pg_tables t
  where t.schemaname = 'public'
    and not coalesce(
      (select c.relrowsecurity from pg_class c where c.oid = to_regclass(format('public.%I', t.tablename))),
      false
    );

  if disabled_tables is not null then
    raise exception 'RLS is disabled on public tables: %', disabled_tables;
  end if;

  if to_regclass('storage.buckets') is not null
    and exists (select 1 from storage.buckets where public is true) then
    raise exception 'Public storage buckets are not allowed';
  end if;

  if to_regclass('storage.objects') is not null
    and exists (
      select 1
      from pg_policies
      where schemaname = 'storage'
        and tablename = 'objects'
        and (roles is null or roles && array['anon', 'authenticated']::name[])
    ) then
    raise exception 'Public storage policies are not allowed';
  end if;
end $$;
