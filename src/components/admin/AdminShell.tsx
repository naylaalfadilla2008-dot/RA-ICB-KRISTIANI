"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Menu, X, LogOut, ExternalLink, LayoutDashboard, ClipboardList, Users, School, GraduationCap, Sprout, Building2, BookOpen, Newspaper, Images, Settings2, UserCog, Circle } from "lucide-react";
import { logoutAdmin } from "@/app/admin/login/actions";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { adminNav } from "@/content/navigation";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, ClipboardList, Users, School, GraduationCap, Sprout, Building2, BookOpen, Newspaper, Images, Settings2, UserCog,
};

function Nav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const groups = [...new Set(adminNav.map((i) => i.group ?? ""))];
  return (
    <nav aria-label="Menu admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {groups.map((g) => (
        <div key={g || "main"}>
          {g && <p className="mb-2 px-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sage/70">{g}</p>}
          <ul className="space-y-0.5">
            {adminNav
              .filter((i) => (i.group ?? "") === g)
              .map((item) => {
                const Icon = iconMap[item.icon] ?? Circle;
                const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                        active ? "bg-ivory/12 text-ivory" : "text-ivory/70 hover:bg-ivory/8 hover:text-ivory",
                      )}
                    >
                      <Icon className={cn("size-[1.15rem]", active && "text-gold")} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = useCallback((v: boolean) => setOpenPath(v ? pathname : null), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const brand = (
    <Link href="/admin" className="flex items-center gap-3 px-5 py-5">
      <span className="grid place-items-center rounded-xl bg-ivory p-1.5">
        <Logo size={34} />
      </span>
      <span className="font-heading text-sm font-extrabold leading-tight text-ivory">
        RA ICB
        <span className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold">Dashboard Admin</span>
      </span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-ivory lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-forest lg:flex">
        {brand}
        <Nav pathname={pathname} />
        <SidebarFooter />
      </aside>

      <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "" : "pointer-events-none")}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-forest-deep/50 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
        <aside
          aria-hidden={!open}
          className={cn("absolute left-0 top-0 flex h-full w-72 flex-col bg-forest shadow-2xl transition-transform duration-300 ease-[var(--ease-soft)]", open ? "translate-x-0" : "-translate-x-full")}
        >
          <div className="flex items-center justify-between pr-3">
            {brand}
            <button type="button" aria-label="Tutup menu" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full text-ivory hover:bg-ivory/10">
              <X className="size-5" />
            </button>
          </div>
          <Nav pathname={pathname} onNavigate={() => setOpen(false)} />
          <SidebarFooter />
        </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-sand bg-ivory/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Buka menu" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full text-forest hover:bg-forest/8 lg:hidden">
              <Menu className="size-6" />
            </button>
            <p className="font-heading text-sm font-bold text-forest">Panel Admin Sekolah</p>
          </div>
          <Link href="/" target="_blank" className="flex items-center gap-1.5 text-sm font-medium text-forest hover:underline">
            Lihat website <ExternalLink className="size-4" />
          </Link>
        </header>
        <div className="page-enter px-4 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}

function SidebarFooter() {
  return (
    <div className="border-t border-ivory/10 p-4">
      <form action={logoutAdmin}>
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ivory/70 transition-colors hover:bg-ivory/8 hover:text-ivory"
        >
          <LogOut className="size-[1.15rem]" /> Keluar
        </button>
      </form>
    </div>
  );
}
