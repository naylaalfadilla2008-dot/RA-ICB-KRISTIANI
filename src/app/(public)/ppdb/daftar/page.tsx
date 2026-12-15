import type { Metadata } from "next";
import { PageHero } from "@/components/public/PageHero";
import { RegistrationForm } from "@/components/public/RegistrationForm";
import { Container } from "@/components/ui/Container";
import { upcomingAcademicYear } from "@/lib/validations/ppdb";

export const metadata: Metadata = { title: "Formulir Pendaftaran", description: "Formulir pendaftaran peserta didik baru RA Islamic Cendekia Bojonegoro." };

export default function DaftarPage() {
  const ay = upcomingAcademicYear();
  return (
    <>
      <PageHero
        title="Formulir Pendaftaran"
        eyebrow="PPDB"
        description={`Tahun ajaran ${ay.label}. Isi tiga langkah: data anak, data wali, lalu dokumen.`}
        crumbs={[{ label: "PPDB", href: "/ppdb" }, { label: "Daftar" }]}
      />
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <RegistrationForm />
        </Container>
      </section>
    </>
  );
}
