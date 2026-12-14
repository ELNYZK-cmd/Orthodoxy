-- ORTHODOXY — الملفات الشخصية (0002)
-- آمن للتشغيل أكثر من مرة وبعد 0001 أو قبله: يُنشئ الجدول إن لم يوجد، ويضيف الأعمدة الناقصة إن وُجد.
-- القراءة للجميع (لتظهر الصورة والاسم بجانب التعليقات)، والكتابة لصاحب الحساب فقط.

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

alter table profiles add column if not exists display_name text;
alter table profiles add column if not exists bio text;
-- صورة مصغّرة 256px بصيغة JPEG تُحفظ كنص data URL (لا حاجة لـ Storage)
alter table profiles add column if not exists avatar_url text;
alter table profiles add column if not exists updated_at timestamptz not null default now();

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_display_name_len') then
    alter table profiles add constraint profiles_display_name_len check (display_name is null or char_length(display_name) <= 40);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_bio_len') then
    alter table profiles add constraint profiles_bio_len check (bio is null or char_length(bio) <= 500);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'profiles_avatar_fmt') then
    alter table profiles add constraint profiles_avatar_fmt check (
      avatar_url is null or (avatar_url like 'data:image/jpeg;base64,%' and char_length(avatar_url) <= 120000));
  end if;
end $$;

alter table profiles enable row level security;

drop policy if exists "profiles read all" on profiles;
create policy "profiles read all" on profiles for select using (true);

drop policy if exists "profiles insert own" on profiles;
create policy "profiles insert own" on profiles for insert with check (auth.uid() = id);

drop policy if exists "profiles update own" on profiles;
create policy "profiles update own" on profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles delete own" on profiles;
create policy "profiles delete own" on profiles for delete using (auth.uid() = id);
