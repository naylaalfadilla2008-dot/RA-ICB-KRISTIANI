import { redirect } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { getAdminUser } from "@/lib/auth/admin-access";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  // Sudah login sebagai admin: langsung ke dashboard.
  if (await getAdminUser()) redirect("/admin");

  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-forest px-5 py-12">
      <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
      <div className="page-enter w-full max-w-md rounded-3xl bg-ivory p-8 shadow-2xl sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Logo size={72} />
          <h1 className="mt-5 text-2xl font-extrabold text-forest">Masuk Admin</h1>
          <p className="mt-1 text-sm text-ink-soft">Khusus pengelola RA Islamic Cendekia Bojonegoro.</p>
        </div>
        <AdminLoginForm />
        <p className="mt-6 rounded-xl bg-sand/60 p-3 text-center text-xs text-ink-soft">
          Akun admin dibuat manual oleh pengelola; tidak ada pendaftaran publik.
        </p>
      </div>
    </main>
  );
}
