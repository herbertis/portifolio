import type { SupabaseClient } from '@supabase/supabase-js';
import type { PortfolioStoreData } from '../types/portfolio';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) return null;
  if (!client) {
    const { createClient } = await import('@supabase/supabase-js');
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

export async function loadPortfolioFromSupabase(): Promise<Partial<PortfolioStoreData> | null> {
  const sb = await getSupabaseClient();
  if (!sb) return null;
  try {
    const { data, error } = await sb
      .from('portfolio_state')
      .select('payload')
      .eq('id', 'primary')
      .maybeSingle();
    if (error || !data?.payload) return null;
    return data.payload as Partial<PortfolioStoreData>;
  } catch {
    return null;
  }
}

export async function savePortfolioToSupabase(
  payload: PortfolioStoreData
): Promise<{ ok: boolean; error?: string }> {
  const sb = await getSupabaseClient();
  if (!sb) return { ok: false, error: 'Supabase não configurado no .env.' };
  try {
    const { error } = await sb.from('portfolio_state').upsert({
      id: 'primary',
      payload,
      updated_at: new Date().toISOString(),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Erro desconhecido' };
  }
}
