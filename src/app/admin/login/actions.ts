"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { loginSchema } from "@/lib/validations/auth";

export type LoginState = { status: "idle" } | { status: "error"; message: string };

/** Login admin lewat Supabase Auth. Tidak ada pendaftaran publik: akun dibuat manual di Supabase. */
export async function loginAdmin(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase belum diatur. Ikuti docs/PANDUAN-SUPABASE.md." };
  }
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) {
    const first = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
    return { status: "error", message: first ?? "Email atau kata sandi tidak valid." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    return { status: "error", message: "Email atau kata sandi salah." };
  }
  redirect("/admin");
}

/** Keluar dari sesi admin. */
export async function logoutAdmin() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
