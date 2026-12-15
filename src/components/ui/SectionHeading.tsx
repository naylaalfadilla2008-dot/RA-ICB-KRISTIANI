import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]",
            align === "center" && "justify-center",
            tone === "dark" ? "text-gold-deep" : "text-gold",
          )}
        >
          <span aria-hidden className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-3xl font-bold sm:text-4xl", tone === "dark" ? "text-forest" : "text-ivory")}>{title}</h2>
      {description && (
        <p className={cn("mt-4 text-base sm:text-lg", tone === "dark" ? "text-ink-soft" : "text-ivory/75")}>{description}</p>
      )}
    </div>
  );
}
