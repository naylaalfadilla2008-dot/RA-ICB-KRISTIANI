import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { curriculum } from "@/content/curriculum";
import { saveCurriculum, deleteCurriculum } from "@/app/admin/(shell)/konten/kurikulum/actions";

export const metadata = { title: "Konten Kurikulum" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("curriculum_sections").select("id, title, paragraphs, document_url, sort_order").order("sort_order");
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : curriculum.map((c) => ({ id: `statis-${c.id}`, title: c.title, paragraphs: c.paragraphs.join("\n"), document_url: c.documentUrl ?? "", sort_order: 0 }));

  return (
    <>
      <AdminPageHeader title="Konten Kurikulum" description="Bagian kurikulum yang tampil di halaman Kurikulum." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap). Halaman Kurikulum tampil setelah ada isian.
        </p>
      )}
      <CrudManager
        title="Tambah bagian kurikulum"
        addLabel="Tambah bagian"
        rows={rows}
        saveAction={saveCurriculum}
        deleteAction={deleteCurriculum}
        emptyText="Belum ada bagian kurikulum."
        fields={[
          { name: "title", label: "Judul bagian" },
          { name: "paragraphs", label: "Isi (satu paragraf per baris)", kind: "textarea" },
          { name: "document_url", label: "Tautan dokumen (opsional)", hint: "Harus diawali http(s)://" },
          { name: "sort_order", label: "Urutan tampil", kind: "number" },
        ]}
      />
    </>
  );
}
