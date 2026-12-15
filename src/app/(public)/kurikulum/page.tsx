import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { PublicEmpty } from "@/components/public/PublicEmpty";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { curriculum } from "@/content/curriculum";

export const metadata: Metadata = { title: "Kurikulum", description: "Kurikulum RA Islamic Cendekia Bojonegoro." };

export default function KurikulumPage() {
  return (
    <>
      <PageHero title="Kurikulum" eyebrow="Informasi" description="Arah dan struktur pembelajaran di RA Islamic Cendekia Bojonegoro." crumbs={[{ label: "Kurikulum" }]} />
      {curriculum.length === 0 ? (
        <PublicEmpty
          title="Informasi kurikulum segera tersedia"
          text="Penjelasan kurikulum akan ditampilkan setelah dokumen resmi sekolah tersedia."
          waMessage="Assalamu'alaikum, saya ingin menanyakan kurikulum di RA Islamic Cendekia Bojonegoro."
        />
      ) : (
        <section className="py-16 sm:py-24">
          <Container className="max-w-4xl">
            <ol className="divide-y divide-sand border-y border-sand">
              {curriculum.map((s, i) => (
                <Reveal as="li" key={s.id}>
                  <article className="grid gap-4 py-10 sm:grid-cols-12 sm:gap-8">
                    <span className="font-heading text-5xl font-extrabold text-gold/70 sm:col-span-2">0{i + 1}</span>
                    <div className="sm:col-span-10">
                      <h2 className="text-2xl font-bold text-forest">{s.title}</h2>
                      <div className="mt-4 space-y-4 text-ink-soft">
                        {s.paragraphs.map((p) => (
                          <p key={p.slice(0, 20)}>{p}</p>
                        ))}
                      </div>
                      {s.documentUrl && (
                        <a href={s.documentUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold text-forest underline-offset-4 hover:underline">
                          <Download className="size-4" /> Unduh dokumen
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}
      <PageCTA />
    </>
  );
}
