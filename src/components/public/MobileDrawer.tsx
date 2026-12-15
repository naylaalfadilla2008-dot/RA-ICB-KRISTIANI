"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ctaLink, isLinkDraft, isLinkVisible, mainNav } from "@/content/navigation";
import { siteConfig } from "@/content/site";

export function MobileDrawer({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Kunci scroll, tutup dengan Escape, fokus ke panel.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-forest-deep/50 backdrop-blur-[2px] transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        ref={panelRef}
        role={open ? "dialog" : undefined}
        aria-modal={open ? "true" : undefined}
        aria-label="Menu navigasi"
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col bg-ivory shadow-2xl transition-transform duration-300 ease-[var(--ease-soft)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-sand px-5 py-4">
          <div className="flex items-center gap-3">
            <Logo size={38} />
            <span className="font-heading text-sm font-extrabold leading-tight text-forest">
              {siteConfig.shortName}
              <span className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold-deep">Bojonegoro</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="grid size-11 place-items-center rounded-full text-forest hover:bg-forest/8"
          >
            <X className="size-6" />
          </button>
        </div>

        <nav aria-label="Navigasi seluler" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {mainNav.map((entry) =>
              entry.children ? (
                <li key={entry.label}>
                  <button
                    type="button"
                    aria-expanded={expanded === entry.label}
                    onClick={() => setExpanded(expanded === entry.label ? null : entry.label)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left font-semibold text-forest hover:bg-sage-light/50"
                  >
                    {entry.label}
                    <ChevronDown aria-hidden className={cn("size-5 transition-transform duration-200", expanded === entry.label && "rotate-180")} />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-[var(--ease-soft)]",
                      expanded === entry.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <ul className="overflow-hidden">
                      {entry.children.filter(isLinkVisible).map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={onClose}
                            tabIndex={expanded === entry.label ? 0 : -1}
                            className={cn(
                              "ml-4 flex items-center rounded-xl border-l-2 border-sand px-4 py-3 text-[0.95rem] text-charcoal/85 hover:border-gold hover:text-forest",
                              pathname === c.href && "border-gold font-semibold text-forest",
                            )}
                          >
                            {c.label}
                            {isLinkDraft(c) && (
                              <span className="ml-2 rounded-full bg-warn/10 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase text-warn">Draf</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={entry.href}>
                  <Link
                    href={entry.href}
                    onClick={onClose}
                    aria-current={pathname === entry.href ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-4 py-3.5 font-semibold text-forest hover:bg-sage-light/50",
                      pathname === entry.href && "bg-sage-light/60",
                    )}
                  >
                    {entry.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="border-t border-sand p-5">
          <ButtonLink href={ctaLink.href} onClick={onClose} size="lg" className="w-full">
            {ctaLink.label}
          </ButtonLink>
          <Link href="/ppdb/cek-status" onClick={onClose} className="mt-3 block text-center text-sm font-medium text-forest underline-offset-4 hover:underline">
            Cek status pendaftaran
          </Link>
        </div>
      </div>
    </div>
  );
}
