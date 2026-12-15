import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { formatDate } from "@/content/news";
import { getMedia } from "@/content/media";
import { getNewsBySlug, getNewsList } from "@/lib/content/sources";

// Berita bisa ditambah admin kapan saja; halaman detail dirender per request.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = await getNewsBySlug(slug);
  return n ? { title: n.title, description: n.excerpt } : { title: "Berita" };
}

export default async function BeritaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = await getNewsBySlug(slug);
  if (!n) notFound();
  const m = n.coverPhotoId ? getMedia(n.coverPhotoId) : undefined;
  const related = (await getNewsList()).filter((x) => x.slug !== n.slug).slice(0, 3);

  return (
    <>
      <PageHero title={n.title} eyebrow={[n.category, formatDate(n.publishedAt)].filter(Boolean).join(" · ")} crumbs={[{ label: "Berita", href: "/berita" }, { label: "Detail" }]} />
      <article className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          {m && (
            <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={m.src} alt={m.alt} fill priority sizes="(min-width:768px) 48rem, 92vw" className="object-cover" />
            </div>
          )}
          <div className="space-y-6 text-lg leading-relaxed text-charcoal/90">
            {n.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {n.albumSlug && (
            <div className="mt-10">
              <ButtonLink href={`/galeri/${n.albumSlug}`} variant="outline">
                Lihat album foto <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          )}
        </Container>
      </article>
      {related.length > 0 && (
        <section className="border-t border-sand bg-sand/50 py-16 sm:py-20">
          <Container>
            <SectionRelated items={related} />
          </Container>
        </section>
      )}
      <PageCTA />
    </>
  );
}

function SectionRelated({ items }: { items: { slug: string; title: string; category: string; excerpt: string }[] }) {
  return (
    <>
      <h2 className="font-heading text-2xl font-bold text-forest">Berita lainnya</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {items.map((r, i) => (
          <li key={r.slug}>
            <Link href={`/berita/${r.slug}`} className="group block h-full rounded-3xl border border-sand bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift" style={{ transitionDelay: `${i * 40}ms` }}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">{r.category}</p>
              <h3 className="mt-2 font-heading text-lg font-bold text-forest group-hover:underline">{r.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{r.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
