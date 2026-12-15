/**
 * SUMBER DATA TUNGGAL informasi sekolah untuk Tahap 1-3.
 * (Mulai Tahap 5 data ini dibaca dari database dan diedit lewat dashboard admin.)
 *
 * ATURAN PRD: jangan mengarang informasi. Setiap fakta punya penanda `verified`.
 *  - verified: true  -> tampil di website publik
 *  - verified: false -> hanya tampil saat `npm run dev` dengan label "Menunggu konfirmasi sekolah"
 * Setelah sekolah mengonfirmasi, ubah `verified` menjadi true.
 */

export const siteConfig = {
  name: "RA Islamic Cendekia Bojonegoro",
  shortName: "RA ICB",
  tagline: "Religius dan Humanis", // tertulis pada logo resmi
  description:
    "Website resmi RA Islamic Cendekia Bojonegoro, Raudhatul Athfal di Kabupaten Bojonegoro. Informasi sekolah, kegiatan, dan pendaftaran peserta didik baru.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "id_ID",
} as const;

/** Data agregat siswa aktif dari sekolah (PRD 8.1). Sementara; Tahap 5 menghitung dari tabel `students`. */
export const studentStats = { raA: 9, raB: 6, total: 15 } as const;

type Fact<T> = { value: T; verified: boolean };

export const schoolFacts = {
  jenjang: { value: "RA (Raudhatul Athfal)", verified: true } as Fact<string>,
  kelompok: { value: "RA A dan RA B", verified: true } as Fact<string>,
  npsn: { value: "70045088", verified: true } as Fact<string>,
  status: { value: "Swasta", verified: true } as Fact<string>,
  akreditasi: { value: "C", verified: true } as Fact<string>,
  berdiri: { value: "6 November 2023", verified: true } as Fact<string>,
  kepalaRA: { value: "Rohmah Sudar Wulan, S.Pd.", verified: true } as Fact<string>,
} as const;

export const contactInfo = {
  address: {
    value: "Jl. Pondok Pinang, Gg. 4, RT 20 / RW 02, Kel. Ngrowo, Kec. Bojonegoro, Kab. Bojonegoro, Jawa Timur 62119",
    short: "Jl. Pondok Pinang, Gg. 4, Kel. Ngrowo, Kec. Bojonegoro",
    verified: true,
  },
  // Nomor admin sekolah (dikonfirmasi pengelola). Format internasional tanpa 0 / + untuk tautan wa.me
  phone: { value: "6285852193561", display: "0858-5219-3561", verified: true },
  facebook: {
    label: "RA Islam Cendekia Bojonegoro",
    value: "https://www.facebook.com/share/1D14fWAb3H/?mibextid=wwXIfr",
    verified: true,
  },
  youtube: {
    label: "RA Islamic Cendekia Bojonegoro",
    value: "https://youtube.com/@raislamiccendekia20",
    verified: true,
  },
  instagram: { label: "", value: "", verified: false },
  email: { value: "raislamiccendekia20@gmail.com", verified: true } as Fact<string>,
} as const;

/** Kalimat penyambut (Bahasa Indonesia dan Inggris) dari sekolah. */
export const welcomeTagline = {
  id: "Anak Anda berhak mendapatkan awal terbaik dalam hidup, dan itu dimulai di sini.",
  en: "Your child deserves the best start in life, and it begins here.",
} as const;

/** Batas usia kelompok (dari sekolah). Tanggal patokan usia dapat diubah admin di Pengaturan PPDB (Tahap 5). */
export const admissionAges = {
  raA: { min: 4, max: 5, label: "4-5 tahun" },
  raB: { min: 5, max: 6, label: "5-6 tahun" },
  cutoff: { month: 7, day: 1 }, // 1 Juli tahun ajaran yang akan dimulai
} as const;

/** Tautan WhatsApp ke admin sekolah dengan pesan awal yang sudah terisi. */
export function whatsappLink(message = "Assalamu'alaikum, saya ingin bertanya tentang RA Islamic Cendekia Bojonegoro.") {
  return `https://wa.me/${contactInfo.phone.value}?text=${encodeURIComponent(message)}`;
}

/** Konten narasi yang butuh naskah resmi sekolah. Ubah ke true setelah disahkan kepala RA. */
export const contentPublished = {
  history: true, // /profil/sejarah: hanya memuat fakta terkonfirmasi (tanggal berdiri + jejak kegiatan)
  visionMission: true, // naskah disetujui Kepala RA
  headmasterWelcome: true, // naskah disetujui Kepala RA
} as const;

/** Tampilkan fakta bila sudah terverifikasi, atau bila sedang mode pengembangan. */
export function showFact(verified: boolean) {
  return verified || process.env.NODE_ENV !== "production";
}
export function isUnverified(verified: boolean) {
  return !verified && process.env.NODE_ENV !== "production";
}
