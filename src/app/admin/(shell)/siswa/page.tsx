import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { AdminPageHeader, EmptyState } from "@/components/admin/AdminUI";
import { DbNotice } from "@/components/admin/DbNotice";
import { StudentList } from "@/components/admin/StudentList";
import { StudentForm } from "@/components/admin/StudentForm";
import type { Student } from "@/lib/admin/types";

export const metadata = { title: "Data Siswa" };



export default async function SiswaPage() {
  await guardAdminPage();

  const result = await safeQuery<Student[]>(async (supabase) => {
    const { data, error } = await supabase
      .from("students")
      .select("id, name, group_name, gender, status, is_demo")
      .order("group_name", { ascending: true })
      .order("name", { ascending: true });
    return { data: data as Student[] | null, error };
  });

  const totalA = result.state === "ok" ? result.data.filter((s) => s.group_name === "RA A").length : null;
  const totalB = result.state === "ok" ? result.data.filter((s) => s.group_name === "RA B").length : null;

  return (
    <>
      <AdminPageHeader
        title="Data Siswa"
        description="Kelola data siswa RA A dan RA B. Isi DEMO menandakan data sintetis."
      />
      <DbNotice state={result.state} />

      <section className="mt-6 space-y-4">
        {result.state === "ok" && result.data.length > 0 && (
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-sand bg-white px-4 py-2">
              <strong className="font-bold">{totalA}</strong> RA A
            </span>
            <span className="rounded-full border border-sand bg-white px-4 py-2">
              <strong className="font-bold">{totalB}</strong> RA B
            </span>
            <span className="rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-gold-deep">
              <strong className="font-bold">{result.data.filter((s) => s.is_demo).length}</strong> data demo
            </span>
          </div>
        )}

        {result.state !== "ok" || result.data.length === 0 ? (
          <EmptyState
            title={result.state !== "ok" ? "Database belum siap" : "Belum ada data siswa"}
            description="Tambahkan data siswa di bawah."
          />
        ) : (
          <StudentList students={result.data} />
        )}

        <div className="rounded-2xl border border-dashed border-sage bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-forest">Tambah Siswa</h2>
          <p className="mt-1 text-sm text-ink-soft">Isi data di bawah, lalu tekan Simpan.</p>
          <div className="mt-5">
            <StudentForm />
          </div>
        </div>
      </section>
    </>
  );
}
