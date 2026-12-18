import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const ownerEmail = import.meta.env.VITE_OWNER_EMAIL ?? '';

export const isSupabaseConfigured = Boolean(url && anonKey && ownerEmail);

/** Null when env vars are missing (e.g. a fresh local checkout). Callers must handle that. */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'lamp-auth' },
    })
  : null;
