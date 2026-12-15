import { Breadcrumb, type Crumb } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";

/** Banner judul halaman dalam (forest green + pola bintang). */
export function PageHero({
  title,
  eyebrow,
  description,
  crumbs,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-ivory">
      <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 -z-10 size-[26rem] rotate-12 rounded-[3rem] border border-gold/25"
      />
      <div
        aria-hidden
        className="absolute -right-40 top-10 -z-10 size-[26rem] rotate-[57deg] rounded-[3rem] border border-gold/20"
      />
      <Container className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="stagger max-w-3xl">
          <div>
            <Breadcrumb items={crumbs} />
          </div>
          {eyebrow && (
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
          )}
          <h1 className={`${eyebrow ? "mt-3" : "mt-7"} text-4xl font-extrabold sm:text-5xl lg:text-6xl`}>{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg text-ivory/75">{description}</p>}
        </div>
      </Container>
      <div aria-hidden className="h-1.5 w-full bg-gradient-to-r from-gold/0 via-gold to-gold/0 opacity-70" />
    </section>
  );
}
