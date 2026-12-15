import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { getAlbums } from "@/content/gallery";
import { saveAlbum, deleteAlbum } from "@/app/admin/(shell)/galeri/actions";

export const metadata = { title: "Galeri" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("gallery_albums").select("id, slug, title, category, description, photo_ids, sort_order").order("sort_order");
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : getAlbums().map((a) => ({ id: `statis-${a.slug}`, slug: a.slug, title: a.title, category: a.category, description: "", photo_ids: a.photos.map((p) => p.id), sort_order: 0 }));

  return (
    <>
      <AdminPageHeader title="Galeri" description="Album foto kegiatan. Foto diambil dari dapur media (src/content/media.ts)." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap).
        </p>
      )}
      <CrudManager
        title="Tambah album"
        addLabel="Tambah album"
        rows={rows}
        saveAction={saveAlbum}
        deleteAction={deleteAlbum}
        emptyText="Belum ada album."
        fields={[
          { name: "title", label: "Judul album" },
          { name: "slug", label: "Slug", hint: "huruf kecil dan tanda hubung" },
          {
            name: "category",
            label: "Kategori",
            kind: "select",
            options: [
              { value: "Belajar", label: "Belajar" },
              { value: "Keagamaan", label: "Keagamaan" },
              { value: "Lomba dan Perayaan", label: "Lomba dan Perayaan" },
              { value: "Guru", label: "Guru" },
            ],
          },
          { name: "description", label: "Deskripsi (opsional)", kind: "textarea" },
          { name: "photo_ids", label: "ID foto (pisahkan spasi atau koma)", kind: "textarea", hint: "Contoh: kbm-1 kbm-2 wisuda" },
          { name: "sort_order", label: "Urutan tampil", kind: "number" },
        ]}
      />
    </>
  );
}
