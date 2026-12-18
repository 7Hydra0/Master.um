create type user_role as enum ('member', 'moderator', 'admin');
create type report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-zA-Z0-9_]{3,20}$'),
  display_name text not null,
  avatar_url text,
  bio text,
  role user_role not null default 'member',
  banned boolean not null default false,
  created_at timestamptz not null default now()
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  image_url text,
  created_at timestamptz not null default now()
);

create table post_likes (
  post_id uuid not null references posts(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  primary key (post_id, user_id)
);

create table conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table conversation_members (
  conversation_id uuid not null references conversations(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  primary key (conversation_id, user_id)
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  sender_id uuid not null references profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references profiles(id) on delete cascade,
  post_id uuid references posts(id) on delete set null,
  reason text not null,
  status report_status not null default 'open',
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;
alter table posts enable row level security;
alter table post_likes enable row level security;
alter table conversations enable row level security;
alter table conversation_members enable row level security;
alter table messages enable row level security;
alter table reports enable row level security;

create policy "profiles public read" on profiles for select using (true);
create policy "profiles update own" on profiles for update using (auth.uid() = id);
create policy "posts public read" on posts for select using (true);
create policy "posts insert own" on posts for insert with check (auth.uid() = author_id);
create policy "posts delete own" on posts for delete using (auth.uid() = author_id);
create policy "likes read" on post_likes for select using (true);
create policy "likes own write" on post_likes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "conversation members read" on conversation_members for select using (
  exists (select 1 from conversation_members cm where cm.conversation_id = conversation_members.conversation_id and cm.user_id = auth.uid())
);
create policy "messages conversation read" on messages for select using (
  exists (select 1 from conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid())
);
create policy "messages send" on messages for insert with check (
  auth.uid() = sender_id and exists (select 1 from conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = auth.uid())
);
create policy "reports insert" on reports for insert with check (auth.uid() = reporter_id);

create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name)
  values (new.id, 'user_' || substr(new.id::text, 1, 8), coalesce(new.raw_user_meta_data->>'display_name', 'Novo usuário'));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute procedure handle_new_user();

insert into storage.buckets (id, name, public) values ('post-images', 'post-images', true)
on conflict (id) do nothing;

create policy "post images public read" on storage.objects for select using (bucket_id = 'post-images');
create policy "post images authenticated upload" on storage.objects for insert to authenticated with check (bucket_id = 'post-images');
