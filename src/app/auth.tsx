import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured, ownerEmail, supabase } from '@/lib/supabase';

type AuthState = {
  status: 'loading' | 'signed-out' | 'signed-in';
  session: Session | null;
  /** True when running locally without Supabase and the dev bypass was used. */
  devBypass: boolean;
  signIn: (passcode: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  enterDevBypass: () => void;
};

const AuthContext = createContext<AuthState | null>(null);
const DEV_BYPASS_KEY = 'lamp-dev-bypass';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [devBypass, setDevBypass] = useState(
    () => import.meta.env.DEV && !isSupabaseConfigured && localStorage.getItem(DEV_BYPASS_KEY) === '1',
  );

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      status: loading ? 'loading' : session || devBypass ? 'signed-in' : 'signed-out',
      session,
      devBypass,
      async signIn(passcode) {
        if (!supabase) return { error: 'Supabase is not configured.' };
        const { error } = await supabase.auth.signInWithPassword({ email: ownerEmail, password: passcode });
        return error ? { error: 'That passcode did not work.' } : {};
      },
      async signOut() {
        localStorage.removeItem(DEV_BYPASS_KEY);
        setDevBypass(false);
        await supabase?.auth.signOut();
      },
      enterDevBypass() {
        if (!import.meta.env.DEV || isSupabaseConfigured) return;
        localStorage.setItem(DEV_BYPASS_KEY, '1');
        setDevBypass(true);
      },
    }),
    [loading, session, devBypass],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
