-- Insaaf database schema — Supabase SQL Editor me poora paste karke Run karo.
-- Security first: har table par Row Level Security ON hai.
-- User sirf apna data dekh/badhal sakta hai, dusre ka nahi (IDOR band).

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null,
  role text not null check (role in ('civilian','lawyer')),
  language text not null default 'hinglish',
  created_at timestamptz not null default now()
);

create table if not exists public.cases (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade,
  client text not null,
  title text not null,
  court text default '',
  next_hearing date,
  status text not null default 'Pending'
    check (status in ('Pending','Hearing','Closed','Urgent')),
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade,
  name text not null,
  tag text default '',
  storage_path text,
  created_at timestamptz not null default now()
);

create table if not exists public.fees (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users(id) on delete cascade,
  client text not null,
  total numeric not null check (total >= 0),
  paid numeric not null default 0 check (paid >= 0),
  created_at timestamptz not null default now()
);

-- Reports: report par aakhri 10 messages owner jaanch ke liye dekhta hai.
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter uuid not null references auth.users(id) on delete cascade,
  messages jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.cases enable row level security;
alter table public.documents enable row level security;
alter table public.fees enable row level security;
alter table public.reports enable row level security;

create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own cases" on public.cases
  for all using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "own documents" on public.documents
  for all using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "own fees" on public.fees
  for all using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "insert own report" on public.reports
  for insert with check (auth.uid() = reporter);
-- Reports padhna sirf app owner (service role) karega, koi user nahi.
