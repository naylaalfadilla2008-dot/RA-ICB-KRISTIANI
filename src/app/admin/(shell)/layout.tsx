import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminUser } from "@/lib/auth/admin-access";

// Area admin memakai sesi login dan data database: selalu dirender per request.
export const dynamic = "force-dynamic";

/**
 * Penjaga area admin: wajib login sebagai admin (tabel admin_users).
 * Tanpa Supabase yang terisi, area admin hanya terbuka saat `npm run dev` untuk pratinjau tampilan.
 */
export default async function ShellLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdminUser();
  if (!admin) {
    const preview = process.env.NODE_ENV !== "production";
    if (!preview) redirect("/admin/login");
  }
  return <AdminShell>{children}</AdminShell>;
}
