import Link from "next/link";
import { ArrowRight, ChevronDown, Gift, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryBento } from "@/components/public/GalleryBento";
import { Marquee } from "@/components/public/Marquee";
import { SectionHead } from "@/components/public/SectionHead";
import { StarDot, StarOutline } from "@/components/public/StarOutline";
import { TeacherCard } from "@/components/public/TeacherCard";
import { WaIcon } from "@/components/public/WhatsAppFab";
import { contentPublished, contactInfo, admissionAges, schoolFacts, siteConfig, studentStats, welcomeTagline, whatsappLink } from "@/content/site";
import { specialOffer } from "@/content/programs";
import { getFacilities, getNewsList, getProfileContent, getProgramHighlights, getTeachers } from "@/lib/content/sources";
import { values } from "@/content/profile";


import { formatDate } from "@/content/news";
import { getMedia } from "@/content/media";
import Image from "next/image";

const ticker = ["Religius", "Humanis", "Raudhatul Athfal", "RA A", "RA B", "Bojonegoro"];

export default async function HomePage() {
  const [latestNewsAll, teachers, facilities, profile, highlights] = await Promise.all([
    getNewsList(),
    getTeachers(),
    getFacilities(),
    getProfileContent(),
    getProgramHighlights(),
  ]);
  const latestNews = latestNewsAll.slice(0, 3);
  const { programs: featuredPrograms, advantages } = highlights;
  return (
    <>
      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
        <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_20%_10%,#3a6652_0%,#244b3a_50%,#183226_100%)]" />
        <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
        <StarOutline className="anim-spin-slow pointer-events-none absolute -left-48 -top-48 -z-10 size-[44rem] text-gold/20" />

        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="stagger lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]">
              <span className="rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-gold">Raudhatul Athfal</span>
              <span className="rounded-full border border-ivory/20 px-4 py-1.5 text-ivory/80">Bojonegoro, Jawa Timur</span>
            </div>
            <h1 className="mt-7 text-[2.35rem] font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
              Selamat Datang di
              <span className="block">RA Islamic Cendekia</span>
              <span className="block text-gold">Bojonegoro</span>
            </h1>
            <p className="mt-5 font-heading text-xl italic text-sage sm:text-2xl">{siteConfig.tagline}</p>
            <p className="mt-5 max-w-xl text-base text-ivory/75 sm:text-lg">
              Kenali sekolah kami, lihat kegiatan anak-anak, dan daftarkan putra-putri Anda secara online.
            </p>
            <p className="mt-3 max-w-xl text-sm italic text-ivory/60">{welcomeTagline.id}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/profil" variant="gold" size="lg">
                Jelajahi Sekolah <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/ppdb" variant="outline" size="lg" className="border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest-deep">
                Pendaftaran
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <Parallax speed={0.05}>
              <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[34rem]">
                <StarOutline className="anim-float absolute -right-10 -top-10 size-44 text-gold/60" />
                <div className="absolute right-0 top-0 h-[68%] w-[82%] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-ivory/15">
                  <div className="anim-kenburns relative h-full w-full">
                    <Photo id="wisuda" sizes="(min-width:1024px) 30rem, 90vw" priority position="center 40%" />
                  </div>
                </div>
                <div className="absolute bottom-[4%] left-0 h-[44%] w-[52%] overflow-hidden rounded-[1.6rem] border-4 border-forest-deep shadow-2xl">
                  <Photo id="kbm-2" sizes="(min-width:1024px) 18rem, 50vw" />
                </div>
                <div className="absolute bottom-0 right-[4%] h-[30%] w-[34%] overflow-hidden rounded-[1.4rem] border-4 border-forest-deep shadow-2xl">
                  <Photo id="hari-pramuka" sizes="12rem" />
                </div>
                <div className="anim-float absolute left-[2%] top-[16%] rounded-2xl bg-ivory px-4 py-3 text-forest-deep shadow-lift [animation-delay:-3s]">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">Kelompok belajar</p>
                  <p className="font-heading text-lg font-extrabold leading-tight">RA A · RA B</p>
                </div>
              </div>
            </Parallax>
          </div>
        </Container>

        <a href="#mengenal" aria-label="Gulir ke bawah" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-sage/80 transition-colors hover:text-gold lg:flex">
          Scroll <ChevronDown className="size-4" />
        </a>
      </section>

      {/* 2. STRIP IDENTITAS */}
      <Marquee items={ticker} />

      {/* 3. PENGANTAR PROFIL */}
      <section id="mengenal" className="scroll-mt-20 py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-sage-light" />
              <div aria-hidden className="absolute -inset-3 -rotate-2 rounded-[2.5rem] border border-gold/60" />
              <div className="photo-zoom relative aspect-[4/4.6] overflow-hidden rounded-[2.2rem] shadow-lift">
                <Photo id="lomba-mewarnai" sizes="(min-width:1024px) 28rem, 90vw" position="center 40%" />
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Mengenal Kami"
                title="Tempat anak-anak tumbuh dengan religius dan humanis."
                description={`${siteConfig.name} adalah lembaga pendidikan anak usia dini (Raudhatul Athfal) di Kabupaten Bojonegoro, berdiri sejak ${schoolFacts.berdiri.value}, dengan dua kelompok belajar: RA A dan RA B.`}
              />
            </Reveal>
            <Reveal delay={120}>
              <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-sand bg-sand">
                {[
                  { k: "RA A", v: studentStats.raA },
                  { k: "RA B", v: studentStats.raB },
                  { k: "Siswa aktif", v: studentStats.total },
                ].map((i, idx) => (
                  <div key={i.k} className={idx === 2 ? "bg-forest p-5 text-ivory sm:p-7" : "bg-white p-5 sm:p-7"}>
                    <dt className={`text-[0.65rem] font-semibold uppercase tracking-[0.16em] sm:text-xs ${idx === 2 ? "text-gold" : "text-gold-deep"}`}>{i.k}</dt>
                    <dd className="mt-2 font-heading text-4xl font-extrabold sm:text-5xl">
                      <CountUp to={i.v} /> <span className="text-sm font-semibold opacity-60">anak</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <ButtonLink href="/profil" variant="outline">
                  Selengkapnya tentang sekolah <ArrowRight className="size-4" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4. SAMBUTAN KEPALA RA */}
      {contentPublished.headmasterWelcome && (
        <section className="relative overflow-hidden bg-sand/70 py-20 sm:py-28">
          <div aria-hidden className="bg-star absolute inset-0 opacity-60" />
          <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="relative mx-auto max-w-xs">
                <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full rounded-t-[10rem] rounded-b-3xl border border-gold" />
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10rem] rounded-b-3xl bg-sage-light shadow-lift">
                  <Photo id="kepala-ra" sizes="20rem" position="center 15%" priority={false} />
                </div>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={100}>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-deep">
                <span aria-hidden className="h-px w-8 bg-current" />
                Sambutan Kepala RA
              </p>
              <blockquote className="mt-6 font-heading text-2xl font-semibold leading-snug text-forest sm:text-[1.9rem]">
                <span aria-hidden className="mr-1 text-5xl leading-none text-gold">“</span>
                {profile.welcomeExcerpt}
              </blockquote>
              <p className="mt-8 font-heading text-lg font-bold text-forest">{profile.headmasterName}</p>
              <p className="text-sm text-ink-soft">{profile.headmasterRole}</p>
              <div className="mt-8">
                <ButtonLink href="/profil#sambutan" variant="outline">
                  Baca sambutan lengkap <ArrowRight className="size-4" />
                </ButtonLink>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* 5. VISI DAN MISI */}
      {contentPublished.visionMission && (
        <section className="relative isolate overflow-hidden bg-forest py-20 text-ivory sm:py-28">
          <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
          <Container>
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-6">
                <SectionHeading eyebrow="Visi Kami" tone="light" title="Arah yang kami tuju bersama." />
                <p className="mt-8 border-l-2 border-gold pl-6 font-heading text-xl font-medium leading-relaxed text-ivory/95 sm:text-2xl">
                  {profile.vision}
                </p>
                <div className="mt-9">
                  <ButtonLink href="/profil/visi-misi" variant="light">
                    Lihat visi dan misi lengkap <ArrowRight className="size-4" />
                  </ButtonLink>
                </div>
              </Reveal>
              <ol className="space-y-5 lg:col-span-6">
                {values.map((v, i) => (
                  <Reveal as="li" key={v.title} delay={i * 110}>
                    <div className="group flex gap-5 rounded-3xl border border-ivory/12 bg-ivory/[0.04] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:bg-ivory/[0.07]">
                      <span className="font-heading text-4xl font-extrabold text-gold/80">0{i + 1}</span>
                      <div>
                        <h3 className="text-xl font-bold">{v.title}</h3>
                        <p className="mt-2 text-[0.95rem] text-ivory/70">{v.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
                <li className="pl-1 text-sm text-ivory/55">{profile.missions.length} misi pendidikan dijelaskan di halaman Visi dan Misi.</li>
              </ol>
            </div>
          </Container>
        </section>
      )}

      {/* 6. KEPALA RA DAN GURU */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHead eyebrow="Tenaga Pendidik" title="Dampingi tumbuh kembang anak bersama kami." href="/guru" hrefLabel="Kenali semua guru" />
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {teachers.map((t, i) => (
              <Reveal key={t.id} delay={i * 110} className={i === 1 ? "sm:translate-y-10" : i === 2 ? "sm:translate-y-4" : ""}>
                <TeacherCard teacher={t} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 6b. FASILITAS (tampil otomatis bila data terverifikasi tersedia) */}
      {facilities.length > 0 && (
        <section className="bg-sand/60 py-20 sm:py-28">
          <Container>
            <Reveal>
              <SectionHead eyebrow="Fasilitas" title="Sarana untuk belajar dan bermain." href="/fasilitas" hrefLabel="Lihat semua fasilitas" />
            </Reveal>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.slice(0, 3).map((f, i) => {
                const m = f.photoId ? getMedia(f.photoId) : undefined;
                return (
                  <Reveal as="li" key={f.id} delay={i * 90}>
                    <div className="photo-zoom overflow-hidden rounded-3xl bg-white shadow-soft">
                      {m && (
                        <div className="relative aspect-[4/3]">
                          <Image src={m.src} alt={m.alt} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
                        </div>
                      )}
                      <div className="p-6">
                        <h3 className="font-heading text-lg font-bold text-forest">{f.title}</h3>
                        <p className="mt-2 text-sm text-ink-soft">{f.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {/* 7. GALERI KEGIATAN */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHead eyebrow="Momen Bersama" title="Kegiatan yang penuh makna." href="/galeri" hrefLabel="Lihat semua foto" />
          </Reveal>
          <div className="mt-12">
            <GalleryBento />
          </div>
        </Container>
      </section>

      {/* 7b. BERITA (tampil otomatis bila sudah ada berita) */}
      {latestNews.length > 0 && (
        <section className="py-20 sm:py-28">
          <Container>
            <Reveal>
              <SectionHead eyebrow="Terkini" title="Berita dan pengumuman." href="/berita" hrefLabel="Semua berita" />
            </Reveal>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {latestNews.map((n, i) => (
                <Reveal as="li" key={n.slug} delay={i * 90}>
                  <Link href={`/berita/${n.slug}`} className="group block h-full rounded-3xl border border-sand bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">{[n.category, formatDate(n.publishedAt)].filter(Boolean).join(" · ")}</p>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-forest">{n.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm text-ink-soft">{n.excerpt}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* 7c. PROGRAM UNGGULAN DAN KEUNGGULAN */}
      <section className="bg-sand/60 py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="Program Unggulan" title="Pembelajaran yang membentuk anak secara utuh." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {featuredPrograms.map((x, i) => (
                <Reveal as="li" key={x.id} delay={(i % 2) * 80}>
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-sand bg-white px-5 py-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-gold/60">
                    <StarDot className="size-3 shrink-0 text-gold" />
                    <span className="font-semibold text-forest">{x.title}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/program" variant="outline">Lihat program dan kegiatan</ButtonLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={120}>
            <SectionHeading eyebrow="Keunggulan Kami" title="Alasan memilih RA ICB." />
            <ol className="mt-8 space-y-3">
              {advantages.map((x, i) => (
                <li key={x.id} className="flex gap-4 rounded-2xl bg-forest p-5 text-ivory">
                  <span className="font-heading text-2xl font-extrabold text-gold">0{i + 1}</span>
                  <span className="pt-1 font-semibold">{x.title}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-5 py-2.5 text-sm font-bold text-gold-deep">
              <Gift aria-hidden className="size-4" /> {specialOffer}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 8. BANNER PPDB */}
      <section className="relative isolate overflow-hidden bg-forest-deep py-20 text-ivory sm:py-28">
        <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
        <StarOutline className="anim-spin-slow pointer-events-none absolute -right-40 -top-40 -z-10 size-[34rem] text-gold/20" />
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <span aria-hidden className="h-px w-8 bg-current" /> Pendaftaran Peserta Didik Baru
            </p>
            <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">Jadilah bagian dari keluarga besar RA ICB.</h2>
            <p className="mt-5 max-w-xl text-ivory/70">
              Daftar secara online dalam beberapa langkah. Setelah mendaftar, admin kami akan menghubungi Anda melalui WhatsApp.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/ppdb/daftar" variant="gold" size="lg">Daftar Sekarang</ButtonLink>
              <ButtonLink href="/ppdb" variant="outline" size="lg" className="border-ivory/35 text-ivory hover:bg-ivory hover:text-forest-deep">
                Informasi PPDB
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <ul className="space-y-3">
              {[
                { g: "RA A", a: admissionAges.raA.label },
                { g: "RA B", a: admissionAges.raB.label },
              ].map((x) => (
                <li key={x.g} className="flex items-center justify-between rounded-2xl border border-ivory/15 bg-ivory/[0.05] px-6 py-5 backdrop-blur-sm transition duration-300 hover:border-gold/60">
                  <span className="font-heading text-2xl font-extrabold">{x.g}</span>
                  <span className="text-right">
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold">Usia</span>
                    <span className="font-semibold">{x.a}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 9. KONTAK DAN LOKASI */}
      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="Hubungi Kami" title="Mari berkunjung dan berbincang." description="Kami senang menjawab pertanyaan Anda tentang sekolah dan pendaftaran." />
            <ul className="mt-9 space-y-5">
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-light text-forest"><MapPin className="size-5" /></span>
                <div>
                  <p className="font-heading font-bold text-forest">Alamat</p>
                  <p className="text-ink-soft">{contactInfo.address.value}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366]/15 text-[#128c4a]"><WaIcon className="size-5" /></span>
                <div>
                  <p className="font-heading font-bold text-forest">WhatsApp Admin</p>
                  <p className="text-ink-soft">{contactInfo.phone.display}</p>
                </div>
              </li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-7 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1fbd5b]"
              >
                <WaIcon className="size-5" /> Chat via WhatsApp
              </a>
              <ButtonLink href="/kontak" variant="outline">Halaman kontak</ButtonLink>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={100}>
            <Link href="/guru" className="photo-zoom group relative block aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
              <Photo id="upgrading-guru" sizes="(min-width:1024px) 36rem, 90vw" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <span className="mb-2 block h-0.5 w-8 bg-gold" />
                <span className="font-heading text-lg font-bold">Upgrading Guru RA se-Kecamatan Bojonegoro</span>
                <span className="block text-sm text-ivory/75">Dokumentasi kegiatan guru RA ICB</span>
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
