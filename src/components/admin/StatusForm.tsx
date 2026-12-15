"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { updateRegistrationStatus } from "@/app/admin/(shell)/pendaftar/actions";
import { initialFormState } from "@/lib/admin/form-state";

const options = [
  { v: "menunggu", l: "Menunggu verifikasi" },
  { v: "diverifikasi", l: "Sedang diverifikasi" },
  { v: "diterima", l: "Diterima" },
  { v: "ditolak", l: "Belum diterima / ditolak" },
];

/** Form ubah status pendaftaran PPDB. */
export function StatusForm({ id, status, note }: { id: string; status: string; note: string | null }) {
  const [state, formAction, pending] = useActionState(updateRegistrationStatus, initialFormState);
  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <FormMessage state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Status" htmlFor="status" error={state.fieldErrors?.status}>
          <select id="status" name="status" defaultValue={status} className={inputClass}>
            {options.map((o) => (
              <option key={o.v} value={o.v}>
                {o.l}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Catatan untuk wali (opsional)" htmlFor="status_note" error={state.fieldErrors?.status_note} className="sm:col-span-2">
          <textarea id="status_note" name="status_note" rows={2} defaultValue={note ?? ""} maxLength={300} className={inputClass} />
        </Field>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan status"}
      </Button>
    </form>
  );
}
