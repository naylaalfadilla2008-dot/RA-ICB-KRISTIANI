import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Client dengan SERVICE ROLE KEY: melewati RLS. Hanya boleh dipakai di server
 * (Server Action / Route Handler) setelah memastikan pemanggil adalah admin.
 * Import "server-only" membuat build GAGAL bila file ini tersangkut ke kode browser.
 */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase service role belum dikonfigurasi (.env.local).");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
