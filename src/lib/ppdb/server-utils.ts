import "server-only";
import { createHash, randomInt } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/admin";

/** Karakter untuk nomor pendaftaran (tanpa 0/O/1/I agar mudah dibaca ulang). */
const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function randomCode(length = 6) {
  let out = "";
  for (let i = 0; i < length; i += 1) out += ALPHABET[randomInt(ALPHABET.length)];
  return out;
}

/**
 * Membuat nomor pendaftaran unik: PPDB-TAHUN-XXXXXX.
 * Unik dijamin oleh constraint database; ulangi bila bentrok.
 */
export async function generateRegistrationNumber(academicYear: string): Promise<string> {
  const supabase = createServiceClient();
  const year = academicYear.split("/")[0];
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const candidate = `PPDB-${year}-${randomCode()}`;
    const { data } = await supabase
      .from("ppdb_registrations")
      .select("id")
      .eq("registration_number", candidate)
      .maybeSingle();
    if (!data) return candidate;
  }
  throw new Error("Gagal membuat nomor pendaftaran unik");
}

/** Hash IP (SHA-256 + salt rahasia) untuk pembatas laju tanpa menyimpan IP mentah. */
export function hashIp(ip: string): string {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(-16) ?? "ra-icb";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

/** Ambil IP pengirim dari header (di balik proxy) tanpa menyimpan alamat mentah. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "unknown";
}
