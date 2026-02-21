-- ============================================================
-- BioData Builder — Phase 1 Schema
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. USERS TABLE
create table if not exists public.users (
  id          uuid        primary key references auth.users(id) on delete cascade,
  full_name   text        not null default '',
  credits     integer     not null default 50,
  created_at  timestamptz not null default now()
);

-- 2. ROW LEVEL SECURITY
alter table public.users enable row level security;

create policy "Users can view own row"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own row"
  on public.users for update
  using (auth.uid() = id);

-- 3. AUTO-INSERT TRIGGER (50 credits on signup)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, full_name, credits)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    50
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- Phase 2 Schema — Biodata Profiles
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 4. BIODATA PROFILES TABLE (one per user — enforced by unique constraint)
create table if not exists public.biodata_profiles (
  id              uuid        primary key default gen_random_uuid(),
  user_id         uuid        not null unique references auth.users(id) on delete cascade,
  full_name       text        not null default '',
  dob             date,
  height          text,
  religion        text,
  caste           text,
  education       text,
  occupation      text,
  income          text,
  father_name     text,
  mother_name     text,
  siblings        text,
  contact_number  text,
  address         text,
  about_me        text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- If table already exists, add unique constraint + drop old profile_photo column:
-- alter table public.biodata_profiles add constraint biodata_profiles_user_id_key unique (user_id);
-- alter table public.biodata_profiles drop column if exists profile_photo;

-- 4b. BIODATA PHOTOS TABLE (many photos per biodata)
create table if not exists public.biodata_photos (
  id          uuid        primary key default gen_random_uuid(),
  biodata_id  uuid        not null references public.biodata_profiles(id) on delete cascade,
  url         text        not null,
  is_primary  boolean     not null default false,
  created_at  timestamptz not null default now()
);

alter table public.biodata_photos enable row level security;

create policy "Users can insert own photos"
  on public.biodata_photos for insert
  with check (
    exists (
      select 1 from public.biodata_profiles
      where id = biodata_id and user_id = auth.uid()
    )
  );

create policy "Users can select own photos"
  on public.biodata_photos for select
  using (
    exists (
      select 1 from public.biodata_profiles
      where id = biodata_id and user_id = auth.uid()
    )
  );

create policy "Users can delete own photos"
  on public.biodata_photos for delete
  using (
    exists (
      select 1 from public.biodata_profiles
      where id = biodata_id and user_id = auth.uid()
    )
  );

-- 5. RLS FOR BIODATA PROFILES
alter table public.biodata_profiles enable row level security;

create policy "Users can insert own biodata"
  on public.biodata_profiles for insert
  with check (auth.uid() = user_id);

create policy "Users can select own biodata"
  on public.biodata_profiles for select
  using (auth.uid() = user_id);

create policy "Users can update own biodata"
  on public.biodata_profiles for update
  using (auth.uid() = user_id);

create policy "Users can delete own biodata"
  on public.biodata_profiles for delete
  using (auth.uid() = user_id);

-- 6. AUTO-UPDATE updated_at ON EDIT
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_biodata_profile_updated on public.biodata_profiles;
create trigger on_biodata_profile_updated
  before update on public.biodata_profiles
  for each row execute procedure public.handle_updated_at();

-- ============================================================
-- STORAGE SETUP
-- ============================================================
-- Step 1: Supabase Dashboard → Storage → New bucket
--   Name: biodata-photos  |  Public bucket: ON  |  Save
--
-- Step 2: Run this SQL in SQL Editor to allow uploads

-- Allow authenticated users to upload into their own folder (userId/filename)
create policy "Users can upload own photos"
  on storage.objects for insert
  with check (
    bucket_id = 'biodata-photos'
    and auth.role() = 'authenticated'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow public reads (bucket is public so anyone can view photos)
create policy "Public can read biodata photos"
  on storage.objects for select
  using (bucket_id = 'biodata-photos');

-- Allow users to overwrite/update their own photos
create policy "Users can update own photos"
  on storage.objects for update
  using (
    bucket_id = 'biodata-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow users to delete their own photos
create policy "Users can delete own photos"
  on storage.objects for delete
  using (
    bucket_id = 'biodata-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- ============================================================
-- Phase 3+ tables (run later)
-- ============================================================

-- templates
-- create table if not exists public.templates ( ... );

-- downloads
-- create table if not exists public.downloads ( ... );

-- payments
-- create table if not exists public.payments ( ... );
