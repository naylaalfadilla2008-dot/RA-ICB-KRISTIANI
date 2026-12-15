import type { z } from "zod";

/** Hasil Server Action (dipakai form admin). */
export type FormState = {
  status: "idle" | "ok" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export const initialFormState: FormState = { status: "idle" };

export function fieldErrorsFrom(error: z.ZodError): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>;
}

/** Ringkasan pesan error Supabase agar mudah dipahami pengguna. */
export function friendlyDbError(message: string): string {
  if (/relation|does not exist/i.test(message)) return "Database belum disiapkan. Jalankan migration di Supabase (lihat docs/PANDUAN-SUPABASE.md).";
  if (/duplicate key/i.test(message)) return "Data sudah ada (misalnya slug atau nomor yang sama). Gunakan nilai lain.";
  return "Gagal menyimpan: " + message;
}
