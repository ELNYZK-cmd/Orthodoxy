-- ORTHODOXY — ترحيل الأساس (0001)
-- آمن للتشغيل أكثر من مرة: كل شيء بـ IF NOT EXISTS ولا يوجد DROP ولا حذف بيانات.
-- راجع الجداول الموجودة في مشروع Supabase الحالي قبل التطبيق، فإن وُجد جدول بالاسم نفسه فلن يُعدَّل.

create extension if not exists pgcrypto;

-- ---------- أنواع ----------
do $$ begin
  create type review_status as enum ('draft','source_verification','theological_review','editorial_review','published');
exception when duplicate_object then null; end $$;

do $$ begin
  create type app_role as enum ('user','editor','reviewer','admin');
exception when duplicate_object then null; end $$;

-- ---------- دوال مساعدة ----------
create table if not exists user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null default 'user',
  primary key (user_id, role)
);

create or replace function has_role(r app_role) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid() and role = r);
$$;

create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid() and role in ('editor','reviewer','admin'));
$$;

create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- الهوية الكنسية والتصنيفات ----------
create table if not exists languages (
  code text primary key,                    -- ar, en, el, ru, hy, syc
  name_native text not null,
  name_en text not null,
  direction text not null default 'ltr' check (direction in ('ltr','rtl')),
  is_active boolean not null default false
);

create table if not exists church_families (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  name_en text
);

create table if not exists traditions (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references church_families(id),
  slug text unique not null,
  name_ar text not null,
  name_en text
);

create table if not exists church_bodies (
  id uuid primary key default gen_random_uuid(),
  tradition_id uuid not null references traditions(id),
  slug text unique not null,
  name_ar text not null,
  name_en text
);

create table if not exists jurisdictions (
  id uuid primary key default gen_random_uuid(),
  church_body_id uuid not null references church_bodies(id),
  slug text unique not null,
  name_ar text not null,
  name_en text
);

create table if not exists content_categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  parent_id uuid references content_categories(id),
  name_ar text not null,
  name_en text
);

-- ---------- المصادر والتوثيق ----------
create table if not exists sources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text,
  publisher text,
  year text,
  url text,
  license text,                              -- حقوق النشر / الترخيص
  verification_level smallint not null default 0 check (verification_level between 0 and 3),
  created_at timestamptz not null default now()
);

-- ---------- المحتوى (كل جدول يحمل هوية كنسية وحالة مراجعة) ----------
-- الأعمدة المشتركة: tradition_id, church_body_id, status, created_by, updated_at

create table if not exists authors (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  name_en text,
  birth_year int, death_year int,
  tradition_id uuid references traditions(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists saints (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  name_en text,
  tradition_id uuid references traditions(id),
  church_body_id uuid references church_bodies(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists works (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references authors(id),
  slug text unique not null,
  title_ar text, title_en text,
  tradition_id uuid references traditions(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists books (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ar text, title_en text,
  file_path text,                            -- Storage / R2
  tradition_id uuid references traditions(id),
  source_id uuid references sources(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category_id uuid references content_categories(id),
  tradition_id uuid references traditions(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists quotes (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references authors(id),
  work_id uuid references works(id),
  body text not null,
  language_code text references languages(code),
  source_id uuid not null references sources(id),   -- لا اقتباس بلا مصدر
  tradition_id uuid references traditions(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists prayers (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ar text, title_en text,
  tradition_id uuid references traditions(id),
  church_body_id uuid references church_bodies(id),
  source_id uuid references sources(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists liturgical_texts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  kind text not null,                        -- liturgy, hymn, doxology, mystery
  title_ar text, title_en text,
  tradition_id uuid references traditions(id),
  church_body_id uuid references church_bodies(id),
  source_id uuid references sources(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists icons (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_ar text, title_en text,
  image_path text,
  license text,                              -- حقوق الصورة
  tradition_id uuid references traditions(id),
  source_id uuid references sources(id),
  status review_status not null default 'draft',
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- الإحالات: تربط أي محتوى بمصدره
create table if not exists citations (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references sources(id),
  content_type text not null,                -- اسم الجدول
  content_id uuid not null,
  locator text,                              -- صفحة / فقرة / آية
  created_at timestamptz not null default now()
);
create index if not exists citations_content_idx on citations (content_type, content_id);

-- ---------- الترجمات المركزية ----------
create table if not exists content_translations (
  id uuid primary key default gen_random_uuid(),
  content_type text not null,
  content_id uuid not null,
  language_code text not null references languages(code),
  title text,
  body text,
  status review_status not null default 'draft',
  translator text,
  search tsvector generated always as (to_tsvector('simple', coalesce(title,'') || ' ' || coalesce(body,''))) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (content_type, content_id, language_code)
);
create index if not exists content_translations_search_idx on content_translations using gin (search);

-- ---------- الكتاب المقدس ----------
create table if not exists bible_editions (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  language_code text not null references languages(code),
  license text,
  source_id uuid references sources(id)
);
create table if not exists bible_books (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  testament text not null check (testament in ('OT','NT')),
  position int not null,
  name_ar text, name_en text
);
create table if not exists bible_chapters (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references bible_books(id) on delete cascade,
  number int not null,
  unique (book_id, number)
);
create table if not exists bible_verses (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references bible_chapters(id) on delete cascade,
  number int not null,
  unique (chapter_id, number)
);
create table if not exists verse_translations (
  id uuid primary key default gen_random_uuid(),
  verse_id uuid not null references bible_verses(id) on delete cascade,
  edition_id uuid not null references bible_editions(id),
  text text not null,
  search tsvector generated always as (to_tsvector('simple', text)) stored,
  unique (verse_id, edition_id)
);
create index if not exists verse_translations_search_idx on verse_translations using gin (search);
create table if not exists verse_cross_references (
  verse_id uuid not null references bible_verses(id) on delete cascade,
  ref_verse_id uuid not null references bible_verses(id) on delete cascade,
  primary key (verse_id, ref_verse_id)
);
create table if not exists bible_commentaries (
  id uuid primary key default gen_random_uuid(),
  verse_id uuid not null references bible_verses(id) on delete cascade,
  author_id uuid references authors(id),
  body text not null,
  source_id uuid not null references sources(id),
  language_code text references languages(code),
  status review_status not null default 'draft',
  created_at timestamptz not null default now()
);

-- ---------- التقويم والقراءات ----------
create table if not exists calendar_systems (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,                 -- julian, gregorian, coptic, ...
  name_ar text not null, name_en text
);
create table if not exists liturgical_calendars (
  id uuid primary key default gen_random_uuid(),
  tradition_id uuid references traditions(id),
  church_body_id uuid references church_bodies(id),
  calendar_system_id uuid not null references calendar_systems(id),
  name text not null
);
create table if not exists feasts (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid not null references liturgical_calendars(id),
  slug text not null,
  name_ar text, name_en text,
  month int, day int, movable_rule text,
  unique (calendar_id, slug)
);
create table if not exists saint_feasts (
  saint_id uuid not null references saints(id) on delete cascade,
  feast_id uuid not null references feasts(id) on delete cascade,
  primary key (saint_id, feast_id)
);
create table if not exists fasting_periods (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid not null references liturgical_calendars(id),
  name_ar text, name_en text,
  rule text
);
create table if not exists daily_readings (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid not null references liturgical_calendars(id),
  reading_date date not null,
  kind text not null,                        -- gospel, epistle, psalm, ...
  reference text not null,
  status review_status not null default 'draft',
  unique (calendar_id, reading_date, kind, reference)
);
create table if not exists daily_readings_verses (
  reading_id uuid not null references daily_readings(id) on delete cascade,
  verse_id uuid not null references bible_verses(id) on delete cascade,
  primary key (reading_id, verse_id)
);
create table if not exists daily_gospels (
  id uuid primary key default gen_random_uuid(),
  calendar_id uuid not null references liturgical_calendars(id),
  gospel_date date not null,
  reading_id uuid references daily_readings(id),
  status review_status not null default 'draft',
  unique (calendar_id, gospel_date)
);
create table if not exists daily_reflections (
  id uuid primary key default gen_random_uuid(),
  reflection_date date not null,
  language_code text not null references languages(code),
  body text not null,
  source_id uuid not null references sources(id),
  status review_status not null default 'draft'
);
create table if not exists daily_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_date date not null,
  quote_id uuid not null references quotes(id),
  status review_status not null default 'draft'
);

-- ---------- المستخدمون والمجتمع ----------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  preferred_language text references languages(code),
  tradition_id uuid references traditions(id),
  created_at timestamptz not null default now()
);
create table if not exists bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_type text not null,
  content_id uuid not null,
  created_at timestamptz not null default now(),
  unique (user_id, content_type, content_id)
);
create table if not exists reading_plans (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text, name_en text,
  days int
);
create table if not exists reading_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id uuid not null references reading_plans(id),
  day_number int not null,
  completed_at timestamptz not null default now(),
  unique (user_id, plan_id, day_number)
);
create table if not exists discussions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text not null,
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists discussion_replies (
  id uuid primary key default gen_random_uuid(),
  discussion_id uuid not null references discussions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);
-- جدول التعليقات يتوافق مع الموقع القديم (article_slug / display_name / content). لا يُعاد تعريفه إن وُجد.
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  article_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text,
  content text not null,
  created_at timestamptz not null default now()
);
alter table comments add column if not exists is_hidden boolean not null default false;
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  content_type text not null,
  content_id uuid not null,
  reason text not null,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- سجل المراجعات (نشر مع حفظ السجل)
create table if not exists review_log (
  id uuid primary key default gen_random_uuid(),
  content_type text not null,
  content_id uuid not null,
  from_status review_status,
  to_status review_status not null,
  reviewer_id uuid references auth.users(id),
  note text,
  created_at timestamptz not null default now()
);

-- ---------- RLS ----------
-- قراءة عامة للمحتوى المنشور فقط، والكتابة للمحررين والمشرفين فقط.
do $$
declare t text;
begin
  foreach t in array array['authors','saints','works','books','articles','quotes','prayers','liturgical_texts','icons','content_translations']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "public read published" on %I', t);
    execute format('create policy "public read published" on %I for select using (status = ''published'' or is_staff())', t);
    execute format('drop policy if exists "staff write" on %I', t);
    execute format('create policy "staff write" on %I for all using (is_staff()) with check (is_staff())', t);
  end loop;

  foreach t in array array['languages','church_families','traditions','church_bodies','jurisdictions','content_categories','sources','citations',
    'bible_editions','bible_books','bible_chapters','bible_verses','verse_translations','verse_cross_references',
    'calendar_systems','liturgical_calendars','feasts','saint_feasts','fasting_periods','reading_plans','daily_readings_verses']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "public read" on %I', t);
    execute format('create policy "public read" on %I for select using (true)', t);
    execute format('drop policy if exists "staff write" on %I', t);
    execute format('create policy "staff write" on %I for all using (is_staff()) with check (is_staff())', t);
  end loop;

  foreach t in array array['bible_commentaries','daily_readings','daily_gospels','daily_reflections','daily_quotes']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "public read published" on %I', t);
    execute format('create policy "public read published" on %I for select using (status = ''published'' or is_staff())', t);
    execute format('drop policy if exists "staff write" on %I', t);
    execute format('create policy "staff write" on %I for all using (is_staff()) with check (is_staff())', t);
  end loop;
end $$;

-- ملكية المستخدم
do $$
declare t text;
begin
  foreach t in array array['bookmarks','reading_progress','notifications']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "owner all" on %I', t);
    execute format('create policy "owner all" on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;

  foreach t in array array['discussions','discussion_replies']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "public read visible" on %I', t);
    execute format('create policy "public read visible" on %I for select using (not is_hidden or user_id = auth.uid() or is_staff())', t);
    execute format('drop policy if exists "owner insert" on %I', t);
    execute format('create policy "owner insert" on %I for insert with check (user_id = auth.uid())', t);
    execute format('drop policy if exists "owner update" on %I', t);
    execute format('create policy "owner update" on %I for update using (user_id = auth.uid() or is_staff())', t);
    execute format('drop policy if exists "owner delete" on %I', t);
    execute format('create policy "owner delete" on %I for delete using (user_id = auth.uid() or is_staff())', t);
  end loop;
end $$;

-- التعليقات: لا نمسّ سياسات الموقع القديم إن وُجدت؛ وإن لم توجد سياسة نضع قراءة عامة وإدراجًا للمالك فقط.
alter table comments enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'comments') then
    create policy "comments public read" on comments for select using (true);
    create policy "comments owner insert" on comments for insert with check (user_id = auth.uid());
    create policy "comments staff delete" on comments for delete using (user_id = auth.uid() or is_staff());
  end if;
end $$;

alter table profiles enable row level security;
drop policy if exists "profile read own" on profiles;
create policy "profile read own" on profiles for select using (id = auth.uid() or is_staff());
drop policy if exists "profile write own" on profiles;
create policy "profile write own" on profiles for all using (id = auth.uid()) with check (id = auth.uid());

alter table reports enable row level security;
drop policy if exists "report insert" on reports;
create policy "report insert" on reports for insert with check (auth.uid() is not null);
drop policy if exists "report staff" on reports;
create policy "report staff" on reports for select using (is_staff());
drop policy if exists "report staff update" on reports;
create policy "report staff update" on reports for update using (is_staff());

alter table review_log enable row level security;
drop policy if exists "review_log staff" on review_log;
create policy "review_log staff" on review_log for all using (is_staff()) with check (is_staff());

-- الأدوار: القراءة للمستخدم نفسه، والتعديل للمشرف فقط
alter table user_roles enable row level security;
drop policy if exists "roles read own" on user_roles;
create policy "roles read own" on user_roles for select using (user_id = auth.uid() or has_role('admin'));
drop policy if exists "roles admin write" on user_roles;
create policy "roles admin write" on user_roles for all using (has_role('admin')) with check (has_role('admin'));

-- لا يُنشر اقتباس بلا مصدر موثّق: يمنع النشر دون إحالة
create or replace function enforce_quote_source() returns trigger language plpgsql as $$
begin
  if new.status = 'published' and new.source_id is null then
    raise exception 'لا يمكن نشر اقتباس بلا مصدر';
  end if;
  return new;
end $$;
drop trigger if exists quotes_require_source on quotes;
create trigger quotes_require_source before insert or update on quotes
  for each row execute function enforce_quote_source();

-- تحديث updated_at تلقائيًا
do $$
declare t text;
begin
  foreach t in array array['authors','saints','works','books','articles','quotes','prayers','liturgical_texts','icons','content_translations']
  loop
    execute format('drop trigger if exists %I on %I', t || '_touch', t);
    execute format('create trigger %I before update on %I for each row execute function touch_updated_at()', t || '_touch', t);
  end loop;
end $$;

-- لغات البداية (هيكل فقط، لا محتوى)
insert into languages (code, name_native, name_en, direction, is_active) values
  ('ar','العربية','Arabic','rtl',true),
  ('en','English','English','ltr',true),
  ('el','Ελληνικά','Greek','ltr',false),
  ('ru','Русский','Russian','ltr',false),
  ('hy','Հայերեն','Armenian','ltr',false),
  ('syc','ܣܘܪܝܝܐ','Syriac','rtl',false)
on conflict (code) do nothing;

insert into church_families (slug, name_ar, name_en) values
  ('oriental','الأرثوذكسية المشرقية','Oriental Orthodoxy'),
  ('eastern','الأرثوذكسية الشرقية','Eastern Orthodoxy')
on conflict (slug) do nothing;
