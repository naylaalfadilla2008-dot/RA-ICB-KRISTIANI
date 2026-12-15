"use client";

import { useActionState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { saveStudent } from "@/app/admin/(shell)/siswa/actions";
import { initialFormState } from "@/lib/admin/form-state";
import { studentSchema, type StudentInput } from "@/lib/validations/admin";

export type StudentValues = Partial<StudentInput> & { id?: string };

/** Form tambah/ubah siswa. Tanpa id: tambah; dengan id: ubah. */
export function StudentForm({ student, id }: { student?: StudentValues; id?: string }) {
  const [state, formAction, pending] = useActionState(saveStudent, initialFormState);
  const [, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentInput>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: student?.name ?? "",
      group_name: student?.group_name ?? "RA A",
      gender: student?.gender ?? "L",
      birth_date: student?.birth_date ?? "",
      parent_name: student?.parent_name ?? "",
      parent_phone: student?.parent_phone ?? "",
      status: student?.status ?? "aktif",
    },
  });

  const onSubmit = (values: StudentInput) => {
    const fd = new FormData();
    if (id) fd.set("id", id);
    Object.entries(values).forEach(([k, v]) => fd.set(k, String(v ?? "")));
    startTransition(() => formAction(fd));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormMessage state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nama anak" htmlFor={`s-name-${id ?? "baru"}`} error={errors.name ? [errors.name.message ?? ""] : state.fieldErrors?.name}>
          <input id={`s-name-${id ?? "baru"}`} {...register("name")} className={inputClass} />
        </Field>
        <Field label="Kelompok" htmlFor={`s-group-${id ?? "baru"}`} error={errors.group_name ? [errors.group_name.message ?? ""] : state.fieldErrors?.group_name}>
          <select id={`s-group-${id ?? "baru"}`} {...register("group_name")} className={inputClass}>
            <option value="RA A">RA A</option>
            <option value="RA B">RA B</option>
          </select>
        </Field>
        <Field label="Jenis kelamin" htmlFor={`s-gender-${id ?? "baru"}`} error={errors.gender ? [errors.gender.message ?? ""] : state.fieldErrors?.gender}>
          <select id={`s-gender-${id ?? "baru"}`} {...register("gender")} className={inputClass}>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </Field>
        <Field label="Tanggal lahir (opsional)" htmlFor={`s-birth-${id ?? "baru"}`} error={errors.birth_date ? [errors.birth_date.message ?? ""] : state.fieldErrors?.birth_date}>
          <input id={`s-birth-${id ?? "baru"}`} type="date" {...register("birth_date")} className={inputClass} />
        </Field>
        <Field label="Nama wali (opsional)" htmlFor={`s-parent-${id ?? "baru"}`} error={errors.parent_name ? [errors.parent_name.message ?? ""] : state.fieldErrors?.parent_name}>
          <input id={`s-parent-${id ?? "baru"}`} {...register("parent_name")} className={inputClass} />
        </Field>
        <Field label="Nomor HP wali (opsional)" htmlFor={`s-phone-${id ?? "baru"}`} error={errors.parent_phone ? [errors.parent_phone.message ?? ""] : state.fieldErrors?.parent_phone}>
          <input id={`s-phone-${id ?? "baru"}`} {...register("parent_phone")} className={inputClass} />
        </Field>
        <Field label="Status" htmlFor={`s-status-${id ?? "baru"}`} error={errors.status ? [errors.status.message ?? ""] : state.fieldErrors?.status}>
          <select id={`s-status-${id ?? "baru"}`} {...register("status")} className={inputClass}>
            <option value="aktif">Aktif</option>
            <option value="lulus">Lulus</option>
            <option value="pindah">Pindah</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
        </Field>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : id ? "Simpan perubahan" : "Tambah siswa"}
      </Button>
    </form>
  );
}
