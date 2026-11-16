-- Run in Supabase SQL Editor. Keep RLS enabled. The Next.js API uses the service role
-- only on the server, so no public table policies are needed. Never expose that key in a browser.
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 120),
  phone text not null check (char_length(phone) <= 40),
  email text check (email is null or char_length(email) <= 160),
  program text not null check (char_length(program) <= 120),
  message text check (message is null or char_length(message) <= 2000),
  created_at timestamptz not null default now()
);
alter table public.inquiries enable row level security;
-- No anon/authenticated policies are intentionally created. Server-side service-role access
-- bypasses RLS; protect the API with validation and production rate limiting/spam controls.
