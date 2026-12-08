import { createClient } from '@supabase/supabase-js';
import { CONFIG } from './config';

// Correctif critique : sans clé anonyme, createClient lève
// « supabaseKey is required » dès l'import et TOUT le site reste noir,
// même les pages publiques qui n'ont pas besoin d'authentification
// (constaté en aperçu local sans variables d'environnement). Avec une clé
// factice, l'application se monte normalement : l'authentification échoue
// simplement et le visiteur reste anonyme. En production, la vraie clé
// est injectée par Vercel et ce repli ne sert jamais.
const supabaseAnonKey = CONFIG.SUPABASE_ANON_KEY || 'cle-publique-fictive-site-public-seulement';
if (!CONFIG.SUPABASE_ANON_KEY) {
  console.warn('Supabase : clé anonyme absente, mode public anonyme seulement.');
}

export const supabase = createClient(CONFIG.SUPABASE_URL, supabaseAnonKey, {
  auth: {
    flowType: 'pkce',
    detectSessionInUrl: true,
    persistSession: true,
  },
});
