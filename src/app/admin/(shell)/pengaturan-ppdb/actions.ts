"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin-access";
import { createServiceClient } from "@/lib/supabase/admin";
import { formToObject, ppdbSettingsSchema } from "@/lib/validations/admin";
import { fieldErrorsFrom, friendlyDbError, type FormState } from "@/lib/admin/form-state";

/** Simpan pengaturan PPDB: periode, buka/tutup, patokan usia, dokumen wajib, kuota. */
export async function savePpdbSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin();
    const parsed = ppdbSettingsSchema.safeParse(formToObject(formData));
    if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };
    const d = parsed.data;

    const supabase = createServiceClient();
    const { error } = await supabase
      .from("ppdb_settings")
      .update({
        academic_year: d.academic_year,
        registration_open: d.registration_open,
        opens_at: d.opens_at || null,
        closes_at: d.closes_at || null,
        age_cutoff_month: d.age_cutoff_month,
        age_cutoff_day: d.age_cutoff_day,
        require_birth_certificate: d.require_birth_certificate,
        require_family_card: d.require_family_card,
        quota: d.quota && d.quota > 0 ? d.quota : null,
      })
      .eq("id", true);
    if (error) return { status: "error", message: friendlyDbError(error.message) };

    revalidatePath("/ppdb");
    revalidatePath("/ppdb/daftar");
    revalidatePath("/admin/pengaturan-ppdb");
    return { status: "ok", message: "Pengaturan PPDB disimpan." };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal menyimpan pengaturan." };
  }
}
