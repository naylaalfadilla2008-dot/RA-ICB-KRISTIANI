import type { Metadata } from "next";
import { PageHero } from "@/components/public/PageHero";
import { GalleryBrowser } from "@/components/public/GalleryBrowser";
import { PublicEmpty } from "@/components/public/PublicEmpty";
import { PageCTA } from "@/components/public/PageCTA";
import { Container } from "@/components/ui/Container";
import { albumCategories } from "@/content/gallery";
import { getAlbumsWithPhotos } from "@/lib/content/sources";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description: "Dokumentasi kegiatan RA Islamic Cendekia Bojonegoro.",
};

export default async function GaleriPage() {
  const albums = await getAlbumsWithPhotos();
  return (
    <>
      <PageHero
        title="Galeri Kegiatan"
        eyebrow="Dokumentasi"
        description="Momen kegiatan anak-anak dan guru RA Islamic Cendekia Bojonegoro."
        crumbs={[{ label: "Galeri" }]}
      />
      {albums.length === 0 ? (
        <PublicEmpty title="Galeri segera hadir" text="Dokumentasi kegiatan akan ditampilkan di sini." />
      ) : (
        <section className="py-16 sm:py-24">
          <Container>
            <GalleryBrowser
              categories={albumCategories}
              albums={albums.map((a) => ({
                slug: a.slug,
                title: a.title,
                category: a.category,
                count: a.photos.length,
                cover: { src: a.photos[0].src, alt: a.photos[0].alt },
              }))}
            />
          </Container>
        </section>
      )}
      <PageCTA />
    </>
  );
}
