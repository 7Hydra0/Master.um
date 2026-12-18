begin;

create or replace function public.is_not_banned(target_user uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = target_user and banned = false
  );
$$;

create or replace function public.is_moderator(target_user uuid default auth.uid())
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = target_user and role in ('moderator', 'admin') and banned = false
  );
$$;

create or replace function public.member_of(target_conversation uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.conversation_members
    where conversation_id = target_conversation and user_id = auth.uid()
  );
$$;

revoke update on public.profiles from authenticated;
grant update (display_name, avatar_url, bio) on public.profiles to authenticated;

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "posts insert own" on public.posts;
create policy "posts insert own" on public.posts
  for insert to authenticated
  with check (
    auth.uid() = author_id
    and public.is_not_banned(auth.uid())
  );

drop policy if exists "posts delete own" on public.posts;
create policy "posts delete own" on public.posts
  for delete to authenticated
  using (auth.uid() = author_id);

drop policy if exists "conversation members read" on public.conversation_members;
create policy "conversation members read" on public.conversation_members
  for select to authenticated
  using (public.member_of(conversation_id));

drop policy if exists "messages conversation read" on public.messages;
create policy "messages conversation read" on public.messages
  for select to authenticated
  using (public.member_of(conversation_id));

drop policy if exists "messages send" on public.messages;
create policy "messages send" on public.messages
  for insert to authenticated
  with check (
    auth.uid() = sender_id
    and public.is_not_banned(auth.uid())
    and public.member_of(conversation_id)
  );

drop policy if exists "conversations member read" on public.conversations;
create policy "conversations member read" on public.conversations
  for select to authenticated
  using (public.member_of(id));

create or replace function public.create_conversation(other_user uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  conversation uuid;
begin
  if auth.uid() is null or auth.uid() = other_user then
    raise exception 'invalid conversation participants';
  end if;
  if not public.is_not_banned(auth.uid()) or not public.is_not_banned(other_user) then
    raise exception 'participant unavailable';
  end if;

  insert into public.conversations default values returning id into conversation;
  insert into public.conversation_members(conversation_id, user_id)
  values (conversation, auth.uid()), (conversation, other_user);
  return conversation;
end;
$$;

revoke all on function public.create_conversation(uuid) from public;
grant execute on function public.create_conversation(uuid) to authenticated;

drop policy if exists "reports moderator read" on public.reports;
create policy "reports moderator read" on public.reports
  for select to authenticated
  using (public.is_moderator(auth.uid()));

drop policy if exists "reports moderator update" on public.reports;
create policy "reports moderator update" on public.reports
  for update to authenticated
  using (public.is_moderator(auth.uid()))
  with check (public.is_moderator(auth.uid()));

commit;
