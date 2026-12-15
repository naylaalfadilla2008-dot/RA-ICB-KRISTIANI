import { isDev } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Construction } from "lucide-react";

/**
 * Catatan pengembangan (hanya tampil di `npm run dev`).
 * Di production halaman yang belum dibangun menampilkan pesan netral.
 */
export function StageNote({ stage, children }: { stage: number; children?: React.ReactNode }) {
  if (!isDev) {
    return (
      <section className="py-24">
        <Container className="max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-forest">Halaman sedang disiapkan</h2>
          <p className="mt-3 text-ink-soft">Informasi pada halaman ini akan segera tersedia. Terima kasih atas kesabaran Anda.</p>
        </Container>
      </section>
    );
  }
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <div className="rounded-2xl border border-dashed border-gold/60 bg-white p-8 shadow-soft">
          <div className="flex items-center gap-3 text-gold-deep">
            <Construction className="size-5" aria-hidden />
            <p className="text-sm font-semibold uppercase tracking-wider">Catatan pengembangan (hanya terlihat di mode dev)</p>
          </div>
          <p className="mt-4 text-lg font-semibold text-forest">Halaman ini dibangun pada Tahap {stage}.</p>
          <p className="mt-2 text-ink-soft">
            Kerangka, rute, navigasi, dan banner sudah berfungsi. Isi halaman lengkap menyusul sesuai PRD bab 16.
          </p>
          {children && <div className="mt-4 text-sm text-ink-soft">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
