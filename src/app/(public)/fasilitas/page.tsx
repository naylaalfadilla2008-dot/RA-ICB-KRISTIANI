import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { PublicEmpty } from "@/components/public/PublicEmpty";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getFacilities } from "@/lib/content/sources";
import { getMedia } from "@/content/media";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Fasilitas", description: "Fasilitas RA Islamic Cendekia Bojonegoro." };

export default async function FasilitasPage() {
  const facilities = await getFacilities();
  return (
    <>
      <PageHero title="Fasilitas" eyebrow="Informasi" description="Sarana yang mendukung kegiatan belajar dan bermain anak." crumbs={[{ label: "Fasilitas" }]} />
      {facilities.length === 0 ? (
        <PublicEmpty
          title="Informasi fasilitas segera tersedia"
          text="Daftar fasilitas dan fotonya akan ditampilkan setelah dikonfirmasi sekolah."
          waMessage="Assalamu'alaikum, saya ingin menanyakan fasilitas di RA Islamic Cendekia Bojonegoro."
        />
      ) : (
        <section className="py-16 sm:py-24">
          <Container className="space-y-20">
            {facilities.map((f, i) => {
              const m = f.photoId ? getMedia(f.photoId) : undefined;
              return (
                <Reveal key={f.id}>
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                    {m && (
                      <div className={cn("photo-zoom relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift lg:col-span-7", i % 2 && "lg:order-2")}>
                        <Image src={m.src} alt={m.alt} fill sizes="(min-width:1024px) 55vw, 90vw" className="object-cover" />
                      </div>
                    )}
                    <div className={cn(m ? "lg:col-span-5" : "lg:col-span-12", i % 2 && "lg:order-1")}>
                      <span className="font-heading text-5xl font-extrabold text-gold/70">0{i + 1}</span>
                      <h2 className="mt-3 text-3xl font-bold text-forest">{f.title}</h2>
                      <p className="mt-4 text-lg text-ink-soft">{f.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </Container>
        </section>
      )}
      <PageCTA />
    </>
  );
}
