import { Sprout } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/content/site";
import { WaIcon } from "./WhatsAppFab";

/** Tampilan resmi saat konten belum tersedia (tidak ada isi karangan). */
export function PublicEmpty({ title, text, waMessage }: { title: string; text: string; waMessage?: string }) {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-2xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-sand bg-white p-10 text-center shadow-soft sm:p-14">
            <div aria-hidden className="bg-star absolute inset-0 opacity-50" />
            <div className="relative">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-sage-light text-forest">
                <Sprout className="size-7" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-forest">{title}</h2>
              <p className="mx-auto mt-3 max-w-md text-ink-soft">{text}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#25d366] px-6 text-[0.95rem] font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1fbd5b]"
                >
                  <WaIcon className="size-5" /> Tanya admin
                </a>
                <ButtonLink href="/" variant="outline">Kembali ke beranda</ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
