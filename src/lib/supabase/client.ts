import { createBrowserClient } from "@supabase/ssr";
import { supabaseEnv } from "./env";

/** Client untuk browser. Hanya memakai anon key (aman dipublikasikan, dilindungi RLS). */
export function createClient() {
  return createBrowserClient(supabaseEnv.url, supabaseEnv.anonKey);
}
