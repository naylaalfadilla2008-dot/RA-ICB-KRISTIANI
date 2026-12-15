import "server-only";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createServiceClient } from "@/lib/supabase/admin";

/**
 * Membaca konten publik dari database (tabel Tahap 5).
 * Bila Supabase belum diisi atau tabel belum ada, mengembalikan null
 * supaya halaman memakai data statis di src/content sebagai cadangan.
 */
export async function readContent<T>(run: (supabase: ReturnType<typeof createServiceClient>) => Promise<{ data: T | null; error: { code?: string; message: string } | null }>): Promise<T | null> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  try {
    const { data, error } = await run(createServiceClient());
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}
