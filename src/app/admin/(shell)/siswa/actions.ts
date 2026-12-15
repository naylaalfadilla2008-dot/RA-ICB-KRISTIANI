"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin-access";
import { createServiceClient } from "@/lib/supabase/admin";
import { formToObject, studentSchema } from "@/lib/validations/admin";
import { fieldErrorsFrom, friendlyDbError, type FormState } from "@/lib/admin/form-state";

export async function saveStudent(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin();
    const parsed = studentSchema.safeParse(formToObject(formData));
    if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };

    const id = String(formData.get("id") ?? "");
    const supabase = createServiceClient();
    const values = {
      name: parsed.data.name,
      group_name: parsed.data.group_name,
      gender: parsed.data.gender,
      birth_date: parsed.data.birth_date || null,
      parent_name: parsed.data.parent_name || null,
      parent_phone: parsed.data.parent_phone || null,
      status: parsed.data.status,
    };
    const { error } = id ? await supabase.from("students").update(values).eq("id", id) : await supabase.from("students").insert(values);
    if (error) return { status: "error", message: friendlyDbError(error.message) };

    revalidatePath("/admin/siswa");
    revalidatePath("/admin");
    redirect("/admin/siswa");
  } catch (e) {
    // redirect() melempar sinyal khusus NEXT_REDIRECT; teruskan apa adanya.
    if (e instanceof Error && (e.message === "NEXT_REDIRECT" || (e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT"))) throw e;
    return { status: "error", message: e instanceof Error ? e.message : "Gagal menyimpan siswa." };
  }
}

export async function deleteStudent(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = createServiceClient();
  await supabase.from("students").delete().eq("id", id);
  revalidatePath("/admin/siswa");
  revalidatePath("/admin");
}
