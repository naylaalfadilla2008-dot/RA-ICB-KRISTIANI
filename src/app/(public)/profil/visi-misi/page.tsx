import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/public/PageHero";
import { StarDot, StarOutline } from "@/components/public/StarOutline";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { contentPublished } from "@/content/site";
import { values } from "@/content/profile";
import { getProfileContent } from "@/lib/content/sources";

export const metadata: Metadata = {
  title: "Visi dan Misi",
  description: "Visi, misi, dan nilai pendidikan RA Islamic Cendekia Bojonegoro.",
};

export default async function VisiMisiPage() {
  if (!contentPublished.visionMission && process.env.NODE_ENV === "production") notFound();
  const { vision, missions } = await getProfileContent();
  return (
    <>
      <PageHero
        title="Visi dan Misi"
        eyebrow="Profil"
        description="Arah dan komitmen kami dalam mendidik anak usia dini."
        crumbs={[{ label: "Profil", href: "/profil" }, { label: "Visi dan Misi" }]}
      />

      <section className="relative isolate overflow-hidden py-20 sm:py-28">
        <StarOutline className="anim-spin-slow pointer-events-none absolute -right-48 top-0 -z-10 size-[40rem] text-gold/25" />
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="mb-6 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              <span aria-hidden className="h-px w-8 bg-current" /> Visi <span aria-hidden className="h-px w-8 bg-current" />
            </p>
            <p className="font-heading text-2xl font-bold leading-snug text-forest sm:text-4xl">
              <span aria-hidden className="text-gold">“</span>
              {vision}
              <span aria-hidden className="text-gold">”</span>
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-forest py-20 text-ivory sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Misi" tone="light" title="Enam langkah kami mewujudkan visi." />
              <div className="photo-zoom relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl lg:block">
                <Photo id="kbm-3" sizes="22rem" />
              </div>
            </div>
          </Reveal>
          <ol className="lg:col-span-8">
            {missions.map((m, i) => (
              <Reveal as="li" key={i} delay={(i % 3) * 70} className="mission-row group" >
                <div
                  className="relative flex gap-6 border-b border-ivory/15 py-7 first:pt-0 last:border-b-0 sm:gap-8"
                  style={{ "--mission-delay": `${(i % 3) * 70 + 80}ms` } as React.CSSProperties}
                >
                  <span aria-hidden className="mission-num w-12 shrink-0 font-heading text-5xl font-extrabold leading-none text-gold/70 transition-colors duration-300 group-hover:text-gold sm:w-16 sm:text-6xl">
                    <span className="block">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="min-w-0 pt-1">
                    <p className="mission-text text-lg leading-relaxed text-ivory/90">{m}</p>
                    <span aria-hidden className="mission-rule mt-4 block h-px w-16 bg-gold/60" />
                  </div>
                  <StarDot aria-hidden className="mission-star absolute right-0 top-7 size-3 text-gold sm:size-4" />
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Nilai-Nilai Pendidikan" title="Nilai yang kami tumbuhkan." />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-[2rem] border border-sand bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="font-heading text-3xl font-extrabold text-gold">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-forest">{v.title}</h3>
                  <p className="mt-3 text-ink-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/guru">Kenali guru kami</ButtonLink>
            <ButtonLink href="/ppdb" variant="outline">Informasi PPDB</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
