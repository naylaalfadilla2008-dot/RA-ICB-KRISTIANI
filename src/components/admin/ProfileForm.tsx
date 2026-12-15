"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { initialFormState } from "@/lib/admin/form-state";
import { saveProfile } from "@/app/admin/(shell)/konten/profil/actions";

type Values = {
  vision: string;
  missions: string[];
  welcome_excerpt: string;
  headmaster_name: string;
  headmaster_role: string;
};

/** Form profil sekolah (visi, misi satu per baris, sambutan, Kepala RA). */
export function ProfileForm({ values }: { values: Values }) {
  const [state, formAction, pending] = useActionState(saveProfile, initialFormState);
  return (
    <form action={formAction} className="space-y-5">
      <FormMessage state={state} />
      <Field label="Visi" htmlFor="vision" error={state.fieldErrors?.vision}>
        <textarea id="vision" name="vision" rows={3} defaultValue={values.vision} maxLength={600} className={inputClass} />
      </Field>
      <Field label="Misi (satu misi per baris)" htmlFor="missions" error={state.fieldErrors?.missions}>
        <textarea id="missions" name="missions" rows={7} defaultValue={values.missions.join("\n")} className={inputClass} />
      </Field>
      <Field label="Ringkasan sambutan (tampil di beranda)" htmlFor="welcome_excerpt" error={state.fieldErrors?.welcome_excerpt}>
        <textarea id="welcome_excerpt" name="welcome_excerpt" rows={3} defaultValue={values.welcome_excerpt} maxLength={600} className={inputClass} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nama Kepala RA" htmlFor="headmaster_name" error={state.fieldErrors?.headmaster_name}>
          <input id="headmaster_name" name="headmaster_name" defaultValue={values.headmaster_name} className={inputClass} />
        </Field>
        <Field label="Jabatan" htmlFor="headmaster_role" error={state.fieldErrors?.headmaster_role}>
          <input id="headmaster_role" name="headmaster_role" defaultValue={values.headmaster_role} className={inputClass} />
        </Field>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan profil"}
      </Button>
    </form>
  );
}
