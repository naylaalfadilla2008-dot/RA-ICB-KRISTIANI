import { StarDot } from "./StarOutline";

/** Pita kata berjalan pelan (looping). Berhenti saat disorot; statis bila reduced-motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap sm:gap-12">
          {t}
          <StarDot className="size-2.5 text-gold" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group/marquee overflow-hidden border-y border-gold/30 bg-forest-deep py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-sage" aria-label={items.join(", ")}>
      <div className="marquee-track flex w-max group-hover/marquee:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}
