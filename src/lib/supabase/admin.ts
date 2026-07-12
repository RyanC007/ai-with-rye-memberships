import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Service-role client for server-only use (Stripe webhooks). Bypasses RLS.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}
