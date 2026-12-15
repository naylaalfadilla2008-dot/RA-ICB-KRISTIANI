import type { Metadata } from "next";
import { PageHero } from "@/components/public/PageHero";
import { NewsBrowser } from "@/components/public/NewsBrowser";
import { PublicEmpty } from "@/components/public/PublicEmpty";
import { Container } from "@/components/ui/Container";
import { formatDate } from "@/content/news";
import { getNewsList } from "@/lib/content/sources";
import { getMedia } from "@/content/media";

export const metadata: Metadata = { title: "Berita dan Pengumuman", description: "Berita dan pengumuman terbaru RA Islamic Cendekia Bojonegoro." };

export default async function BeritaPage() {
  const items = (await getNewsList()).map((n) => {
    const m = n.coverPhotoId ? getMedia(n.coverPhotoId) : undefined;
    return { slug: n.slug, title: n.title, excerpt: n.excerpt, category: n.category, date: formatDate(n.publishedAt), featured: n.featured, cover: m ? { src: m.src, alt: m.alt } : undefined };
  });
  return (
    <>
      <PageHero title="Berita dan Pengumuman" eyebrow="Informasi" description="Kabar dan pengumuman terbaru dari sekolah." crumbs={[{ label: "Berita" }]} />
      {items.length === 0 ? (
        <PublicEmpty title="Belum ada berita" text="Berita dan pengumuman sekolah akan tampil di sini. Sementara itu, lihat dokumentasi kegiatan di galeri." />
      ) : (
        <section className="py-16 sm:py-24">
          <Container>
            <NewsBrowser items={items} />
          </Container>
        </section>
      )}
    </>
  );
}
