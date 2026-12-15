"use server";

import { headers } from "next/headers";
import { createServiceClient } from "@/lib/supabase/admin";
import { fullRegistrationSchema, MAX_FILE_SIZE, ALLOWED_FILE_TYPES, checkStatusSchema, STATUS_META } from "@/lib/validations/ppdb";
import { clientIp, generateRegistrationNumber, hashIp } from "@/lib/ppdb/server-utils";

export type RegistrationState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> }
  | { status: "success"; registrationNumber: string; childName: string };

export type StatusState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | {
      status: "found";
      registrationNumber: string;
      childName: string;
      groupTarget: string;
      submittedAt: string;
      statusLabel: string;
      statusText: string;
      statusNote: string | null;
    };

/** Batas pendaftaran dari satu alamat dalam 10 menit. */
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function fileFrom(formData: FormData, key: string): File | null {
  const value = formData.get(key);
  if (value instanceof File && value.size > 0) return value;
  return null;
}

/** Memeriksa file di server (jangan percaya validasi browser saja). */
function checkFile(file: File, label: string): string | null {
  if (file.size > MAX_FILE_SIZE) return `${label} melebihi 2 MB.`;
  if (!ALLOWED_FILE_TYPES.includes(file.type)) return `${label} harus berupa JPG, PNG, atau WebP.`;
  return null;
}

/**
 * Menyimpan pendaftaran PPDB.
 * Data ditulis dengan service role di server saja; tabel tertutup dari publik lewat RLS.
 */
export async function submitRegistration(_prev: RegistrationState, formData: FormData): Promise<RegistrationState> {
  const parsed = fullRegistrationSchema.safeParse({
    childName: formData.get("childName"),
    childNickname: formData.get("childNickname") ?? "",
    gender: formData.get("gender"),
    birthPlace: formData.get("birthPlace"),
    birthDate: formData.get("birthDate"),
    groupTarget: formData.get("groupTarget"),
    address: formData.get("address"),
    healthNotes: formData.get("healthNotes") ?? "",
    parentName: formData.get("parentName"),
    parentRelation: formData.get("parentRelation"),
    parentPhone: formData.get("parentPhone"),
    parentEmail: formData.get("parentEmail") ?? "",
    consent: formData.get("consent") === "true",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Ada isian yang perlu diperbaiki.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }
  const data = parsed.data;

  const photo = fileFrom(formData, "photo");
  if (!photo) return { status: "error", message: "Pas foto 3x4 wajib diunggah.", fieldErrors: { photo: ["Pas foto wajib diunggah"] } };

  const birthCertificate = fileFrom(formData, "birthCertificate");
  const familyCard = fileFrom(formData, "familyCard");
  const fatherKtp = fileFrom(formData, "fatherKtp");
  const motherKtp = fileFrom(formData, "motherKtp");

  const fileError =
    checkFile(photo, "Pas foto") ||
    (birthCertificate ? checkFile(birthCertificate, "Akta kelahiran") : null) ||
    (familyCard ? checkFile(familyCard, "Kartu Keluarga") : null) ||
    (fatherKtp ? checkFile(fatherKtp, "KTP ayah") : null) ||
    (motherKtp ? checkFile(motherKtp, "KTP ibu") : null);
  if (fileError) return { status: "error", message: fileError };

  const supabase = createServiceClient();

  // 1. Pengaturan PPDB (buka/tutup, tahun ajaran, dokumen wajib)
  const { data: settings, error: settingsError } = await supabase
    .from("ppdb_settings")
    .select("*")
    .eq("id", true)
    .maybeSingle();
  if (settingsError || !settings) {
    return { status: "error", message: "PPDB belum siap. Hubungi admin sekolah via WhatsApp." };
  }
  const today = new Date().toISOString().slice(0, 10);
  const open =
    settings.registration_open &&
    (!settings.opens_at || settings.opens_at <= today) &&
    (!settings.closes_at || settings.closes_at >= today);
  if (!open) {
    return { status: "error", message: "Pendaftaran PPDB sedang ditutup. Silakan hubungi admin sekolah." };
  }
  if (settings.require_birth_certificate && !birthCertificate) {
    return { status: "error", message: "Akta kelahiran wajib diunggah.", fieldErrors: { birthCertificate: ["Akta kelahiran wajib diunggah"] } };
  }
  if (settings.require_family_card && !familyCard) {
    return { status: "error", message: "Kartu Keluarga wajib diunggah.", fieldErrors: { familyCard: ["Kartu Keluarga wajib diunggah"] } };
  }

  // 2. Pembatas laju per alamat IP (hash, bukan IP mentah)
  const requestHeaders = await headers();
  const ipHash = hashIp(clientIp(requestHeaders));
  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
  const { count } = await supabase
    .from("ppdb_registrations")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", since);
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return { status: "error", message: "Terlalu banyak percobaan pendaftaran. Coba lagi beberapa menit lagi atau hubungi admin." };
  }

  // 3. Nomor pendaftaran unik
  let registrationNumber: string;
  try {
    registrationNumber = await generateRegistrationNumber(settings.academic_year);
  } catch {
    return { status: "error", message: "Terjadi kesalahan saat membuat nomor pendaftaran. Coba lagi." };
  }

  // 4. Unggah dokumen ke bucket privat (nama file acak, tidak memuat nama anak)
  const folder = registrationNumber.toLowerCase();
  async function upload(file: File, key: string): Promise<string | null> {
    const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const path = `${folder}/${key}.${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const { error } = await supabase.storage.from("ppdb-documents").upload(path, bytes, {
      contentType: file.type,
      upsert: false,
    });
    return error ? null : path;
  }

  const photoPath = await upload(photo, "pas-foto");
  if (!photoPath) return { status: "error", message: "Pas foto gagal diunggah. Coba lagi." };
  const birthCertificatePath = birthCertificate ? await upload(birthCertificate, "akta-kelahiran") : null;
  const familyCardPath = familyCard ? await upload(familyCard, "kartu-keluarga") : null;
  const fatherKtpPath = fatherKtp ? await upload(fatherKtp, "ktp-ayah") : null;
  const motherKtpPath = motherKtp ? await upload(motherKtp, "ktp-ibu") : null;

  // 5. Simpan data
  const { error: insertError } = await supabase.from("ppdb_registrations").insert({
    registration_number: registrationNumber,
    academic_year: settings.academic_year,
    child_name: data.childName,
    child_nickname: data.childNickname || null,
    gender: data.gender,
    birth_place: data.birthPlace,
    birth_date: data.birthDate,
    group_target: data.groupTarget,
    address: data.address,
    health_notes: data.healthNotes || null,
    parent_name: data.parentName,
    parent_relation: data.parentRelation,
    parent_phone: data.parentPhone,
    parent_email: data.parentEmail || null,
    photo_path: photoPath,
    birth_certificate_path: birthCertificatePath,
    family_card_path: familyCardPath,
    father_ktp_path: fatherKtpPath,
    mother_ktp_path: motherKtpPath,
    consented_at: new Date().toISOString(),
    ip_hash: ipHash,
  });
  if (insertError) {
    await supabase
      .storage
      .from("ppdb-documents")
      .remove([photoPath, birthCertificatePath, familyCardPath, fatherKtpPath, motherKtpPath].filter((p): p is string => !!p));
    return { status: "error", message: "Pendaftaran gagal disimpan. Coba lagi atau hubungi admin." };
  }

  return { status: "success", registrationNumber, childName: data.childName };
}

/**
 * Cek status: hanya dengan nomor pendaftaran.
 * Sengaja tidak mengembalikan alamat, nomor HP, atau dokumen.
 */
export async function checkRegistrationStatus(_prev: StatusState, formData: FormData): Promise<StatusState> {
  const parsed = checkStatusSchema.safeParse({ registrationNumber: formData.get("registrationNumber") });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.flatten().fieldErrors.registrationNumber?.[0] ?? "Nomor pendaftaran tidak valid." };
  }

  let supabase;
  try {
    supabase = createServiceClient();
  } catch {
    return { status: "error", message: "Layanan cek status belum aktif. Hubungi admin sekolah via WhatsApp." };
  }

  const { data, error } = await supabase
    .from("ppdb_registrations")
    .select("registration_number, child_name, group_target, created_at, status, status_note")
    .eq("registration_number", parsed.data.registrationNumber)
    .maybeSingle();

  if (error) return { status: "error", message: "Terjadi kesalahan. Coba lagi nanti." };
  if (!data) {
    return { status: "error", message: "Nomor pendaftaran tidak ditemukan. Periksa kembali penulisannya." };
  }

  const meta = STATUS_META[data.status] ?? STATUS_META.menunggu;
  return {
    status: "found",
    registrationNumber: data.registration_number,
    childName: data.child_name,
    groupTarget: data.group_target,
    submittedAt: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(data.created_at)),
    statusLabel: meta.label,
    statusText: meta.text,
    statusNote: data.status_note ?? null,
  };
}
