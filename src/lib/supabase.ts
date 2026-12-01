import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase env vars: PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY');
}

// Public client for frontend (read-only with RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for API routes (bypasses RLS with service role)
export const supabaseAdmin = supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

export interface Winner {
  rank: 1 | 2 | 3;
  name: string;
  store: string;
  reward: string;
  photo: string;
  transactions: number;
}

export interface RegionWinners {
  id?: string;
  region: string;
  winners: Winner[];
}

export interface EventInfo {
  id?: string;
  name: string;
  subtitle: string;
  location: string;
  year: string;
}