-- ============================================
-- Mediate - Couples Communication App
-- Supabase Database Schema
-- ============================================
-- Run this in your Supabase SQL editor to set up the database.

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- Extends Supabase auth.users with app-specific data
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  display_name text not null,
  partner_id uuid references public.profiles(id) on delete set null,
  invite_code text unique not null default encode(gen_random_bytes(6), 'hex'),
  onboarding_complete boolean not null default false,
  avatar_emoji text not null default '😊',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================
-- QUESTIONNAIRE RESPONSES TABLE
-- Stores answers to onboarding and ongoing questions
-- ============================================
create table public.questionnaire_responses (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  question_key text not null,
  question_text text not null,
  answer text not null,
  category text not null default 'general',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, question_key)
);

-- ============================================
-- CHAT MESSAGES TABLE
-- Stores AI conversation history per user
-- ============================================
create table public.chat_messages (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

-- ============================================
-- PARTNER REQUESTS TABLE
-- Manages partner linking invitations
-- ============================================
create table public.partner_requests (
  id uuid default gen_random_uuid() primary key,
  from_user_id uuid references public.profiles(id) on delete cascade not null,
  to_user_id uuid references public.profiles(id) on delete cascade not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  unique(from_user_id, to_user_id)
);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.questionnaire_responses enable row level security;
alter table public.chat_messages enable row level security;
alter table public.partner_requests enable row level security;

-- PROFILES policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can view partner profile"
  on public.profiles for select
  using (id = (select partner_id from public.profiles where id = auth.uid()));

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Allow lookup by invite code (for partner linking)
create policy "Users can find profiles by invite code"
  on public.profiles for select
  using (true);

-- QUESTIONNAIRE RESPONSES policies
create policy "Users can view own responses"
  on public.questionnaire_responses for select
  using (auth.uid() = user_id);

create policy "Users can view partner responses"
  on public.questionnaire_responses for select
  using (
    user_id = (select partner_id from public.profiles where id = auth.uid())
  );

create policy "Users can insert own responses"
  on public.questionnaire_responses for insert
  with check (auth.uid() = user_id);

create policy "Users can update own responses"
  on public.questionnaire_responses for update
  using (auth.uid() = user_id);

-- CHAT MESSAGES policies
create policy "Users can view own messages"
  on public.chat_messages for select
  using (auth.uid() = user_id);

create policy "Users can insert own messages"
  on public.chat_messages for insert
  with check (auth.uid() = user_id);

-- PARTNER REQUESTS policies
create policy "Users can view own requests"
  on public.partner_requests for select
  using (auth.uid() = from_user_id or auth.uid() = to_user_id);

create policy "Users can create requests"
  on public.partner_requests for insert
  with check (auth.uid() = from_user_id);

create policy "Users can update requests sent to them"
  on public.partner_requests for update
  using (auth.uid() = to_user_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Auto-update updated_at timestamp
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at();

create trigger questionnaire_responses_updated_at
  before update on public.questionnaire_responses
  for each row execute function public.update_updated_at();

-- Function to accept a partner request and link both profiles
create or replace function public.accept_partner_request(request_id uuid)
returns void as $$
declare
  req record;
begin
  select * into req from public.partner_requests where id = request_id and to_user_id = auth.uid();

  if not found then
    raise exception 'Request not found or not authorized';
  end if;

  -- Update request status
  update public.partner_requests set status = 'accepted' where id = request_id;

  -- Link both profiles
  update public.profiles set partner_id = req.from_user_id where id = req.to_user_id;
  update public.profiles set partner_id = req.to_user_id where id = req.from_user_id;
end;
$$ language plpgsql security definer;
