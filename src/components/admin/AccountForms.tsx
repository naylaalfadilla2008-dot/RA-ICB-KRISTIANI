"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { initialFormState } from "@/lib/admin/form-state";
import { updateAdminName, updatePassword } from "@/app/admin/(shell)/pengaturan-akun/actions";

export function AccountForms({ name, email }: { name: string; email: string }) {
  const [nameState, nameAction, namePending] = useActionState(updateAdminName, initialFormState);
  const [pwState, pwAction, pwPending] = useActionState(updatePassword, initialFormState);

  return (
    <div className="grid max-w-4xl gap-6 lg:grid-cols-2">
      <form action={nameAction} className="space-y-4 rounded-2xl border border-sand bg-white p-6 shadow-soft">
        <h2 className="font-heading text-lg font-bold text-forest">Nama tampilan</h2>
        <FormMessage state={nameState} />
        <Field label="Nama" htmlFor="name" error={nameState.fieldErrors?.name}>
          <input id="name" name="name" defaultValue={name} className={inputClass} />
        </Field>
        <p className="text-sm text-ink-soft">Email akun: <strong className="text-charcoal">{email}</strong></p>
        <Button type="submit" disabled={namePending}>{namePending ? "Menyimpan..." : "Simpan nama"}</Button>
      </form>

      <form action={pwAction} className="space-y-4 rounded-2xl border border-sand bg-white p-6 shadow-soft">
        <h2 className="font-heading text-lg font-bold text-forest">Ubah kata sandi</h2>
        <FormMessage state={pwState} />
        <Field label="Kata sandi baru" htmlFor="password" error={pwState.fieldErrors?.password} hint="Minimal 8 karakter">
          <input id="password" name="password" type="password" autoComplete="new-password" className={inputClass} />
        </Field>
        <Field label="Ulangi kata sandi" htmlFor="confirm" error={pwState.fieldErrors?.confirm}>
          <input id="confirm" name="confirm" type="password" autoComplete="new-password" className={inputClass} />
        </Field>
        <Button type="submit" disabled={pwPending}>{pwPending ? "Menyimpan..." : "Ubah kata sandi"}</Button>
      </form>
    </div>
  );
}
