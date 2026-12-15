import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Pola dari referensi: eyebrow + judul kiri, tautan "lihat semua" kanan. */
export function SectionHead({
  eyebrow,
  title,
  description,
  href,
  hrefLabel,
  tone = "dark",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  hrefLabel?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
      {href && (
        <Link
          href={href}
          className={cn(
            "group/l inline-flex items-center gap-2 text-sm font-semibold",
            tone === "dark" ? "text-forest" : "text-gold",
          )}
        >
          <span className="link-underline">{hrefLabel}</span>
          <ArrowRight className="size-4 transition-transform duration-200 group-hover/l:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
