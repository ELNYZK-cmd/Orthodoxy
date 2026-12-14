import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// المتصفح يستخدم المفتاح العام (anon) فقط. لا يوجد أي مفتاح service_role هنا.
// مفتاح النشر (publishable) عام بطبيعته ومصمَّم للمتصفح؛ لا يوضع هنا مفتاح service_role أبدًا.
const DEFAULT_URL = 'https://ndwurfuzrhvnpxuznmnp.supabase.co';
const DEFAULT_KEY = 'sb_publishable_TxXWWD-WRr3LcPmgslrZJA_wtZAtYDS';
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || DEFAULT_URL;
const anon = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || DEFAULT_KEY;

export const isSupabaseConfigured = Boolean(url && anon);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anon as string)
  : null;
