import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { getMedia } from "@/content/media";
import { cn } from "@/lib/utils";

type Cell = { id: string; className: string; position?: string };

const cells: Cell[] = [
  { id: "wisuda", className: "col-span-2 row-span-2" },
  { id: "khataman-ramadan", className: "", position: "center 35%" },
  { id: "zakat-fitrah", className: "", position: "center 30%" },
  { id: "jalan-sehat", className: "col-span-2" },
  { id: "study-museum", className: "", position: "center 40%" },
  { id: "hari-pramuka", className: "" },
  { id: "lomba-mewarnai", className: "col-span-2" },
];

/** Galeri bento di beranda (hanya foto berizin). Lightbox dan album lengkap di Tahap 3. */
export function GalleryBento() {
  const items = cells.filter((c) => getMedia(c.id));
  if (items.length === 0) return null;
  return (
    <div className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:auto-rows-[13rem] lg:grid-cols-4">
      {items.map((c, i) => {
        const m = getMedia(c.id)!;
        return (
          <Reveal key={c.id} delay={(i % 4) * 70} className={cn("min-h-0", c.className)}>
            <Link
              href="/galeri"
              className="photo-zoom group relative block h-full overflow-hidden rounded-2xl bg-sage-light shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:rounded-3xl"
            >
              <Photo id={c.id} sizes="(min-width:1024px) 25vw, 50vw" position={c.position} />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/5 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-semibold leading-snug text-ivory sm:p-5">
                <span className="mb-1.5 block h-0.5 w-6 bg-gold transition-all duration-300 group-hover:w-10" />
                {m.caption}
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
