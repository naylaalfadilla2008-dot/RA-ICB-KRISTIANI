import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { advantages, featuredPrograms } from "@/content/programs";
import { saveProgram, deleteProgram } from "@/app/admin/(shell)/konten/program/actions";

export const metadata = { title: "Konten Program" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("programs").select("id, title, description, kind, sort_order").order("kind").order("sort_order");
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : [
          ...featuredPrograms.map((p) => ({ id: `statis-${p.id}`, title: p.title, description: p.description ?? "", kind: "unggulan", sort_order: 0 })),
          ...advantages.map((p) => ({ id: `statis-${p.id}`, title: p.title, description: p.description ?? "", kind: "keunggulan", sort_order: 0 })),
        ];

  return (
    <>
      <AdminPageHeader title="Konten Program" description="Program unggulan dan keunggulan yang tampil di beranda." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap).
        </p>
      )}
      <CrudManager
        title="Tambah program"
        addLabel="Tambah program"
        rows={rows}
        saveAction={saveProgram}
        deleteAction={deleteProgram}
        emptyText="Belum ada program."
        fields={[
          { name: "title", label: "Judul" },
          { name: "description", label: "Deskripsi (opsional)", kind: "textarea" },
          { name: "kind", label: "Jenis", kind: "select", options: [{ value: "unggulan", label: "Program unggulan" }, { value: "keunggulan", label: "Keunggulan" }] },
          { name: "sort_order", label: "Urutan tampil", kind: "number" },
        ]}
      />
    </>
  );
}
