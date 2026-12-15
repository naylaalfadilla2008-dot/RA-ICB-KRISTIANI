import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { StarOutline } from "./StarOutline";

export function PageCTA({ title = "Daftarkan putra-putri Anda di RA ICB." }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest py-16 text-ivory sm:py-20">
      <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
      <StarOutline className="anim-spin-slow pointer-events-none absolute -right-32 -top-32 -z-10 size-[28rem] text-gold/20" />
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Pendaftaran Peserta Didik Baru</p>
          <h2 className="mt-3 max-w-xl text-2xl font-extrabold sm:text-4xl">{title}</h2>
        </Reveal>
        <Reveal delay={100} className="flex flex-wrap gap-3">
          <ButtonLink href="/ppdb/daftar" variant="gold" size="lg">Daftar Sekarang</ButtonLink>
          <ButtonLink href="/ppdb" variant="outline" size="lg" className="border-ivory/35 text-ivory hover:bg-ivory hover:text-forest-deep">Informasi PPDB</ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
