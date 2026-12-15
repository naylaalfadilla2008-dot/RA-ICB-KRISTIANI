"use client";

import { cn } from "@/lib/utils";
import type { FormState } from "@/lib/admin/form-state";

/** Pesan hasil Server Action (sukses/gagal) untuk form admin. */
export function FormMessage({ state }: { state: FormState }) {
  if (state.status === "idle" || !state.message) return null;
  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl border px-4 py-3 text-sm",
        state.status === "error" ? "border-danger/30 bg-danger/5 text-danger" : "border-[#25d366]/40 bg-[#25d366]/10 text-[#128c4a]",
      )}
    >
      {state.message}
    </p>
  );
}

/** Label + input standar admin. */
export function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string[];
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-forest">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
      {error?.length ? (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error[0]}
        </p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "w-full rounded-xl border border-sand bg-white px-4 py-2.5 text-charcoal outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-danger";
