do $$
declare
  policy_record record;
begin
  if to_regclass('storage.objects') is not null then
    execute 'alter table storage.objects enable row level security';
    execute 'revoke all on table storage.objects from anon, authenticated';

    for policy_record in
      select policyname from pg_policies where schemaname = 'storage' and tablename = 'objects'
    loop
      execute format('drop policy %I on storage.objects', policy_record.policyname);
    end loop;
  end if;

  if to_regclass('storage.buckets') is not null then
    execute 'alter table storage.buckets enable row level security';
    execute 'revoke all on table storage.buckets from anon, authenticated';

    for policy_record in
      select policyname from pg_policies where schemaname = 'storage' and tablename = 'buckets'
    loop
      execute format('drop policy %I on storage.buckets', policy_record.policyname);
    end loop;

    if exists (
      select 1
      from information_schema.columns
      where table_schema = 'storage' and table_name = 'buckets' and column_name = 'public'
    ) then
      execute 'update storage.buckets set public = false where public is true';
    end if;
  end if;

  if exists (select 1 from pg_namespace where nspname = 'storage') then
    execute 'revoke usage on schema storage from anon, authenticated';
  end if;
end $$;
