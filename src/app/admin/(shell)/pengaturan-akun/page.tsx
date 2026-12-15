import { AdminPageHeader } from "@/components/admin/AdminUI";
import { AccountForms } from "@/components/admin/AccountForms";
import { getAdminUser } from "@/lib/auth/admin-access";

export const metadata = { title: "Pengaturan Akun" };

export default async function Page() {
  const admin = await getAdminUser();
  return (
    <>
      <AdminPageHeader title="Pengaturan Akun" description="Nama tampilan dan kata sandi akun admin." />
      {!admin && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Pratinjau tanpa login (mode pengembangan). Masuk sebagai admin untuk menyimpan perubahan.
        </p>
      )}
      <AccountForms name={admin?.name ?? "Admin"} email={admin?.email ?? "belum login"} />
    </>
  );
}
