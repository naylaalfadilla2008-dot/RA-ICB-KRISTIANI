/**
 * Daftar foto asli dari mentahan sekolah.
 * permission: true  = izin publikasi sudah dikonfirmasi pengelola (guru dan wali murid), boleh tayang.
 * permission: false = TIDAK boleh tayang. Gunakan bila ada wali/guru yang menarik izin.
 * Tahap 5: foto dikelola lewat dashboard admin + Supabase Storage.
 */
export type MediaItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** guru = foto tenaga pendidik; kegiatan = dokumentasi (memuat anak) */
  kind: "guru" | "kegiatan";
  permission: boolean;
};

export const media: MediaItem[] = [
  { id: "kepala-ra", src: "/images/guru/kepala-ra.jpg", alt: "Rohmah Sudar Wulan, S.Pd., Kepala RA", caption: "Kepala RA", width: 501, height: 890, kind: "guru", permission: true },
  { id: "guru-1", src: "/images/guru/guru-1.jpg", alt: "Zumrotus Sa’adah, S.Pd., guru", caption: "Guru", width: 505, height: 898, kind: "guru", permission: true },
  { id: "guru-2", src: "/images/guru/guru-2.jpg", alt: "Mar’atus Sholikhah, S.H., S.Pd., guru", caption: "Guru", width: 492, height: 874, kind: "guru", permission: true },
  { id: "upgrading-guru", src: "/images/kegiatan/upgrading-guru.jpg", alt: "Kegiatan upgrading guru RA se-Kecamatan Bojonegoro", caption: "Upgrading guru RA se-Kecamatan Bojonegoro", width: 1280, height: 960, kind: "kegiatan", permission: true },
  { id: "khataman-ramadan", src: "/images/kegiatan/khataman-ramadan.jpg", alt: "Kegiatan khataman bulan Ramadan", caption: "Khataman bulan Ramadan", width: 720, height: 1280, kind: "kegiatan", permission: true },
  { id: "zakat-fitrah", src: "/images/kegiatan/zakat-fitrah.jpg", alt: "Kegiatan pembagian zakat fitrah", caption: "Pembagian zakat fitrah", width: 720, height: 1282, kind: "kegiatan", permission: true },
  { id: "study-museum", src: "/images/kegiatan/study-museum.jpg", alt: "Kegiatan studi ke Museum Bojonegoro", caption: "Studi ke Museum Bojonegoro", width: 720, height: 1280, kind: "kegiatan", permission: true },
  { id: "wisuda", src: "/images/kegiatan/wisuda.jpg", alt: "Kegiatan wisuda", caption: "Wisuda", width: 809, height: 607, kind: "kegiatan", permission: true },
  { id: "hari-pramuka", src: "/images/kegiatan/hari-pramuka.jpg", alt: "Kegiatan Hari Pramuka", caption: "Hari Pramuka", width: 777, height: 584, kind: "kegiatan", permission: true },
  { id: "lomba-mewarnai", src: "/images/kegiatan/lomba-mewarnai.jpg", alt: "Kegiatan lomba mewarnai", caption: "Lomba mewarnai", width: 721, height: 541, kind: "kegiatan", permission: true },
  { id: "jalan-sehat", src: "/images/kegiatan/jalan-sehat-hias-payung.jpg", alt: "Jalan sehat Hari Santri dengan hias payung", caption: "Jalan sehat Hari Santri, hias payung", width: 795, height: 596, kind: "kegiatan", permission: true },
  { id: "outbound", src: "/images/kegiatan/outbound.jpg", alt: "Poster kegiatan outbound", caption: "Outbound", width: 1080, height: 1350, kind: "kegiatan", permission: true },
  { id: "juara-hias-payung", src: "/images/kegiatan/juara-hias-payung.jpg", alt: "Juara lomba hias payung", caption: "Juara lomba hias payung", width: 683, height: 513, kind: "kegiatan", permission: true },
  { id: "gernasratik", src: "/images/kegiatan/lomba-gernasratik.jpg", alt: "Lomba Gernasratik", caption: "Lomba Gernasratik", width: 521, height: 693, kind: "kegiatan", permission: true },
  { id: "kbm-1", src: "/images/kegiatan/kbm-1.jpg", alt: "Kegiatan belajar mengajar", caption: "Kegiatan belajar mengajar", width: 720, height: 1280, kind: "kegiatan", permission: true },
  { id: "kbm-2", src: "/images/kegiatan/kbm-2.jpg", alt: "Kegiatan belajar mengajar di kelas", caption: "Kegiatan belajar mengajar", width: 1024, height: 768, kind: "kegiatan", permission: true },
  { id: "kbm-3", src: "/images/kegiatan/kbm-3.jpg", alt: "Kegiatan belajar mengajar", caption: "Kegiatan belajar mengajar", width: 768, height: 1024, kind: "kegiatan", permission: true },
  { id: "kbm-4", src: "/images/kegiatan/kbm-4.jpg", alt: "Kegiatan belajar mengajar", caption: "Kegiatan belajar mengajar", width: 600, height: 800, kind: "kegiatan", permission: true },
];

/** Foto yang boleh tayang di website publik (izin sudah dikonfirmasi). */
export const publishableMedia = media.filter((m) => m.permission);

export function getMedia(id: string) {
  const m = media.find((x) => x.id === id);
  return m && m.permission ? m : undefined;
}
