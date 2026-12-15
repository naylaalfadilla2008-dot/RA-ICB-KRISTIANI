import "server-only";
import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin-access";
import { createServiceClient } from "@/lib/supabase/admin";
import { formToObject } from "@/lib/validations/admin";
import { fieldErrorsFrom, friendlyDbError, type FormState } from "@/lib/admin/form-state";

/**
 * Membuat Server Action simpan (tambah/ubah) untuk satu tabel.
 * Transform mengubah hasil validasi menjadi kolom database.
 */
export function makeSaveAction<T extends z.ZodType>(
  table: string,
  schema: T,
  transform: (data: z.infer<T>) => Record<string, unknown>,
  revalidate: string[],
): (prev: FormState, formData: FormData) => Promise<FormState> {
  return async (_prev, formData) => {
    try {
      await requireAdmin();
      const parsed = schema.safeParse(formToObject(formData));
      if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };

      const id = String(formData.get("id") ?? "");
      const values = transform(parsed.data);
      const supabase = createServiceClient();
      const { error } = id
        ? await supabase.from(table).update(values).eq("id", id)
        : await supabase.from(table).insert(values);
      if (error) return { status: "error", message: friendlyDbError(error.message) };

      revalidate.forEach((path) => revalidatePath(path));
      return { status: "ok", message: id ? "Perubahan disimpan." : "Data ditambahkan." };
    } catch (e) {
      return { status: "error", message: e instanceof Error ? e.message : "Gagal menyimpan." };
    }
  };
}

/** Membuat Server Action hapus untuk satu tabel. */
export function makeDeleteAction(table: string, revalidate: string[]): (formData: FormData) => Promise<void> {
  return async (formData) => {
    await requireAdmin();
    const id = String(formData.get("id") ?? "");
    if (!id) return;
    const supabase = createServiceClient();
    await supabase.from(table).delete().eq("id", id);
    revalidate.forEach((path) => revalidatePath(path));
  };
}
