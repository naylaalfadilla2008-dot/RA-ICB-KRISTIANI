import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { DevBadge } from "@/components/ui/DevBadge";
import { contactInfo, contentPublished, schoolFacts, showFact, siteConfig } from "@/content/site";
import { values, welcome } from "@/content/profile";
import { getProfileContent } from "@/lib/content/sources";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description: "Profil RA Islamic Cendekia Bojonegoro: identitas, sambutan Kepala RA, dan nilai-nilai pendidikan.",
};

export default async function ProfilPage() {
  const profile = await getProfileContent();
  const facts = [
    { k: "Nama", v: siteConfig.name, ok: true },
    { k: "Jenjang", v: schoolFacts.jenjang.value, ok: schoolFacts.jenjang.verified },
    { k: "Kelompok belajar", v: schoolFacts.kelompok.value, ok: schoolFacts.kelompok.verified },
    { k: "Tanggal berdiri", v: schoolFacts.berdiri.value, ok: schoolFacts.berdiri.verified },
    { k: "Status", v: schoolFacts.status.value, ok: schoolFacts.status.verified },
    { k: "NPSN", v: schoolFacts.npsn.value, ok: schoolFacts.npsn.verified },
    { k: "Akreditasi", v: schoolFacts.akreditasi.value, ok: schoolFacts.akreditasi.verified },
    { k: "Alamat", v: contactInfo.address.value, ok: contactInfo.address.verified },
  ].filter((f) => showFact(f.ok));

  return (
    <>
      <PageHero
        title="Profil Sekolah"
        eyebrow="Mengenal Kami"
        description="Lembaga pendidikan anak usia dini yang berupaya menghadirkan lingkungan belajar religius dan humanis."
        crumbs={[{ label: "Profil Sekolah" }]}
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading eyebrow="Tentang RA ICB" title="Religius dan humanis, sejak usia dini." />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/85">
              <p>
                {siteConfig.name} adalah lembaga pendidikan anak usia dini (Raudhatul Athfal) di Kabupaten Bojonegoro, Jawa Timur, berdiri sejak {schoolFacts.berdiri.value}. Sekolah ini memiliki dua kelompok belajar, yaitu RA A dan RA B.
              </p>
              <p>
                Identitas <em>religius dan humanis</em> yang tertulis pada logo sekolah menjadi dasar kami mendampingi anak: menumbuhkan kecintaan pada nilai-nilai keislaman, sekaligus menghargai keunikan setiap anak.
              </p>
            </div>
            <div className="photo-zoom relative mt-10 aspect-[16/10] overflow-hidden rounded-[2rem] shadow-lift">
              <Photo id="kbm-2" sizes="(min-width:1024px) 40rem, 90vw" />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={120}>
            <aside className="sticky top-28 rounded-[2rem] border border-sand bg-white p-8 shadow-soft">
              <h2 className="font-heading text-xl font-bold text-forest">Identitas Sekolah</h2>
              <span aria-hidden className="mt-3 block h-0.5 w-10 bg-gold" />
              <dl className="mt-6 divide-y divide-sand">
                {facts.map((f) => (
                  <div key={f.k} className="py-3.5">
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold-deep">{f.k}</dt>
                    <dd className="mt-1 text-charcoal">
                      {f.v}
                      {!f.ok && <DevBadge />}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </Container>
      </section>

      {contentPublished.headmasterWelcome && (
        <section id="sambutan" className="scroll-mt-20 bg-sand/70 py-20 sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="sticky top-28 mx-auto max-w-xs">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10rem] rounded-b-3xl bg-sage-light shadow-lift">
                  <Photo id="kepala-ra" sizes="20rem" position="center 15%" />
                </div>
                <p className="mt-6 font-heading text-lg font-bold text-forest">{profile.headmasterName}</p>
                <p className="text-sm text-ink-soft">{profile.headmasterRole}</p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              <SectionHeading eyebrow="Sambutan Kepala RA" title="Selamat datang di website kami." />
              <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-charcoal/90">
                <p className="font-semibold text-forest">{welcome.greeting}</p>
                {welcome.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                <p className="font-semibold text-forest">{welcome.closing}</p>
                <p className="pt-2">
                  <span className="block font-heading text-lg font-bold text-forest">{welcome.author}</span>
                  <span className="text-sm text-ink-soft">{welcome.role}</span>
                </p>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Nilai-Nilai Pendidikan" title="Tiga nilai yang kami tumbuhkan pada setiap anak." />
          </Reveal>
          <ol className="mt-14 divide-y divide-sand border-y border-sand">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80}>
                <div className="group grid gap-4 py-9 transition-colors duration-300 hover:bg-white/60 sm:grid-cols-12 sm:gap-8 sm:px-4">
                  <span className="font-heading text-5xl font-extrabold text-gold/70 sm:col-span-2">0{i + 1}</span>
                  <h3 className="text-2xl font-bold text-forest sm:col-span-4">{v.title}</h3>
                  <p className="text-ink-soft sm:col-span-6">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            {contentPublished.visionMission && (
              <ButtonLink href="/profil/visi-misi">Lihat visi dan misi <ArrowRight className="size-4" /></ButtonLink>
            )}
            <ButtonLink href="/guru" variant="outline">Kenali guru kami</ButtonLink>
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            Ingin mendaftarkan putra-putri Anda? <Link href="/ppdb" className="font-semibold text-forest underline-offset-4 hover:underline">Lihat informasi PPDB</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
