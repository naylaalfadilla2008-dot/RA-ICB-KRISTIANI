import { z } from "zod";

const short = (max: number, label: string) => z.string().trim().min(1, `${label} wajib diisi`).max(max, `${label} maksimal ${max} karakter`);
const checkbox = z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean());
const optional = (max: number, label: string) => z.string().trim().max(max, `${label} maksimal ${max} karakter`).optional().or(z.literal(""));

/** Siswa */
export const studentSchema = z.object({
  name: short(80, "Nama"),
  group_name: z.enum(["RA A", "RA B"], { message: "Pilih kelompok" }),
  gender: z.enum(["L", "P"], { message: "Pilih jenis kelamin" }),
  birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal lahir tidak valid").optional().or(z.literal("")),
  parent_name: optional(80, "Nama wali"),
  parent_phone: optional(20, "Nomor HP"),
  status: z.enum(["aktif", "lulus", "pindah", "nonaktif"], { message: "Pilih status" }),
});
export type StudentInput = z.infer<typeof studentSchema>;

/** Guru */
export const teacherSchema = z.object({
  name: short(80, "Nama guru"),
  role: short(60, "Jabatan"),
  photo_id: optional(60, "ID foto"),
  is_head: checkbox,
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});
export type TeacherInput = z.infer<typeof teacherSchema>;

/** Program unggulan / keunggulan */
export const programSchema = z.object({
  title: short(80, "Judul"),
  description: optional(200, "Deskripsi"),
  kind: z.enum(["unggulan", "keunggulan"]).default("unggulan"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});
export type ProgramInput = z.infer<typeof programSchema>;

/** Fasilitas */
export const facilitySchema = z.object({
  title: short(80, "Nama fasilitas"),
  description: optional(200, "Deskripsi"),
  photo_id: optional(60, "ID foto"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});
export type FacilityInput = z.infer<typeof facilitySchema>;

/** Kurikulum */
export const curriculumSchema = z.object({
  title: short(100, "Judul bagian"),
  paragraphs: z.string().trim().min(1, "Isi minimal satu paragraf").max(3000, "Isi terlalu panjang"),
  document_url: optional(300, "Tautan dokumen").refine((v) => !v || /^https?:\/\//.test(v), "Tautan harus diawali http(s)://"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});
export type CurriculumInput = z.infer<typeof curriculumSchema>;

/** Berita */
export const newsSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter")
    .max(80, "Slug terlalu panjang")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung"),
  title: short(120, "Judul"),
  excerpt: optional(200, "Ringkasan"),
  body: optional(4000, "Isi berita"),
  category: short(40, "Kategori"),
  cover_photo_id: optional(60, "ID foto sampul"),
  album_slug: optional(80, "Slug album"),
  published_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal tidak valid").optional().or(z.literal("")),
  is_published: checkbox,
  featured: checkbox,
});
export type NewsInput = z.infer<typeof newsSchema>;

/** Album galeri */
export const albumSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter")
    .max(80, "Slug terlalu panjang")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung"),
  title: short(100, "Judul album"),
  category: z.enum(["Keagamaan", "Belajar", "Lomba dan Perayaan", "Guru"]).default("Belajar"),
  description: optional(200, "Deskripsi"),
  photo_ids: z.string().trim().min(1, "Isi minimal satu ID foto").max(1000, "Terlalu banyak"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});
export type AlbumInput = z.infer<typeof albumSchema>;

/** Profil sekolah */
export const profileSchema = z.object({
  vision: short(600, "Visi"),
  missions: z.string().trim().min(1, "Isi minimal satu misi").max(4000, "Terlalu panjang"),
  welcome_excerpt: short(600, "Ringkasan sambutan"),
  headmaster_name: short(80, "Nama Kepala RA"),
  headmaster_role: short(80, "Jabatan"),
});
export type ProfileInput = z.infer<typeof profileSchema>;

/** Pengaturan PPDB */
export const ppdbSettingsSchema = z.object({
  academic_year: z.string().trim().regex(/^\d{4}\/\d{4}$/, "Format tahun ajaran: 2026/2027"),
  registration_open: checkbox,
  opens_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  closes_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  age_cutoff_month: z.coerce.number().int().min(1).max(12),
  age_cutoff_day: z.coerce.number().int().min(1).max(31),
  require_birth_certificate: checkbox,
  require_family_card: checkbox,
  quota: z.coerce.number().int().min(0).max(1000).optional(),
});
export type PpdbSettingsInput = z.infer<typeof ppdbSettingsSchema>;

/** Ubah status pendaftaran */
export const registrationStatusSchema = z.object({
  id: z.uuid("ID tidak valid"),
  status: z.enum(["menunggu", "diverifikasi", "diterima", "ditolak"]),
  status_note: optional(300, "Catatan"),
});
export type RegistrationStatusInput = z.infer<typeof registrationStatusSchema>;

/** Ubah kata sandi admin */
export const passwordSchema = z
  .object({
    password: z.string().min(8, "Kata sandi minimal 8 karakter").max(72, "Kata sandi maksimal 72 karakter"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { message: "Kata sandi tidak sama", path: ["confirm"] });
export type PasswordInput = z.infer<typeof passwordSchema>;

/** Gabungkan hasil validasi FormData jadi objek biasa. */
export function formToObject(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string") out[k] = v;
  return out;
}
