"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin-access";
import { createServiceClient } from "@/lib/supabase/admin";
import { formToObject, profileSchema } from "@/lib/validations/admin";
import { fieldErrorsFrom, friendlyDbError, type FormState } from "@/lib/admin/form-state";

/** Simpan visi, misi, sambutan, dan nama Kepala RA. */
export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin();
    const parsed = profileSchema.safeParse(formToObject(formData));
    if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };
    const d = parsed.data;

    const supabase = createServiceClient();
    const { error } = await supabase.from("school_profile").upsert({
      id: true,
      vision: d.vision,
      missions: d.missions.split("\n").map((m) => m.trim()).filter(Boolean),
      welcome_excerpt: d.welcome_excerpt,
      headmaster_name: d.headmaster_name,
      headmaster_role: d.headmaster_role,
    });
    if (error) return { status: "error", message: friendlyDbError(error.message) };

    revalidatePath("/");
    revalidatePath("/profil");
    revalidatePath("/profil/visi-misi");
    revalidatePath("/admin/konten/profil");
    return { status: "ok", message: "Profil sekolah disimpan." };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal menyimpan profil." };
  }
}
