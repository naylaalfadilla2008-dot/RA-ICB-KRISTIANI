import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { StudentForm } from "@/components/admin/StudentForm";
import { guardAdminPage } from "@/lib/auth/admin-access";

export const metadata = { title: "Tambah Siswa" };

export default async function Page() {
  await guardAdminPage();
  return (
    <>
      <Link href="/admin/siswa" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
        <ArrowLeft className="size-4" /> Data siswa
      </Link>
      <AdminPageHeader title="Tambah Siswa" description="Isi data siswa baru." />
      <div className="max-w-2xl rounded-2xl border border-sand bg-white p-6 shadow-soft sm:p-8">
        <StudentForm />
      </div>
    </>
  );
}
