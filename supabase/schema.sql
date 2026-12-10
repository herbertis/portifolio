-- Optional Supabase schema for Herbert Ishimura Portfolio Studio
-- Run in Supabase SQL Editor if you want cloud-persisted admin management.

create table if not exists public.portfolio_state (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_state enable row level security;

-- Public read access for published portfolio data
create policy "Public read portfolio_state"
  on public.portfolio_state
  for select
  using (true);

-- Authenticated write access only (pair with Supabase Auth for production admin)
create policy "Authenticated write portfolio_state"
  on public.portfolio_state
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
