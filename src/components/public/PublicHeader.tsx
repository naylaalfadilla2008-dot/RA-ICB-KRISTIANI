"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ctaLink, isLinkDraft, isLinkVisible, mainNav, type NavGroup } from "@/content/navigation";
import { MobileDrawer } from "./MobileDrawer";
import { siteConfig } from "@/content/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

function DesktopGroup({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname; // otomatis menutup saat pindah halaman
  const setOpen = useCallback((v: boolean | ((o: boolean) => boolean)) => {
    setOpenPath((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  }, [pathname]);
  const ref = useRef<HTMLDivElement>(null);
  const items = group.children.filter(isLinkVisible);
  const active = items.some((c) => isActive(pathname, c.href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open, setOpen]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors",
          active || open ? "text-forest" : "text-charcoal/80 hover:text-forest",
        )}
      >
        {group.label}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div
        className={cn(
          "absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 transition duration-200 ease-[var(--ease-soft)]",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0",
        )}
      >
        <ul className="overflow-hidden rounded-2xl border border-sand bg-white p-2 shadow-lift">
          {items.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                tabIndex={open ? 0 : -1}
                className={cn(
                  "block rounded-xl px-4 py-3 transition-colors hover:bg-sage-light/60",
                  isActive(pathname, c.href) && "bg-sage-light/50",
                )}
              >
                <span className="flex items-center text-sm font-semibold text-forest">
                  {c.label}
                  {isLinkDraft(c) && (
                    <span className="ml-2 rounded-full bg-warn/10 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase text-warn">
                      Draf
                    </span>
                  )}
                </span>
                {c.description && <span className="mt-0.5 block text-xs text-ink-soft">{c.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PublicHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawer = drawerPath === pathname; // menutup otomatis saat pindah halaman
  const closeDrawer = useCallback(() => setDrawerPath(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-ivory"
      >
        Lewati ke konten utama
      </a>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 ease-[var(--ease-soft)]",
          scrolled
            ? "border-sand bg-ivory/90 shadow-[0_6px_24px_-12px_rgb(36_75_58/0.25)] backdrop-blur-md"
            : "border-transparent bg-ivory",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 transition-[height] duration-300 ease-[var(--ease-soft)] sm:px-8 lg:px-10",
            scrolled ? "h-[4.25rem]" : "h-20",
          )}
        >
          <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.name}, ke beranda`}>
            <Logo size={scrolled ? 40 : 46} priority className="transition-all duration-300" />
            <span className="leading-tight">
              <span className="block font-heading text-[0.98rem] font-extrabold tracking-tight text-forest sm:text-lg">
                RA Islamic Cendekia
              </span>
              <span className="block text-[0.68rem] font-medium uppercase tracking-[0.2em] text-gold-deep">
                Bojonegoro
              </span>
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-0.5 lg:flex">
            {mainNav.map((entry) =>
              entry.children ? (
                <DesktopGroup key={entry.label} group={entry} pathname={pathname} />
              ) : (
                <Link
                  key={entry.href}
                  href={entry.href}
                  aria-current={isActive(pathname, entry.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors",
                    isActive(pathname, entry.href) ? "text-forest" : "text-charcoal/80 hover:text-forest",
                  )}
                >
                  {entry.label}
                  {isActive(pathname, entry.href) && (
                    <span aria-hidden className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded bg-gold" />
                  )}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href={ctaLink.href} size="sm" className="hidden sm:inline-flex lg:h-10 lg:px-5">
              {ctaLink.label}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setDrawerPath(pathname)}
              aria-label="Buka menu"
              aria-expanded={drawer}
              className="grid size-11 place-items-center rounded-full text-forest transition-colors hover:bg-forest/8 lg:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={closeDrawer} pathname={pathname} />
    </>
  );
}
