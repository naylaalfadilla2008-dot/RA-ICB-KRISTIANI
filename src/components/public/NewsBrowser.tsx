"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type NewsCard = { slug: string; title: string; excerpt: string; category: string; date: string; cover?: { src: string; alt: string }; featured?: boolean };

function Cover({ n, sizes }: { n: NewsCard; sizes: string }) {
  return n.cover ? (
    <Image src={n.cover.src} alt={n.cover.alt} fill sizes={sizes} className="object-cover" />
  ) : (
    <div aria-hidden className="bg-star absolute inset-0 bg-sage-light" />
  );
}

export function NewsBrowser({ items }: { items: NewsCard[] }) {
  const cats = useMemo(() => [...new Set(items.map((i) => i.category))], [items]);
  const [cat, setCat] = useState("Semua");
  const list = cat === "Semua" ? items : items.filter((i) => i.category === cat);
  const featured = cat === "Semua" ? list.find((i) => i.featured) ?? list[0] : undefined;
  const rest = featured ? list.filter((i) => i !== featured) : list;

  return (
    <div>
      {cats.length > 1 && (
        <div role="group" aria-label="Filter kategori" className="mb-10 flex flex-wrap gap-2">
          {["Semua", ...cats].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={cn("rounded-full border px-5 py-2 text-sm font-semibold transition", cat === c ? "border-forest bg-forest text-ivory" : "border-sand bg-white text-forest hover:border-forest/40")}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {featured && (
        <Link href={`/berita/${featured.slug}`} className="photo-zoom group grid overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-300 hover:shadow-lift lg:grid-cols-12">
          <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[22rem]">
            <Cover n={featured} sizes="(min-width:1024px) 55vw, 100vw" />
            <span className="absolute left-5 top-5 rounded-full bg-gold px-3.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-forest-deep">Unggulan</span>
          </div>
          <div className="flex flex-col justify-center p-8 lg:col-span-5 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">{[featured.category, featured.date].filter(Boolean).join(" · ")}</p>
            <h2 className="mt-4 text-2xl font-bold text-forest sm:text-3xl">{featured.title}</h2>
            <p className="mt-4 text-ink-soft">{featured.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-forest">Baca selengkapnya <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
          </div>
        </Link>
      )}

      <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", featured && "mt-8")}>
        {rest.map((n) => (
          <li key={n.slug} className="[animation:fade-up_0.5s_var(--ease-soft)_both]">
            <Link href={`/berita/${n.slug}`} className="photo-zoom group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="relative aspect-[16/10]">
                <Cover n={n} sizes="(min-width:1024px) 30vw, 90vw" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">{[n.category, n.date].filter(Boolean).join(" · ")}</p>
                <h3 className="mt-3 text-lg font-bold leading-snug text-forest">{n.title}</h3>
                <p className="mt-3 line-clamp-3 flex-1 text-sm text-ink-soft">{n.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest">Baca <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
