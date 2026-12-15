import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { facilities } from "@/content/facilities";
import { saveFacility, deleteFacility } from "@/app/admin/(shell)/konten/fasilitas/actions";

export const metadata = { title: "Konten Fasilitas" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("facilities").select("id, title, description, photo_id, sort_order").order("sort_order");
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : facilities.map((f) => ({ id: `statis-${f.id}`, title: f.title, description: f.description, photo_id: f.photoId ?? "", sort_order: 0 }));

  return (
    <>
      <AdminPageHeader title="Konten Fasilitas" description="Sarana sekolah yang tampil di halaman Fasilitas dan beranda." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap).
        </p>
      )}
      <CrudManager
        title="Tambah fasilitas"
        addLabel="Tambah fasilitas"
        rows={rows}
        saveAction={saveFacility}
        deleteAction={deleteFacility}
        emptyText="Belum ada fasilitas."
        fields={[
          { name: "title", label: "Nama fasilitas" },
          { name: "description", label: "Deskripsi (opsional)", kind: "textarea" },
          { name: "photo_id", label: "ID foto (opsional)", hint: "Lihat src/content/media.ts" },
          { name: "sort_order", label: "Urutan tampil", kind: "number" },
        ]}
      />
    </>
  );
}
