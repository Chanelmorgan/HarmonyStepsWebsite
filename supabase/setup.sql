-- Run this once from Supabase Dashboard > SQL Editor > New query.
-- Public visitors can read event/photo metadata. Only user IDs listed in
-- public.admin_users can add, update, or remove it.

create schema if not exists private;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  event_time text not null default '',
  location text not null default '',
  description text not null default '',
  link text,
  image_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image_path text not null unique,
  alt_text text not null default '',
  created_at timestamptz not null default now()
);

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;
grant select on public.admin_users to authenticated;
grant select on public.events, public.gallery_photos to anon, authenticated;
grant insert, update, delete on public.events, public.gallery_photos to authenticated;

alter table public.admin_users enable row level security;
alter table public.events enable row level security;
alter table public.gallery_photos enable row level security;

drop policy if exists "Admin can read own admin record" on public.admin_users;
create policy "Admin can read own admin record"
on public.admin_users for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists "Anyone can view events" on public.events;
create policy "Anyone can view events"
on public.events for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage events" on public.events;
create policy "Admins can manage events"
on public.events for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

drop policy if exists "Anyone can view gallery photos" on public.gallery_photos;
create policy "Anyone can view gallery photos"
on public.gallery_photos for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage gallery photos" on public.gallery_photos;
create policy "Admins can manage gallery photos"
on public.gallery_photos for all to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'studio-photos',
  'studio-photos',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins can manage studio photos" on storage.objects;
create policy "Admins can manage studio photos"
on storage.objects for all to authenticated
using (
  bucket_id = 'studio-photos'
  and (select private.is_admin())
)
with check (
  bucket_id = 'studio-photos'
  and (select private.is_admin())
);

-- Preserve the existing gallery photos as public files on the website.
-- New uploads from /admin will be stored in the studio-photos bucket.
insert into public.gallery_photos (image_path, alt_text) values
  ('/IMG_0403.JPG', 'Image 2'),
  ('/IMG_0402.JPG', 'Image 3'),
  ('/IMG_0401.JPG', 'Image 4'),
  ('/IMG_0400.JPG', 'Image 5'),
  ('/IMG_0399.JPG', 'Image 6'),
  ('/IMG_0398.JPG', 'Image 7'),
  ('/IMG_0397.JPG', 'Image 8'),
  ('/IMG_0396.JPG', 'Image 9'),
  ('/IMG_0395.JPG', 'Image 10'),
  ('/IMG_0393.JPG', 'Image 11'),
  ('/bbf0d3f2-1743-49ed-8b29-8b6bc8b8635a-1500w.jpg', 'Image 13'),
  ('/2209e84d-a845-4f6b-871d-aec16fbed8fc-1500w.jpg', 'Image 14'),
  ('/468a92ef-3fe8-4bd0-90fa-60332fd5cca4-1500w.jpg', 'Image 15'),
  ('/62cbcb29-c9d9-4f2c-8ceb-a783e5c0eec1-1500w.jpg', 'Image 16'),
  ('/34f243ad-df9d-4bf1-a485-f33a5e09273b-1500w.jpg', 'Image 17'),
  ('/31cb33ed-0712-40b2-a01b-aea3ee7b091c-1500w.jpg', 'Image 18'),
  ('/0a498656-76ad-4e6b-862f-d5533d04a9f3-1500w.jpg', 'Image 19'),
  ('/image.png', 'Image 19'),
  ('/s1.JPG', 'Image 20'),
  ('/s2.JPG', 'Image 21'),
  ('/s3.JPG', 'Image 22'),
  ('/s4.JPG', 'Image 23'),
  ('/s5.JPG', 'Image 24'),
  ('/s6.JPG', 'Image 25'),
  ('/s7.JPG', 'Image 26'),
  ('/s8.JPG', 'Image 27'),
  ('/s9.JPG', 'Image 28'),
  ('/s10.JPG', 'Image 29'),
  ('/s11.JPG', 'Image 30'),
  ('/s12.JPG', 'Image 31'),
  ('/s13.JPG', 'Image 32'),
  ('/s14.JPG', 'Image 33'),
  ('/s15.png', 'Image 34'),
  ('/s16.png', 'Image 35'),
  ('/s17.JPG', 'Image 36'),
  ('/s18.JPG', 'Image 37'),
  ('/new_1.JPG', 'Image 38'),
  ('/new_2.JPG', 'Image 39'),
  ('/new_3.JPG', 'Image 40'),
  ('/new_5.JPG', 'Image 42'),
  ('/new_6.JPG', 'Image 43'),
  ('/new_7.JPG', 'Image 44'),
  ('/new_8.JPG', 'Image 45'),
  ('/new_9.JPG', 'Image 46'),
  ('/new_10.JPG', 'Image 47'),
  ('/new_11.JPG', 'Image 48'),
  ('/new_12.JPG', 'Image 49'),
  ('/new_13.JPG', 'Image 50'),
  ('/new_14.JPG', 'Image 51'),
  ('/new_15.png', 'Image 52'),
  ('/new_16.JPG', 'Image 53')
on conflict (image_path) do nothing;
