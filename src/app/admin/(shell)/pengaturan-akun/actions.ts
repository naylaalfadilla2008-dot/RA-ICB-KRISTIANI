"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/auth/admin-access";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { formToObject, passwordSchema } from "@/lib/validations/admin";
import { fieldErrorsFrom, type FormState } from "@/lib/admin/form-state";

/** Ubah nama tampilan admin (tabel admin_users). */
export async function updateAdminName(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    const admin = await requireAdmin();
    const name = String(formData.get("name") ?? "").trim();
    if (name.length < 2 || name.length > 60) return { status: "error", message: "Nama 2-60 karakter.", fieldErrors: { name: ["Nama 2-60 karakter"] } };

    const supabase = createServiceClient();
    const { error } = await supabase.from("admin_users").update({ name }).eq("id", admin.id);
    if (error) return { status: "error", message: "Gagal menyimpan nama: " + error.message };

    revalidatePath("/admin/pengaturan-akun");
    revalidatePath("/admin");
    return { status: "ok", message: "Nama diperbarui." };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal memperbarui nama." };
  }
}

/** Ubah kata sandi akun admin yang sedang login (Supabase Auth). */
export async function updatePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin();
    if (!isSupabaseConfigured()) return { status: "error", message: "Supabase belum diatur." };
    const parsed = passwordSchema.safeParse(formToObject(formData));
    if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };

    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
    if (error) return { status: "error", message: "Gagal mengubah kata sandi: " + error.message };
    return { status: "ok", message: "Kata sandi diperbarui." };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal mengubah kata sandi." };
  }
}
