import type { Metadata } from "next";
import { PageHero } from "@/components/public/PageHero";
import { TeacherCard } from "@/components/public/TeacherCard";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { getProfileContent, getTeachers } from "@/lib/content/sources";
import { contentPublished } from "@/content/site";


export const metadata: Metadata = {
  title: "Kepala RA dan Guru",
  description: "Kenali Kepala RA dan guru RA Islamic Cendekia Bojonegoro.",
};

export default async function GuruPage() {
  const teachers = await getTeachers();
  const profile = await getProfileContent();
  const head = teachers.find((t) => t.head);
  const staff = teachers.filter((t) => !t.head);
  return (
    <>
      <PageHero
        title="Kepala RA dan Guru"
        eyebrow="Tenaga Pendidik"
        description="Pendidik yang mendampingi anak-anak belajar dan bertumbuh setiap hari."
        crumbs={[{ label: "Kepala RA dan Guru" }]}
      />

      {head && (
        <section className="py-20 sm:py-28">
          <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-sage-light" />
                <div className="photo-zoom relative aspect-[3/4] overflow-hidden rounded-[2.2rem] shadow-lift">
                  <Photo id={head.photoId} sizes="(min-width:1024px) 26rem, 90vw" position="center 15%" priority />
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <SectionHeading eyebrow="Kepala RA" title={head.name} />
              <p className="mt-2 text-lg font-medium text-gold-deep">{profile.headmasterRole}</p>
              {contentPublished.headmasterWelcome && (
                <>
                  <p className="mt-8 border-l-2 border-gold pl-6 font-heading text-xl leading-relaxed text-forest">
                    {profile.welcomeExcerpt}
                  </p>
                  <div className="mt-8">
                    <ButtonLink href="/profil#sambutan" variant="outline">Baca sambutan lengkap</ButtonLink>
                  </div>
                </>
              )}
            </Reveal>
          </Container>
        </section>
      )}

      <section className="bg-sand/70 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Guru" title="Guru RA Islamic Cendekia." />
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:max-w-3xl lg:gap-14">
            {staff.map((t, i) => (
              <Reveal key={t.id} delay={i * 110}>
                <TeacherCard teacher={t} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
