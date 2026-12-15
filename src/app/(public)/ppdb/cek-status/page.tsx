import type { Metadata } from "next";
import { PageHero } from "@/components/public/PageHero";
import { StatusChecker } from "@/components/public/StatusChecker";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Cek Status Pendaftaran", description: "Periksa status pendaftaran PPDB RA Islamic Cendekia Bojonegoro dengan nomor pendaftaran." };

export default function CekStatusPage() {
  return (
    <>
      <PageHero
        title="Cek Status Pendaftaran"
        eyebrow="PPDB"
        description="Masukkan nomor pendaftaran untuk melihat perkembangannya."
        crumbs={[{ label: "PPDB", href: "/ppdb" }, { label: "Cek Status" }]}
      />
      <section className="py-12 sm:py-16">
        <Container className="max-w-2xl">
          <StatusChecker />
        </Container>
      </section>
    </>
  );
}
