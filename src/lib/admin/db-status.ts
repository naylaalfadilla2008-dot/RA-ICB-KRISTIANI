import "server-only";

export type DbStatus = "ok" | "unconfigured" | "error";

/**
 * Status database untuk halaman admin.
 * "unconfigured": Supabase belum diisi atau migration belum dijalankan.
 */
export async function dbStatus(check: () => Promise<{ error: { code?: string; message: string } | null }>): Promise<DbStatus> {
  try {
    const { error } = await check();
    if (!error) return "ok";
    if (error.code === "42P01" || /does not exist|relation/i.test(error.message)) return "unconfigured";
    return "error";
  } catch {
    return "unconfigured";
  }
}
