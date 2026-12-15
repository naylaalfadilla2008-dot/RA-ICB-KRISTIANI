import { z } from "zod";
import { admissionAges } from "@/content/site";

/** Kelompok yang tersedia. */
export const GROUPS = ["RA A", "RA B"] as const;
export type Group = (typeof GROUPS)[number];

/** Hubungan wali dengan anak. */
export const RELATIONS = ["Ayah", "Ibu", "Wali"] as const;

/** Ukuran file maksimal (byte) dan format yang diterima untuk pas foto / dokumen. */
export const MAX_FILE_SIZE = 2 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Nomor WhatsApp admin untuk pertanyaan PPDB (normalisasi format internasional). */
export function normalizeWaNumber(input: string): string {
  const digits = input.replace(/[^\d+]/g, "").replace(/^\+/, "");
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("8")) return `62${digits}`;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

/** Pesan WhatsApp yang terisi otomatis setelah pendaftaran berhasil. */
export function postRegisterWaMessage(childName: string, regNumber: string) {
  return `Assalamu'alaikum, saya telah mendaftarkan ananda ${childName} di RA Islamic Cendekia Bojonegoro dengan nomor pendaftaran ${regNumber}. Mohon informasi biaya dan langkah selanjutnya. Terima kasih.`;
}

/** Pesan WhatsApp untuk bertanya sebelum mendaftar. */
export const ppdbAskMessage =
  "Assalamu'alaikum, saya ingin bertanya tentang pendaftaran peserta didik baru (PPDB) RA Islamic Cendekia Bojonegoro.";

/** Hitung usia anak (tahun, dibulatkan ke bawah) pada tanggal patokan. */
export function ageAtCutoff(birthDate: string, cutoff: { year: number; month: number; day: number }): number {
  const [y, m, d] = birthDate.split("-").map(Number);
  if (!y || !m || !d) return Number.NaN;
  let age = cutoff.year - y;
  if (cutoff.month < m || (cutoff.month === m && cutoff.day < d)) age -= 1;
  return age;
}

/** Tahun ajaran yang akan dimulai (Juli-Juni; setelah Juli memakai tahun berikutnya). */
export function upcomingAcademicYear(now = new Date()): {
  year: number;
  label: string;
  cutoff: { year: number; month: number; day: number };
} {
  const startYear = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  return {
    year: startYear,
    label: `${startYear}/${startYear + 1}`,
    cutoff: { year: startYear, month: admissionAges.cutoff.month, day: admissionAges.cutoff.day },
  };
}

/** Kelompok yang disarankan dari usia (RA A 4-5, RA B 5-6). Kosong bila di luar rentang. */
export function suggestGroup(age: number): Group | "" {
  if (Number.isNaN(age)) return "";
  if (age >= 4 && age <= 5) return "RA A";
  if (age > 5 && age <= 6) return "RA B";
  return "";
}

/** Peringatan bila usia di luar rentang. Pendaftaran tetap bisa dikirim (keputusan admin). */
export function ageWarning(age: number, group: string): string {
  if (Number.isNaN(age)) return "";
  const range = group === "RA A" ? admissionAges.raA : group === "RA B" ? admissionAges.raB : undefined;
  if (!range) return "";
  if (age < range.min || age > range.max) {
    return `Usia ananda (${age} tahun) di luar rentang ${group} (${range.label}). Pendaftaran tetap dapat dikirim dan akan ditinjau oleh admin.`;
  }
  return "";
}

/** Huruf, spasi, titik, koma, apostrof, tanda hubung (nama orang). */
const namePattern = /^[A-Za-z\u00C0-\u024F' .,\-]+$/;

/** Langkah 1: data calon siswa. */
export const childSchema = z.object({
  childName: z
    .string()
    .trim()
    .min(3, "Nama lengkap minimal 3 huruf")
    .max(80, "Nama terlalu panjang")
    .regex(namePattern, "Nama hanya boleh berisi huruf, spasi, titik, koma, atau tanda hubung"),
  childNickname: z
    .string()
    .trim()
    .max(30, "Nama panggilan terlalu panjang")
    .regex(namePattern, "Nama panggilan hanya boleh berisi huruf")
    .optional()
    .or(z.literal("")),
  gender: z.enum(["L", "P"], { message: "Pilih jenis kelamin" }),
  birthPlace: z
    .string()
    .trim()
    .min(3, "Tempat lahir minimal 3 huruf")
    .max(60, "Tempat lahir terlalu panjang")
    .regex(namePattern, "Tempat lahir hanya boleh berisi huruf"),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal lahir tidak valid")
    .refine((v) => {
      const d = new Date(`${v}T00:00:00`);
      return !Number.isNaN(d.getTime()) && d <= new Date();
    }, "Tanggal lahir tidak valid"),
  groupTarget: z.enum(GROUPS, { message: "Pilih kelompok belajar" }),
  address: z
    .string()
    .trim()
    .min(10, "Alamat terlalu singkat (isi jalan, RT/RW, desa/kelurahan)")
    .max(200, "Alamat terlalu panjang"),
  healthNotes: z.string().trim().max(200, "Catatan terlalu panjang").optional().or(z.literal("")),
});
export type ChildInput = z.infer<typeof childSchema>;

/** Langkah 2: data orang tua / wali. */
export const parentSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(3, "Nama wali minimal 3 huruf")
    .max(80, "Nama terlalu panjang")
    .regex(namePattern, "Nama hanya boleh berisi huruf"),
  parentRelation: z.enum(RELATIONS, { message: "Pilih hubungan dengan anak" }),
  parentPhone: z
    .string()
    .trim()
    .refine(
      (v) => /^(\+62|62|0)8\d{7,12}$/.test(v.replace(/[\s\-.()]/g, "")),
      "Nomor WhatsApp tidak valid (contoh: 0812 3456 7890)",
    ),
  parentEmail: z.email("Format email tidak valid").optional().or(z.literal("")),
});
export type ParentInput = z.infer<typeof parentSchema>;

/** Pendaftaran lengkap (langkah 1-2 + persetujuan), divalidasi ulang di server. */
export const fullRegistrationSchema = childSchema.merge(parentSchema).extend({
  consent: z.literal(true, { message: "Persetujuan wali wajib dicentang" }),
});
export type FullRegistration = z.infer<typeof fullRegistrationSchema>;

/** Cek status: nomor pendaftaran. */
export const checkStatusSchema = z.object({
  registrationNumber: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^PPDB-\d{4}-[0-9A-Z]{6}$/, "Format nomor pendaftaran: PPDB-TAHUN-XXXXXX (contoh: PPDB-2026-A1B2C3)"),
});
export type CheckStatusInput = z.infer<typeof checkStatusSchema>;

/** Label status pendaftaran untuk ditampilkan. */
export const STATUS_META: Record<string, { label: string; tone: "wait" | "info" | "ok" | "bad"; text: string }> = {
  menunggu: { label: "Menunggu verifikasi", tone: "wait", text: "Pendaftaran sudah tercatat dan menunggu diperiksa admin." },
  diverifikasi: { label: "Sedang diverifikasi", tone: "info", text: "Data dan dokumen sedang diperiksa admin sekolah." },
  diterima: { label: "Diterima", tone: "ok", text: "Selamat! Ananda diterima. Hubungi admin untuk langkah selanjutnya." },
  ditolak: { label: "Belum diterima", tone: "bad", text: "Pendaftaran belum dapat diterima. Silakan hubungi admin untuk keterangan." },
};
