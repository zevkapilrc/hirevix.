import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL)) ||
  'https://sdpmjavvyjzgepzdkdbp.supabase.co';

const supabaseKey =
  (typeof process !== 'undefined' && (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY)) ||
  'sb_publishable_H72tjwjrXrOH4UOzKndalQ_SAA069Q4';

export const supabase = createClient(supabaseUrl, supabaseKey);
