import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardCheck, FileText, Search } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { WaIcon } from "@/components/public/WhatsAppFab";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { admissionAges, contactInfo, whatsappLink } from "@/content/site";
import { ppdbAskMessage, upcomingAcademicYear } from "@/lib/validations/ppdb";

export const metadata: Metadata = {
  title: "Informasi PPDB",
  description: "Informasi pendaftaran peserta didik baru RA Islamic Cendekia Bojonegoro.",
};

const steps = [
  { icon: FileText, title: "Isi formulir", text: "Lengkapi data calon siswa dan wali, lalu unggah pas foto 3x4. Akta kelahiran dan Kartu Keluarga dapat diunggah bila ada." },
  { icon: ClipboardCheck, title: "Catat nomor pendaftaran", text: "Setelah terkirim, Anda menerima nomor pendaftaran. Simpan nomor itu untuk mengecek status." },
  { icon: WaIcon, title: "Hubungi admin", text: "Tekan tombol WhatsApp di halaman berhasil. Informasi biaya dan langkah selanjutnya disampaikan admin." },
  { icon: Search, title: "Cek status", text: "Pantau status pendaftaran kapan saja dengan nomor pendaftaran." },
];

const documents = [
  "Fotokopi Kartu Keluarga",
  "Fotokopi akta kelahiran",
  "Pas foto 3x4",
  "KTP orang tua (ayah dan ibu)",
  "Mengisi formulir pendaftaran",
];

export default function PpdbInfoPage() {
  const ay = upcomingAcademicYear();
  return (
    <>
      <PageHero
        title="Pendaftaran Peserta Didik Baru"
        eyebrow="PPDB"
        description={`Pendaftaran online tahun ajaran ${ay.label} untuk RA A dan RA B.`}
        crumbs={[{ label: "PPDB" }]}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Kelompok Belajar"
                title="Usia anak dan pilihan kelompok."
                description="Sistem menyarankan kelompok dari tanggal lahir anak. Keputusan akhir tetap oleh admin sekolah."
              />
            </Reveal>
            <Reveal delay={100}>
              <ul className="mt-8 space-y-4">
                {[
                  { g: "RA A", r: admissionAges.raA.label, note: "Kelompok untuk usia awal" },
                  { g: "RA B", r: admissionAges.raB.label, note: "Kelompok untuk usia lanjut" },
                ].map((x) => (
                  <li key={x.g} className="flex items-center justify-between rounded-2xl border border-sand bg-white px-6 py-5 shadow-soft">
                    <div>
                      <p className="font-heading text-xl font-extrabold text-forest">{x.g}</p>
                      <p className="text-sm text-ink-soft">{x.note}</p>
                    </div>
                    <span className="text-right">
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">Usia</span>
                      <span className="font-semibold text-forest">{x.r}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
                <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                Usia dihitung per tanggal 1 Juli {ay.year}. Bila di luar rentang, pendaftaran tetap dapat dikirim dan ditinjau admin.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-8 rounded-2xl bg-sand/70 p-6">
                <h2 className="font-heading text-lg font-bold text-forest">Syarat pendaftaran</h2>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {documents.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-soft">
                  Fotokopi KK, akta, dan KTP dapat dibawa langsung ke sekolah atau diunggah dalam formulir bila tersedia.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading eyebrow="Alur Pendaftaran" title="Empat langkah mudah." />
            </Reveal>
            <ol className="mt-8 space-y-4">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <Reveal as="li" key={s.title} delay={i * 90}>
                    <div className="group flex gap-5 rounded-3xl border border-sand bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lift">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-light text-forest transition group-hover:bg-forest group-hover:text-ivory">
                        <Icon className="size-6" />
                      </span>
                      <div>
                        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">Langkah {i + 1}</p>
                        <h3 className="mt-1 font-heading text-lg font-bold text-forest">{s.title}</h3>
                        <p className="mt-1.5 text-sm text-ink-soft">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ol>

            <Reveal delay={120}>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/ppdb/daftar" size="lg" variant="primary">
                  Mulai Daftar <ArrowRight className="size-5" />
                </ButtonLink>
                <ButtonLink href="/ppdb/cek-status" size="lg" variant="outline">
                  Cek Status
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-forest py-16 text-ivory sm:py-20">
        <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Ada pertanyaan?</p>
            <h2 className="mt-3 max-w-xl text-2xl font-extrabold sm:text-3xl">Admin sekolah siap membantu lewat WhatsApp.</h2>
            <p className="mt-2 text-ivory/70">Informasi biaya, jadwal, dan kunjungan sekolah dapat ditanyakan langsung.</p>
          </Reveal>
          <Reveal delay={100}>
            <a
              href={whatsappLink(ppdbAskMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-7 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1fbd5b]"
            >
              <WaIcon className="size-5" /> Tanya admin ({contactInfo.phone.display})
            </a>
          </Reveal>
        </Container>
      </section>

      <section className="py-12">
        <Container className="text-center text-sm text-ink-soft">
          <p>
            Data anak dan wali tersimpan aman dan hanya diakses admin sekolah.{" "}
            <Link href="/kontak" className="font-semibold text-forest underline-offset-4 hover:underline">
              Halaman kontak
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
