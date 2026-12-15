import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { PublicEmpty } from "@/components/public/PublicEmpty";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { albumCategories } from "@/content/gallery";
import { getAlbumsWithPhotos } from "@/lib/content/sources";

export const metadata: Metadata = {
  title: "Program dan Kegiatan",
  description: "Kegiatan yang dilaksanakan RA Islamic Cendekia Bojonegoro.",
};

const intro: Record<string, string> = {
  Keagamaan: "Kegiatan yang membiasakan nilai-nilai keislaman.",
  Belajar: "Kegiatan belajar anak di dalam dan di luar kelas.",
  "Lomba dan Perayaan": "Perayaan, lomba, dan kegiatan bersama.",
  Guru: "Kegiatan peningkatan kompetensi pendidik.",
};

export default async function ProgramPage() {
  const albums = await getAlbumsWithPhotos();
  const groups = albumCategories.map((c) => ({ c, items: albums.filter((a) => a.category === c) })).filter((g) => g.items.length);

  return (
    <>
      <PageHero
        title="Program dan Kegiatan"
        eyebrow="Informasi"
        description="Kegiatan yang telah dilaksanakan RA Islamic Cendekia Bojonegoro, sesuai dokumentasi sekolah."
        crumbs={[{ label: "Program" }]}
      />
      {groups.length === 0 ? (
        <PublicEmpty title="Informasi program segera tersedia" text="Daftar program dan kegiatan akan ditampilkan di sini." />
      ) : (
        groups.map((g, gi) => (
          <section key={g.c} className={gi % 2 ? "bg-sand/60 py-16 sm:py-24" : "py-16 sm:py-24"}>
            <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <SectionHeading eyebrow={`0${gi + 1}`} title={g.c} description={intro[g.c]} />
                </div>
              </Reveal>
              <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                {g.items.map((a, i) => (
                  <Reveal as="li" key={a.slug} delay={(i % 2) * 90} className={g.items.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}>
                    <Link href={`/galeri/${a.slug}`} className="photo-zoom group block overflow-hidden rounded-3xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                      <div className={`relative overflow-hidden ${g.items.length % 2 === 1 && i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                        <Image src={a.photos[0].src} alt={a.photos[0].alt} fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover" />
                      </div>
                      <div className="flex items-center justify-between gap-4 p-5">
                        <h3 className="font-heading text-lg font-bold text-forest">{a.title}</h3>
                        <ArrowRight className="size-5 shrink-0 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </Container>
          </section>
        ))
      )}
      <PageCTA />
    </>
  );
}
