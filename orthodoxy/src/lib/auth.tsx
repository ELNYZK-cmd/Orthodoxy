import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from './supabase';
import { getProfile, type Profile } from './profiles';

/** يخفي عنوان البريد: يُظهر ما قبل @ فقط (الموقع القديم كان يعرض البريد كاملًا للعامة). */
export function publicName(raw: string | null | undefined): string {
  const v = (raw ?? '').trim();
  if (!v) return '';
  return v.includes('@') ? v.split('@')[0] : v;
}

interface AuthCtx {
  session: Session | null;
  configured: boolean;
  profile: Profile | null;
  /** الاسم الذي يُعرض للعامة: اسم الملف الشخصي أو ما قبل @ من البريد */
  shownName: string;
  refreshProfile(): Promise<void>;
  signIn(email: string, password: string): Promise<string | null>;
  signUp(email: string, password: string): Promise<string | null>;
  signOut(): Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  session: null,
  configured: false,
  profile: null,
  shownName: '',
  refreshProfile: async () => undefined,
  signIn: async () => 'not_configured',
  signUp: async () => 'not_configured',
  signOut: async () => undefined,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const uid = session?.user.id;
  const refreshProfile = useCallback(async () => {
    setProfile(uid ? await getProfile(uid).catch(() => null) : null);
  }, [uid]);
  useEffect(() => { void refreshProfile(); }, [refreshProfile]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo<AuthCtx>(
    () => ({
      session,
      configured: isSupabaseConfigured,
      profile,
      shownName: profile?.display_name?.trim() || publicName(session?.user.email),
      refreshProfile,
      async signIn(email, password) {
        if (!supabase) return 'not_configured';
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return error ? error.message : null;
      },
      async signUp(email, password) {
        if (!supabase) return 'not_configured';
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) return error.message;
        return data.session ? null : 'confirm_email';
      },
      async signOut() {
        if (supabase) await supabase.auth.signOut();
      },
    }),
    [session, profile, refreshProfile],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
