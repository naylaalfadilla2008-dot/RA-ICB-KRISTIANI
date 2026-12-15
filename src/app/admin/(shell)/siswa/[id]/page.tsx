import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { DbNotice } from "@/components/admin/DbNotice";
import { StudentForm, type StudentValues } from "@/components/admin/StudentForm";
import { requireAdmin } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";

export const metadata = { title: "Detail Siswa" };

type Row = { id: string; name: string; group_name: string; gender: string; birth_date: string | null; parent_name: string | null; parent_phone: string | null; status: string };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const result = await safeQuery<Row>(async (supabase) => {
    const { data, error } = await supabase.from("students").select("id, name, group_name, gender, birth_date, parent_name, parent_phone, status").eq("id", id).maybeSingle();
    return { data: data as Row | null, error };
  });
  if (result.state === "ok" && !result.data) notFound();

  const values: StudentValues | undefined =
    result.state === "ok"
      ? {
          ...result.data,
          group_name: result.data.group_name as "RA A" | "RA B",
          gender: result.data.gender as "L" | "P",
          status: result.data.status as "aktif" | "lulus" | "pindah" | "nonaktif",
          birth_date: result.data.birth_date ?? "",
          parent_name: result.data.parent_name ?? "",
          parent_phone: result.data.parent_phone ?? "",
        }
      : undefined;

  return (
    <>
      <Link href="/admin/siswa" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
        <ArrowLeft className="size-4" /> Data siswa
      </Link>
      <AdminPageHeader title="Detail Siswa" description="Ubah data atau hapus siswa dari sini." />
      {result.state !== "ok" ? (
        <DbNotice state={result.state} />
      ) : (
        <div className="max-w-2xl rounded-2xl border border-sand bg-white p-6 shadow-soft sm:p-8">
          <StudentForm student={values} id={id} />
        </div>
      )}
    </>
  );
}
