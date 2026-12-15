/**
 * Program unggulan dan keunggulan sekolah, dari pengelola.
 * Tahap 5: dikelola admin lewat dashboard.
 */
export type Highlight = { id: string; title: string; description?: string };

export const featuredPrograms: Highlight[] = [
  { id: "sholat-dhuha", title: "Membiasakan Sholat Dhuha" },
  { id: "mengaji", title: "Mengaji dan Hafalan Surat Pendek" },
  { id: "hadist-doa", title: "Hafalan Hadist dan Doa Harian" },
  { id: "coding", title: "Coding" },
  { id: "karakter", title: "Pendidikan Karakter" },
  { id: "joyful", title: "Joyful Learning" },
];

export const advantages: Highlight[] = [
  { id: "guru", title: "Guru Profesional dan Berpengalaman" },
  { id: "kelas", title: "Ruang Kelas Nyaman" },
  { id: "ekskul", title: "Ekstrakurikuler Beragam" },
  { id: "lingkungan", title: "Lingkungan Belajar Aman dan Nyaman" },
];

/** Penawaran khusus pendaftaran. */
export const specialOffer = "Seragam olahraga gratis!";
