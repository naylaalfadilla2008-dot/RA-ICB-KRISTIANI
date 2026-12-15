"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin-access";
import { createServiceClient } from "@/lib/supabase/admin";
import { formToObject, registrationStatusSchema } from "@/lib/validations/admin";
import { fieldErrorsFrom, friendlyDbError, type FormState } from "@/lib/admin/form-state";

/** Ubah status pendaftaran (menunggu, diverifikasi, diterima, ditolak) + catatan admin. */
export async function updateRegistrationStatus(_prev: FormState, formData: FormData): Promise<FormState> {
  try {
    await requireAdmin();
    const parsed = registrationStatusSchema.safeParse(formToObject(formData));
    if (!parsed.success) return { status: "error", message: "Periksa kembali isian.", fieldErrors: fieldErrorsFrom(parsed.error) };

    const supabase = createServiceClient();
    const { error } = await supabase
      .from("ppdb_registrations")
      .update({ status: parsed.data.status, status_note: parsed.data.status_note || null })
      .eq("id", parsed.data.id);
    if (error) return { status: "error", message: friendlyDbError(error.message) };

    revalidatePath("/admin/pendaftar");
    revalidatePath(`/admin/pendaftar/${parsed.data.id}`);
    return { status: "ok", message: "Status pendaftaran diperbarui." };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal memperbarui status." };
  }
}

export type DocumentLinkState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "ok"; links: { label: string; url: string }[] };

const DOCUMENTS: { column: string; label: string }[] = [
  { column: "photo_path", label: "Pas foto 3x4" },
  { column: "birth_certificate_path", label: "Akta kelahiran" },
  { column: "family_card_path", label: "Kartu Keluarga" },
  { column: "father_ktp_path", label: "KTP ayah" },
  { column: "mother_ktp_path", label: "KTP ibu" },
];

/**
 * Membuat tautan dokumen berbatas waktu (signed URL 5 menit) untuk admin.
 * File tetap privat; tautan tidak bisa diakses tanpa sesi admin yang membuatnya.
 */
export async function getDocumentLinks(_prev: DocumentLinkState, formData: FormData): Promise<DocumentLinkState> {
  try {
    await requireAdmin();
    const id = String(formData.get("id") ?? "");
    if (!id) return { status: "error", message: "ID pendaftar tidak valid." };

    const supabase = createServiceClient();
    const { data, error } = await supabase.from("ppdb_registrations").select(DOCUMENTS.map((d) => d.column).join(", ")).eq("id", id).maybeSingle();
    if (error || !data) return { status: "error", message: "Data pendaftar tidak ditemukan." };

    const row = data as unknown as Record<string, string | null>;
    const links: { label: string; url: string }[] = [];
    for (const doc of DOCUMENTS) {
      const path = row[doc.column];
      if (!path) continue;
      const { data: signed } = await supabase.storage.from("ppdb-documents").createSignedUrl(path, 300);
      if (signed?.signedUrl) links.push({ label: doc.label, url: signed.signedUrl });
    }
    if (!links.length) return { status: "error", message: "Tidak ada dokumen yang diunggah." };
    return { status: "ok", links };
  } catch (e) {
    return { status: "error", message: e instanceof Error ? e.message : "Gagal membuka dokumen." };
  }
}
