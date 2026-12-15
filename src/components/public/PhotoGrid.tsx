"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxPhoto } from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

/** Grid foto album dengan lightbox. */
export function PhotoGrid({ photos }: { photos: LightboxPhoto[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src} className={cn(i === 0 && photos.length > 2 && "col-span-2 row-span-2")}>
            <button
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Perbesar foto: ${p.caption ?? p.alt}`}
              className="photo-zoom group relative block aspect-[4/3] size-full overflow-hidden rounded-2xl bg-sage-light shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:rounded-3xl"
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox photos={photos} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </>
  );
}
