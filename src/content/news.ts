/**
 * Berita dan pengumuman. SENGAJA KOSONG: belum ada berita resmi dari sekolah.
 * Tahap 5: dikelola admin dari dashboard (tabel `news`). Bila sudah ada isi, halaman /berita
 * dan section berita di beranda otomatis tampil.
 */
export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[]; // satu string = satu paragraf
  category: string;
  /** ISO date. Kosong = tanggal belum diketahui, jadi tanggal tidak ditampilkan (jangan menebak). */
  publishedAt?: string;
  coverPhotoId?: string;
  /** Slug album galeri terkait */
  albumSlug?: string;
  featured?: boolean;
};

/**
 * Berita awal disusun dari dokumentasi foto kegiatan sekolah. Isinya sengaja singkat dan hanya memuat
 * fakta yang terlihat pada foto/dokumen mentahan (tanpa tanggal, nama pemenang, atau peringkat).
 * Pengelola dapat menambah detail dan tanggal lewat dashboard (Tahap 5).
 */
export const news: NewsItem[] = [
  {
    slug: "juara-lomba-hias-payung",
    title: "Juara Lomba Hias Payung",
    excerpt: "RA Islamic Cendekia Bojonegoro meraih juara pada lomba hias payung.",
    body: [
      "RA Islamic Cendekia Bojonegoro meraih juara pada lomba hias payung.",
      "Kegiatan jalan sehat Hari Santri dengan hias payung juga didokumentasikan oleh sekolah. Foto-fotonya dapat dilihat pada album kegiatan.",
    ],
    category: "Prestasi",
    coverPhotoId: "juara-hias-payung",
    albumSlug: "jalan-sehat-hias-payung",
    featured: true,
  },
  {
    slug: "lomba-gernasratik",
    title: "Mengikuti Lomba Gernasratik",
    excerpt: "RA Islamic Cendekia Bojonegoro mengikuti kegiatan lomba Gernasratik (Gerakan Nasional RA Membaik).",
    body: ["RA Islamic Cendekia Bojonegoro mengikuti kegiatan lomba Gernasratik (Gerakan Nasional RA Membaik). Dokumentasi kegiatan dapat dilihat pada album foto."],
    category: "Kegiatan",
    coverPhotoId: "gernasratik",
    albumSlug: "lomba-gernasratik",
  },
  {
    slug: "lomba-mewarnai",
    title: "Lomba Mewarnai",
    excerpt: "Anak-anak RA Islamic Cendekia Bojonegoro mengikuti lomba mewarnai.",
    body: ["Anak-anak RA Islamic Cendekia Bojonegoro mengikuti lomba mewarnai. Dokumentasi kegiatan dapat dilihat pada album foto."],
    category: "Kegiatan",
    coverPhotoId: "lomba-mewarnai",
    albumSlug: "lomba-mewarnai",
  },
  {
    slug: "upgrading-guru-ra-kecamatan-bojonegoro",
    title: "Upgrading Guru RA se-Kecamatan Bojonegoro",
    excerpt: "Guru RA Islamic Cendekia Bojonegoro mengikuti kegiatan upgrading guru RA se-Kecamatan Bojonegoro.",
    body: ["Guru RA Islamic Cendekia Bojonegoro mengikuti kegiatan upgrading guru RA se-Kecamatan Bojonegoro. Dokumentasi kegiatan dapat dilihat pada album foto."],
    category: "Kegiatan",
    coverPhotoId: "upgrading-guru",
    albumSlug: "upgrading-guru",
  },
];

/** Berdasarkan tanggal (terbaru dulu) bila ada; berita tanpa tanggal mengikuti urutan di daftar. */
export const getNews = () =>
  news
    .map((n, i) => ({ n, i }))
    .sort((a, b) => (b.n.publishedAt ?? "").localeCompare(a.n.publishedAt ?? "") || a.i - b.i)
    .map((x) => x.n);
export const getNewsItem = (slug: string) => news.find((n) => n.slug === slug);

export function formatDate(iso?: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(iso));
}
