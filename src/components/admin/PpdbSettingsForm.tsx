"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { initialFormState } from "@/lib/admin/form-state";
import { savePpdbSettings } from "@/app/admin/(shell)/pengaturan-ppdb/actions";

type Values = {
  academic_year: string;
  registration_open: boolean;
  opens_at: string;
  closes_at: string;
  age_cutoff_month: number;
  age_cutoff_day: number;
  require_birth_certificate: boolean;
  require_family_card: boolean;
  quota: number | null;
};

export function PpdbSettingsForm({ values }: { values: Values }) {
  const [state, formAction, pending] = useActionState(savePpdbSettings, initialFormState);
  return (
    <form action={formAction} className="space-y-5">
      <FormMessage state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tahun ajaran" htmlFor="academic_year" error={state.fieldErrors?.academic_year} hint="Format: 2026/2027">
          <input id="academic_year" name="academic_year" defaultValue={values.academic_year} className={inputClass} />
        </Field>
        <Field label="Kuota (opsional, kosong = tanpa batas)" htmlFor="quota" error={state.fieldErrors?.quota}>
          <input id="quota" name="quota" type="number" defaultValue={values.quota ?? ""} className={inputClass} />
        </Field>
        <label className="flex items-center gap-2 text-sm font-medium text-forest sm:col-span-2">
          <input type="hidden" name="registration_open" value="false" />
          <input type="checkbox" name="registration_open" defaultChecked={values.registration_open} value="on" className="size-4 accent-forest" />
          Buka pendaftaran online
        </label>
        <Field label="Tanggal buka" htmlFor="opens_at" error={state.fieldErrors?.opens_at} hint="Kosong = tidak dibatasi">
          <input id="opens_at" name="opens_at" type="date" defaultValue={values.opens_at} className={inputClass} />
        </Field>
        <Field label="Tanggal tutup" htmlFor="closes_at" error={state.fieldErrors?.closes_at} hint="Kosong = tidak dibatasi">
          <input id="closes_at" name="closes_at" type="date" defaultValue={values.closes_at} className={inputClass} />
        </Field>
        <Field label="Patokan bulan usia" htmlFor="age_cutoff_month" error={state.fieldErrors?.age_cutoff_month} hint="Sistem memakai 1 Juli (bulan 7, hari 1)">
          <input id="age_cutoff_month" name="age_cutoff_month" type="number" min={1} max={12} defaultValue={values.age_cutoff_month} className={inputClass} />
        </Field>
        <Field label="Patokan hari usia" htmlFor="age_cutoff_day" error={state.fieldErrors?.age_cutoff_day}>
          <input id="age_cutoff_day" name="age_cutoff_day" type="number" min={1} max={31} defaultValue={values.age_cutoff_day} className={inputClass} />
        </Field>
      </div>
      <div className="space-y-1.5">
        <p className="text-sm font-semibold text-forest">Dokumen wajib (wajib diunggah di formulir)</p>
        <label className="flex items-center gap-2 text-sm text-charcoal">
          <input type="hidden" name="require_birth_certificate" value="false" />
          <input type="checkbox" name="require_birth_certificate" defaultChecked={values.require_birth_certificate} value="on" className="size-4 accent-forest" />
          Akta kelahiran wajib diunggah
        </label>
        <label className="flex items-center gap-2 text-sm text-charcoal">
          <input type="hidden" name="require_family_card" value="false" />
          <input type="checkbox" name="require_family_card" defaultChecked={values.require_family_card} value="on" className="size-4 accent-forest" />
          Kartu Keluarga wajib diunggah
        </label>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan pengaturan"}
      </Button>
    </form>
  );
}
