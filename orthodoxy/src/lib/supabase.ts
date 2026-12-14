import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// المتصفح يستخدم المفتاح العام (anon) فقط. لا يوجد أي مفتاح service_role هنا.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anon);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anon as string)
  : null;
