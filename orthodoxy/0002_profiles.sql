-- ملفات المستخدمين: اسم وصورة ونبذة. القراءة للجميع (لتظهر بجانب التعليقات)، والكتابة لصاحب الحساب فقط.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 40),
  bio text check (char_length(bio) <= 500),
  -- صورة مصغّرة 256px بصيغة JPEG تُحفظ كنص data URL (لا حاجة لـ Storage)
  avatar_url text check (avatar_url is null or (avatar_url like 'data:image/jpeg;base64,%' and char_length(avatar_url) <= 120000)),
  updated_at timestamptz not null default now()
);
alter table profiles enable row level security;
drop policy if exists "profiles read all" on profiles;
create policy "profiles read all" on profiles for select using (true);
drop policy if exists "profiles insert own" on profiles;
create policy "profiles insert own" on profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles update own" on profiles;
create policy "profiles update own" on profiles for update using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "profiles delete own" on profiles;
create policy "profiles delete own" on profiles for delete using (auth.uid() = id);
