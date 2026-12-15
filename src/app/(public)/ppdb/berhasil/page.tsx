import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Pendaftaran Terkirim", robots: { index: false, follow: false } };

/**
 * Halaman ini dibuka langsung setelah pendaftaran. Nomor pendaftaran ditampilkan
 * oleh formulir (di /ppdb/daftar) karena hanya pendaftar yang boleh melihatnya,
 * tanpa disimpan di URL agar tidak bocor lewat riwayat browser.
 */
export default function BerhasilPage() {
  return (
    <>
      <PageHero
        title="Pendaftaran Terkirim"
        eyebrow="PPDB"
        description="Terima kasih sudah mendaftarkan putra-putri Anda."
        crumbs={[{ label: "PPDB", href: "/ppdb" }, { label: "Berhasil" }]}
      />
      <section className="py-16 sm:py-24">
        <Container className="max-w-xl">
          <div className="rounded-[2rem] border border-sand bg-white p-8 text-center shadow-soft sm:p-12">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#25d366]/15 text-[#128c4a]">
              <CircleCheck className="size-8" />
            </span>
            <h2 className="mt-6 text-2xl font-extrabold text-forest">Nomor pendaftaran Anda</h2>
            <p className="mt-2 text-ink-soft">
              Nomor pendaftaran ditampilkan di halaman formulir tepat setelah Anda menekan Kirim Pendaftaran. Catat nomornya, lalu hubungi admin.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/ppdb/daftar">Kembali ke formulir</ButtonLink>
              <ButtonLink href="/ppdb/cek-status" variant="outline">Cek Status</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
