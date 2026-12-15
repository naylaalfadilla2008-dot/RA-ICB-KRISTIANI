"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Images } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlbumCard = { slug: string; title: string; category: string; cover: { src: string; alt: string }; count: number };

/** Daftar album dengan filter kategori. Grid asimetris: kartu pertama dan setiap kelipatan 5 lebih besar. */
export function GalleryBrowser({ albums, categories }: { albums: AlbumCard[]; categories: string[] }) {
  const [cat, setCat] = useState<string>("Semua");
  const shown = useMemo(() => (cat === "Semua" ? albums : albums.filter((a) => a.category === cat)), [albums, cat]);
  const available = categories.filter((c) => albums.some((a) => a.category === c));

  return (
    <div>
      <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2">
        {["Semua", ...available].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-semibold transition duration-200",
              cat === c ? "border-forest bg-forest text-ivory" : "border-sand bg-white text-forest hover:border-forest/40",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} album ditampilkan</p>

      <ul className="mt-10 grid auto-rows-[13rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4">
        {shown.map((a, i) => {
          const lastBanner = i % 5 === 0 && i === shown.length - 1 && i > 0; // sisa satu baris: jadikan banner lebar
          const big = i % 5 === 0 && !lastBanner;
          return (
            <li key={a.slug} className={cn("[animation:fade-up_0.5s_var(--ease-soft)_both]", big && "col-span-2 row-span-2", lastBanner && "col-span-2 lg:col-span-4")} style={{ animationDelay: `${(i % 6) * 50}ms` }}>
              <Link
                href={`/galeri/${a.slug}`}
                className="photo-zoom group relative block h-full overflow-hidden rounded-2xl bg-sage-light shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:rounded-3xl"
              >
                <Image src={a.cover.src} alt={a.cover.alt} fill sizes={big ? "(min-width:1024px) 50vw, 100vw" : lastBanner ? "100vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-forest">{a.category}</span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-5">
                  <span className="mb-1.5 block h-0.5 w-6 bg-gold transition-all duration-300 group-hover:w-12" />
                  <span className={cn("block font-semibold leading-snug", big || lastBanner ? "text-lg sm:text-xl" : "text-sm")}>{a.title}</span>
                  {a.count > 1 && (
                    <span className="mt-1 flex items-center gap-1.5 text-xs text-ivory/75">
                      <Images className="size-3.5" /> {a.count} foto
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
