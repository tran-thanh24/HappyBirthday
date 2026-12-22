-- Schema Supabase cho website thiệp sinh nhật FOUR OF US
-- Chạy đoạn SQL này trong Supabase Dashboard -> SQL Editor

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  recipient_id text not null default 'all',
  recipient_label text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  department text not null,
  attending boolean not null default true,
  guest_count integer not null default 1,
  note text not null default '',
  created_at timestamptz not null default now()
);

-- Bật Row Level Security (RLS)
alter table public.wishes enable row level security;
alter table public.rsvps enable row level security;

-- Chính sách truy cập công khai cho thiệp mời sự kiện
create policy "Public can read wishes"
  on public.wishes for select
  using (true);

create policy "Public can insert wishes"
  on public.wishes for insert
  with check (char_length(sender_name) >= 2 and char_length(message) >= 6);

create policy "Public can read rsvps"
  on public.rsvps for select
  using (true);

create policy "Public can insert rsvps"
  on public.rsvps for insert
  with check (char_length(full_name) >= 2 and guest_count >= 0 and guest_count <= 10);
