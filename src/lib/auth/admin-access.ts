import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type AdminUser = { id: string; email: string; name: string };

/**
 * Memeriksa apakah pengguna yang login terdaftar sebagai admin di tabel `admin_users`.
 * Dipakai di layout admin dan di setiap Server Action pengelolaan.
 * Mengembalikan null bila belum login, bukan admin, atau Supabase belum diatur.
 */
export const getAdminUser = cache(async (): Promise<AdminUser | null> => {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims as { sub?: string; email?: string } | undefined;
  if (error || !claims?.sub) return null;

  const admin = createServiceClient();
  const { data: row } = await admin
    .from("admin_users")
    .select("id, email, name")
    .eq("user_id", claims.sub)
    .maybeSingle();
  if (!row) return null;
  return { id: row.id, email: row.email, name: row.name };
});

/** Untuk Server Action: lempar error bila pemanggil bukan admin. */
export async function requireAdmin(): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) throw new Error("Akses ditolak. Silakan login sebagai admin.");
  return user;
}

/**
 * Penjaga halaman admin. Di production: alihkan ke login bila bukan admin.
 * Di pratinjau pengembangan (tanpa login) halaman tetap tampil dengan data cadangan.
 */
export async function guardAdminPage(): Promise<AdminUser | null> {
  const user = await getAdminUser();
  if (!user && process.env.NODE_ENV === "production") redirect("/admin/login");
  return user;
}