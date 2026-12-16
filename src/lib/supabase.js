// setup only. functions that read and write data live in services/supabase
// packages
import { createClient } from '@supabase/supabase-js';

let client;

export const getSupabase = () => (client ??= createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY));
