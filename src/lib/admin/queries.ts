import "server-only";
import { createServiceClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type DbState<T> =
  | { state: "ok"; data: T }
  | { state: "unconfigured" }
  | { state: "error"; message: string };

function classify<T>(data: T | null, error: { code?: string; message: string } | null): DbState<T> {
  if (!error) return { state: "ok", data: data as T };
  if (error.code === "42P01" || /does not exist|relation/i.test(error.message)) return { state: "unconfigured" };
  // 42501: izin tabel belum diberikan (migration 0003_grants.sql belum dijalankan).
  if (error.code === "42501" || /permission denied/i.test(error.message)) return { state: "unconfigured" };
  return { state: "error", message: error.message };
}

/**
 * Membaca data lewat service role (hanya dipakai server admin setelah login).
 * Mengembalikan "unconfigured" bila Supabase/migration belum siap, bukan melempar error.
 */
export async function safeQuery<T>(run: (supabase: ReturnType<typeof createServiceClient>) => Promise<{ data: T | null; error: { code?: string; message: string } | null }>): Promise<DbState<T>> {
  if (!isSupabaseConfigured()) return { state: "unconfigured" };
  try {
    const { data, error } = await run(createServiceClient());
    return classify(data, error);
  } catch {
    return { state: "unconfigured" };
  }
}
