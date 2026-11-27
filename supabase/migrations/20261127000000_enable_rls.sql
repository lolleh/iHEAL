create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  phone text unique,
  full_name text,
  role text not null default 'user' check (role in ('user', 'admin', 'provider')),
  district text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null default '',
  body text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.providers (
  id bigint generated always as identity primary key,
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  category text not null,
  district text,
  address text,
  phone text,
  hours text,
  description text,
  latitude double precision,
  longitude double precision,
  is_verified boolean not null default false,
  is_online boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.referrals (
  id bigint generated always as identity primary key,
  reference text not null unique,
  user_id uuid references public.profiles(id) on delete cascade,
  service text not null,
  provider_id bigint references public.providers(id) on delete set null,
  provider_name text,
  status text not null default 'pending',
  preferred_contact text,
  contact_value text not null,
  notes text,
  consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  provider_id bigint not null references public.providers(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_articles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  article_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, article_slug)
);

create table if not exists public.cycle_entries (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  entry_date date not null,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists content_set_updated_at on public.content;
create trigger content_set_updated_at before update on public.content
for each row execute function public.set_updated_at();

drop trigger if exists providers_set_updated_at on public.providers;
create trigger providers_set_updated_at before update on public.providers
for each row execute function public.set_updated_at();

drop trigger if exists referrals_set_updated_at on public.referrals;
create trigger referrals_set_updated_at before update on public.referrals
for each row execute function public.set_updated_at();

drop trigger if exists cycle_entries_set_updated_at on public.cycle_entries;
create trigger cycle_entries_set_updated_at before update on public.cycle_entries
for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, phone, full_name, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'username', ''), split_part(coalesce(new.email, ''), '@', 1), new.id::text),
    nullif(new.raw_user_meta_data ->> 'phone', ''),
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    case
      when coalesce(new.raw_user_meta_data ->> 'role', 'user') in ('user', 'admin', 'provider')
      then coalesce(new.raw_user_meta_data ->> 'role', 'user')
      else 'user'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

grant usage on schema public to anon, authenticated;
grant select on public.content, public.providers to anon;
grant all on public.profiles, public.content, public.providers, public.referrals, public.messages, public.saved_articles, public.cycle_entries to authenticated;
grant all on all tables in schema public to service_role;

alter table public.profiles enable row level security;
alter table public.content enable row level security;
alter table public.providers enable row level security;
alter table public.referrals enable row level security;
alter table public.messages enable row level security;
alter table public.saved_articles enable row level security;
alter table public.cycle_entries enable row level security;

drop policy if exists profiles_select_own_or_admin on public.profiles;
create policy profiles_select_own_or_admin on public.profiles
for select using (id = auth.uid() or public.is_admin());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
for insert with check (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists profiles_admin_all on public.profiles;
create policy profiles_admin_all on public.profiles
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists content_public_read on public.content;
create policy content_public_read on public.content
for select using (status = 'published' or public.is_admin());

drop policy if exists content_admin_all on public.content;
create policy content_admin_all on public.content
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists providers_public_read on public.providers;
create policy providers_public_read on public.providers
for select using (is_verified or public.is_admin());

drop policy if exists providers_admin_all on public.providers;
create policy providers_admin_all on public.providers
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists referrals_select_allowed on public.referrals;
create policy referrals_select_allowed on public.referrals
for select using (
  user_id = auth.uid()
  or public.is_admin()
  or exists (
    select 1 from public.providers p
    where p.id = provider_id and p.owner_id = auth.uid()
  )
);

drop policy if exists referrals_insert_own on public.referrals;
create policy referrals_insert_own on public.referrals
for insert with check (user_id = auth.uid());

drop policy if exists referrals_update_allowed on public.referrals;
create policy referrals_update_allowed on public.referrals
for update using (
  user_id = auth.uid()
  or public.is_admin()
  or exists (
    select 1 from public.providers p
    where p.id = provider_id and p.owner_id = auth.uid()
  )
) with check (
  user_id = auth.uid()
  or public.is_admin()
  or exists (
    select 1 from public.providers p
    where p.id = provider_id and p.owner_id = auth.uid()
  )
);

drop policy if exists messages_select_allowed on public.messages;
create policy messages_select_allowed on public.messages
for select using (
  sender_id = auth.uid()
  or public.is_admin()
  or exists (
    select 1 from public.providers p
    where p.id = provider_id and p.owner_id = auth.uid()
  )
);

drop policy if exists messages_insert_own on public.messages;
create policy messages_insert_own on public.messages
for insert with check (sender_id = auth.uid());

drop policy if exists messages_admin_all on public.messages;
create policy messages_admin_all on public.messages
for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists saved_articles_all_own on public.saved_articles;
create policy saved_articles_all_own on public.saved_articles
for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists cycle_entries_all_own on public.cycle_entries;
create policy cycle_entries_all_own on public.cycle_entries
for all using (user_id = auth.uid()) with check (user_id = auth.uid());
