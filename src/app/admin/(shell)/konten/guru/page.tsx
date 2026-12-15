import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { teachers } from "@/content/teachers";
import { saveTeacher, deleteTeacher } from "@/app/admin/(shell)/konten/guru/actions";

export const metadata = { title: "Konten Guru" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("teachers").select("id, name, role, photo_id, is_head, sort_order").order("sort_order");
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : teachers.map((t) => ({ id: `statis-${t.id}`, name: t.name, role: t.role, photo_id: t.photoId, is_head: !!t.head, sort_order: 0 }));

  return (
    <>
      <AdminPageHeader title="Konten Guru" description="Tenaga pendidik yang tampil di halaman Guru dan beranda." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap). Tambah/ubah hanya tersimpan setelah migration dijalankan.
        </p>
      )}
      <CrudManager
        title="Tambah guru"
        addLabel="Tambah guru"
        rows={rows}
        saveAction={saveTeacher}
        deleteAction={deleteTeacher}
        emptyText="Belum ada guru."
        fields={[
          { name: "name", label: "Nama guru" },
          { name: "role", label: "Jabatan", hint: "Contoh: Kepala RA, Guru" },
          { name: "photo_id", label: "ID foto (opsional)", hint: "Daftar ID ada di src/content/media.ts, mis. kepala-ra, guru-1" },
          { name: "sort_order", label: "Urutan tampil", kind: "number" },
          { name: "is_head", label: "Tandai sebagai Kepala RA", kind: "checkbox" },
        ]}
      />
    </>
  );
}
