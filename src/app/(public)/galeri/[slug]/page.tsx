import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PhotoGrid } from "@/components/public/PhotoGrid";
import { PageCTA } from "@/components/public/PageCTA";
import { Container } from "@/components/ui/Container";
import { getAlbum, getAlbums } from "@/content/gallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAlbums().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAlbum(slug);
  return a ? { title: a.title, description: `Album foto: ${a.title}, RA Islamic Cendekia Bojonegoro.` } : {};
}

export default async function AlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const album = getAlbum(slug);
  if (!album) notFound();

  const all = getAlbums();
  const i = all.findIndex((a) => a.slug === slug);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];

  return (
    <>
      <PageHero
        title={album.title}
        eyebrow={album.category}
        description={`${album.photos.length} foto`}
        crumbs={[{ label: "Galeri", href: "/galeri" }, { label: album.title }]}
      />
      <section className="py-16 sm:py-24">
        <Container>
          <PhotoGrid photos={album.photos.map((p) => ({ src: p.src, alt: p.alt, caption: p.caption, width: p.width, height: p.height }))} />
          <nav aria-label="Album lain" className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-sand pt-8">
            <Link href={`/galeri/${prev.slug}`} className="group inline-flex items-center gap-2 font-semibold text-forest">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              <span className="link-underline">{prev.title}</span>
            </Link>
            <Link href="/galeri" className="text-sm font-semibold text-ink-soft hover:text-forest">Semua album</Link>
            <Link href={`/galeri/${next.slug}`} className="group inline-flex items-center gap-2 font-semibold text-forest">
              <span className="link-underline">{next.title}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </nav>
        </Container>
      </section>
      <PageCTA />
    </>
  );
}
