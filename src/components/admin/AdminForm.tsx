"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { FormMessage, inputClass } from "@/components/admin/FormKit";
import { initialFormState, type FormState } from "@/lib/admin/form-state";

/**
 * Form admin sederhana: satu Server Action, tampilkan pesan hasil.
 * children menerima fieldErrors supaya tiap input bisa menampilkan error-nya.
 */
export function AdminForm({
  action,
  submitLabel,
  children,
  className,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  children: (fieldErrors: Record<string, string[]>) => React.ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  return (
    <form action={formAction} className={className ?? "space-y-5"}>
      <FormMessage state={state} />
      {children(state.fieldErrors ?? {})}
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : submitLabel}
      </Button>
    </form>
  );
}

/** Tombol hapus dengan konfirmasi (dipakai di daftar admin). */
export function DeleteButton({
  action,
  id,
  label = "Hapus",
  confirmText = "Yakin ingin menghapus data ini? Tindakan ini tidak bisa dibatalkan.",
  hidden,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
  label?: string;
  confirmText?: string;
  hidden?: Record<string, string>;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      {Object.entries(hidden ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button type="submit" className="rounded-full px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/10">
        {label}
      </button>
    </form>
  );
}

export { inputClass };
