import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { StarOutline } from "@/components/public/StarOutline";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAlbums } from "@/content/gallery";
import { contentPublished, schoolFacts, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Sejarah",
  description: "Sejarah singkat RA Islamic Cendekia Bojonegoro: berdiri sejak 6 November 2023.",
};

/**
 * Hanya memuat fakta terkonfirmasi: tanggal berdiri dan jejak kegiatan dari dokumentasi sekolah.
 * Narasi lengkap (pendiri, perjalanan, dll.) belum diberikan sekolah, jadi tidak dikarang.
 * Setelah ada naskah resmi, tambahkan di sini (atau di dashboard admin pada Tahap 5).
 */
export default function SejarahPage() {
  if (!contentPublished.history && process.env.NODE_ENV === "production") notFound();
  const albums = getAlbums();

  return (
    <>
      <PageHero
        title="Sejarah"
        eyebrow="Profil"
        description="Perjalanan singkat RA Islamic Cendekia Bojonegoro."
        crumbs={[{ label: "Profil", href: "/profil" }, { label: "Sejarah" }]}
      />

      <section className="relative isolate overflow-hidden py-20 sm:py-28">
        <StarOutline className="anim-spin-slow pointer-events-none absolute -left-40 top-0 -z-10 size-[36rem] text-gold/25" />
        <Container className="max-w-4xl text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              <span aria-hidden className="h-px w-8 bg-current" /> Tanggal Berdiri <span aria-hidden className="h-px w-8 bg-current" />
            </p>
            <p className="mt-6 font-heading text-5xl font-extrabold text-forest sm:text-7xl">{schoolFacts.berdiri.value}</p>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-soft">
              {siteConfig.name} berdiri pada {schoolFacts.berdiri.value} sebagai lembaga pendidikan anak usia dini (Raudhatul Athfal) di Kabupaten Bojonegoro, dengan identitas <em>religius dan humanis</em>.
            </p>
          </Reveal>
        </Container>
      </section>

      {albums.length > 0 && (
        <section className="bg-sand/60 py-20 sm:py-28">
          <Container>
            <Reveal>
              <SectionHeading eyebrow="Jejak Kegiatan" title="Kegiatan yang telah kami jalani bersama." description="Dokumentasi kegiatan RA Islamic Cendekia Bojonegoro sejak berdiri." />
            </Reveal>
            <ol className="relative mt-14 space-y-6 border-l-2 border-gold/50 pl-6 sm:pl-10">
              {albums.map((a, i) => (
                <Reveal as="li" key={a.slug} delay={(i % 3) * 70}>
                  <Link href={`/galeri/${a.slug}`} className="photo-zoom group relative flex items-center gap-5 rounded-3xl bg-white p-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:gap-7">
                    <span aria-hidden className="absolute -left-[2.05rem] top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-gold bg-ivory sm:-left-[3.05rem]" />
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl sm:size-24">
                      <Image src={a.photos[0].src} alt={a.photos[0].alt} fill sizes="6rem" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">{a.category}</p>
                      <h3 className="mt-1 font-heading text-lg font-bold text-forest">{a.title}</h3>
                    </div>
                    <ArrowRight className="size-5 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}
      <PageCTA />
    </>
  );
}
