-- Run this in Supabase SQL Editor.
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  slug text not null unique,
  description text default '',
  template text not null default 'dark' check (template in ('dark','parchment','industrial')),
  status text not null default 'In progress',
  cover_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.miniatures (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.collections(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text default '',
  painting_notes text default '',
  status text not null default 'Painted',
  cover_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  miniature_id uuid not null references public.miniatures(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  image_url text not null,
  caption text default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.collections enable row level security;
alter table public.miniatures enable row level security;
alter table public.photos enable row level security;

create policy "Public can read published collections" on public.collections for select using (published = true or auth.uid() = owner_id);
create policy "Owner manages collections" on public.collections for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Public can read miniatures in published collections" on public.miniatures for select using (
  auth.uid() = owner_id or exists (select 1 from public.collections c where c.id = collection_id and c.published = true)
);
create policy "Owner manages miniatures" on public.miniatures for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Public can read photos in published collections" on public.photos for select using (
  auth.uid() = owner_id or exists (
    select 1 from public.miniatures m join public.collections c on c.id = m.collection_id
    where m.id = miniature_id and c.published = true
  )
);
create policy "Owner manages photos" on public.photos for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);


-- Photographs are stored in Cloudflare R2; the photos table stores their public URLs.
