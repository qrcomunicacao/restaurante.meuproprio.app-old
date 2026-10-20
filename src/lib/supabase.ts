import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  rawUrl &&
  rawAnonKey &&
  rawUrl !== 'https://your-project.supabase.co' &&
  rawAnonKey !== 'your-anon-public-key' &&
  !rawUrl.includes('example') &&
  rawUrl.startsWith('http')
);

export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const getSupabaseConfig = () => ({
  isConfigured: isSupabaseConfigured,
  url: rawUrl ? (rawUrl.length > 25 ? `${rawUrl.substring(0, 25)}...` : rawUrl) : 'Não configurado',
  hasAnonKey: Boolean(rawAnonKey && rawAnonKey !== 'your-anon-public-key'),
});
