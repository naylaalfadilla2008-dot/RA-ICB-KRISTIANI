import { cn } from "@/lib/utils";
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

export function AdminPageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold text-forest sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 text-ink-soft">{description}</p>}
      </div>
      {actions}
    </div>
  );
}

export function StatCard({ label, value, hint, accent }: { label: string; value: ReactNode; hint?: string; accent?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift", accent ? "border-forest bg-forest text-ivory" : "border-sand bg-white")}>
      <p className={cn("text-xs font-semibold uppercase tracking-[0.16em]", accent ? "text-gold" : "text-gold-deep")}>{label}</p>
      <p className="mt-3 font-heading text-4xl font-extrabold">{value}</p>
      {hint && <p className={cn("mt-1 text-sm", accent ? "text-ivory/70" : "text-ink-soft")}>{hint}</p>}
    </div>
  );
}

export function EmptyState({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-sage bg-white px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-sage-light text-forest">
        <Inbox className="size-6" />
      </span>
      <p className="mt-4 font-heading text-lg font-bold text-forest">{title}</p>
      {description && <p className="mt-1 max-w-md text-sm text-ink-soft">{description}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}

export function AdminPlaceholder({ title, description, stage = 5 }: { title: string; description?: string; stage?: number }) {
  return (
    <>
      <AdminPageHeader title={title} description={description} />
      <EmptyState
        title={`Modul ini dibangun pada Tahap ${stage}`}
        description="Rute dan navigasi sudah siap. Fitur CRUD terhubung ke database Supabase dibuat di Tahap 5."
      />
    </>
  );
}
