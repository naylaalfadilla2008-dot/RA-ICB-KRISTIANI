import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory py-20">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-8xl font-extrabold text-gold/70">404</p>
        <h1 className="mt-4 text-3xl font-bold text-forest">Halaman tidak ditemukan</h1>
        <p className="mt-3 text-ink-soft">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Kembali ke beranda</ButtonLink>
          <ButtonLink href="/kontak" variant="outline">Hubungi sekolah</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
