import { createClient } from '@supabase/supabase-js';

// This client is only imported by the server route. Never import it into client components.
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const supabase = url && key ? createClient(url, key) : null;
