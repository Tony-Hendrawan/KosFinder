-- KosFinder Supabase Schema + Row-Level Security (RLS)
-- Generated following Supabase Postgres Best Practices

-- 1. Profiles (extends auth.users with role & profile details)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text,
  role text not null default 'pencari' check (role in ('pencari', 'pemilik')),
  is_verified boolean not null default false,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Automatically create a profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'pencari');
  if requested_role not in ('pencari', 'pemilik') then
    requested_role := 'pencari';
  end if;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(coalesce(new.email, ''), '@', 1)),
    coalesce(new.email, ''),
    requested_role
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- 2. Kos (Boarding Houses owned by 'pemilik')
create table if not exists public.kos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  address text not null,
  price integer not null check (price >= 0),
  type text not null check (type in ('Putra', 'Putri', 'Campur')),
  distance_km numeric(4,2) not null default 1.0,
  facilities text[] not null default '{}',
  description text,
  total_rooms integer not null default 1 check (total_rooms > 0),
  available_rooms integer not null default 1 check (available_rooms >= 0),
  status text not null default 'Tersedia' check (status in ('Tersedia', 'Terbatas', 'Penuh')),
  rating numeric(2,1) not null default 4.8,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_kos_owner_id on public.kos(owner_id);
create index if not exists idx_kos_status on public.kos(status);
create index if not exists idx_kos_price on public.kos(price);

alter table public.kos enable row level security;

create policy "Kos listings are publicly readable"
  on public.kos for select
  to anon, authenticated
  using (true);

create policy "Pemilik can insert own kos"
  on public.kos for insert
  to authenticated
  with check (
    (select auth.uid()) = owner_id
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'pemilik'
    )
  );

create policy "Pemilik can update own kos"
  on public.kos for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create policy "Pemilik can delete own kos"
  on public.kos for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

-- 3. Favorites
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kos_id uuid not null references public.kos(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, kos_id)
);

create index if not exists idx_favorites_user_id on public.favorites(user_id);
create index if not exists idx_favorites_kos_id on public.favorites(kos_id);

alter table public.favorites enable row level security;

create policy "Users can view own favorites"
  on public.favorites for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add own favorites"
  on public.favorites for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can remove own favorites"
  on public.favorites for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 4. Bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  transaction_code text not null unique,
  kos_id uuid not null references public.kos(id) on delete cascade,
  seeker_id uuid not null references public.profiles(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  check_in_date date not null,
  duration_months integer not null default 1 check (duration_months > 0),
  guest_name text not null,
  guest_phone text not null,
  notes text,
  payment_type text not null check (payment_type in ('dp', 'full')),
  payment_method text not null,
  amount_paid integer not null check (amount_paid >= 0),
  status text not null default 'Menunggu' check (status in ('Menunggu', 'Diterima', 'Ditolak', 'Dibatalkan')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bookings_seeker_id on public.bookings(seeker_id);
create index if not exists idx_bookings_owner_id on public.bookings(owner_id);
create index if not exists idx_bookings_kos_id on public.bookings(kos_id);
create index if not exists idx_bookings_status on public.bookings(status);

alter table public.bookings enable row level security;

create policy "Seekers and owners can view their bookings"
  on public.bookings for select
  to authenticated
  using (
    (select auth.uid()) = seeker_id
    or (select auth.uid()) = owner_id
  );

create policy "Seekers can create bookings"
  on public.bookings for insert
  to authenticated
  with check ((select auth.uid()) = seeker_id);

create policy "Owners can update booking status for their kos"
  on public.bookings for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

-- 5. Messages (Chat between Pencari Kos and Pemilik Kos)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  kos_id uuid references public.kos(id) on delete set null,
  content text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_messages_sender_receiver on public.messages(sender_id, receiver_id, created_at desc);
create index if not exists idx_messages_receiver_unread on public.messages(receiver_id, is_read);
create index if not exists idx_messages_kos_id on public.messages(kos_id);

alter table public.messages enable row level security;

create policy "Users can view their own messages"
  on public.messages for select
  to authenticated
  using (
    (select auth.uid()) = sender_id
    or (select auth.uid()) = receiver_id
  );

create policy "Users can send messages as themselves"
  on public.messages for insert
  to authenticated
  with check ((select auth.uid()) = sender_id);

create policy "Receivers can mark messages as read"
  on public.messages for update
  to authenticated
  using ((select auth.uid()) = receiver_id)
  with check ((select auth.uid()) = receiver_id);

-- 6. Notifications
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  category text not null default 'Pemesanan',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_user_id on public.notifications(user_id, created_at desc);

alter table public.notifications enable row level security;

create policy "Users can view own notifications"
  on public.notifications for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Authenticated users can insert notifications"
  on public.notifications for insert
  to authenticated
  with check (true);

create policy "Users can mark own notifications read"
  on public.notifications for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
