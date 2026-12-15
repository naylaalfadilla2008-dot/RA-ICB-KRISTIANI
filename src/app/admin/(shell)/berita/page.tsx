import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CrudManager, type CrudRow } from "@/components/admin/CrudManager";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { safeQuery } from "@/lib/admin/queries";
import { news } from "@/content/news";
import { saveNews, deleteNews } from "@/app/admin/(shell)/berita/actions";

export const metadata = { title: "Berita" };

export default async function Page() {
  await guardAdminPage();
  const result = await safeQuery<CrudRow[]>(async (supabase) => {
    const { data, error } = await supabase
      .from("news")
      .select("id, slug, title, excerpt, body, category, cover_photo_id, album_slug, published_at, is_published, featured")
      .order("published_at", { ascending: false, nullsFirst: false });
    return { data: data as CrudRow[] | null, error };
  });

  const rows: CrudRow[] =
    result.state === "ok"
      ? result.data
      : news.map((n) => ({
          id: `statis-${n.slug}`,
          slug: n.slug,
          title: n.title,
          excerpt: n.excerpt,
          body: n.body.join("\n"),
          category: n.category,
          cover_photo_id: n.coverPhotoId ?? "",
          album_slug: n.albumSlug ?? "",
          published_at: n.publishedAt ?? "",
          is_published: true,
          featured: !!n.featured,
        }));

  return (
    <>
      <AdminPageHeader title="Berita" description="Berita dan pengumuman yang tampil di halaman Berita dan beranda." />
      {result.state !== "ok" && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Menampilkan data dari file konten (database belum siap).
        </p>
      )}
      <CrudManager
        title="Tambah berita"
        addLabel="Tambah berita"
        rows={rows}
        saveAction={saveNews}
        deleteAction={deleteNews}
        emptyText="Belum ada berita."
        fields={[
          { name: "title", label: "Judul" },
          { name: "slug", label: "Slug", hint: "huruf kecil dan tanda hubung, mis. lomba-mewarnai" },
          { name: "category", label: "Kategori", hint: "mis. Prestasi, Kegiatan, Pengumuman" },
          { name: "excerpt", label: "Ringkasan", kind: "textarea" },
          { name: "body", label: "Isi (satu paragraf per baris)", kind: "textarea" },
          { name: "cover_photo_id", label: "ID foto sampul (opsional)", hint: "Lihat src/content/media.ts" },
          { name: "album_slug", label: "Slug album galeri (opsional)" },
          { name: "published_at", label: "Tanggal terbit (opsional)" },
          { name: "is_published", label: "Tayangkan di website", kind: "checkbox" },
          { name: "featured", label: "Tampilkan sebagai unggulan", kind: "checkbox" },
        ]}
      />
    </>
  );
}
