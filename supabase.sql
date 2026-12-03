-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists enquiries (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  phone text,
  website text,
  business text,
  message text not null,
  created_at timestamptz default now()
);
alter table enquiries enable row level security;

-- If you already created the old table, run these instead:
-- alter table enquiries add column if not exists phone text;
-- alter table enquiries add column if not exists website text;
-- alter table enquiries add column if not exists business text;
