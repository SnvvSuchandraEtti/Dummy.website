import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

// Fall back to a non-routable placeholder so a fresh clone without `.env` renders
// the full portfolio cleanly instead of throwing at module initialization.
export const supabase = createClient<Database>(
  SUPABASE_URL || 'https://placeholder.invalid',
  SUPABASE_PUBLISHABLE_KEY || 'unconfigured-local-preview',
  {
    auth: {
      storage: typeof window !== 'undefined' ? localStorage : undefined,
      persistSession: isSupabaseConfigured,
      autoRefreshToken: isSupabaseConfigured,
    },
  }
);
