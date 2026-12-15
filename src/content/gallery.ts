/**
 * Album kegiatan dari dokumentasi sekolah. Tanggal kegiatan belum diketahui, jadi tidak ditampilkan.
 * Tahap 5: dikelola dari tabel gallery_albums / gallery_items.
 */
import { getMedia } from "./media";

export type AlbumCategory = "Keagamaan" | "Belajar" | "Lomba dan Perayaan" | "Guru";

export type Album = {
  slug: string;
  title: string;
  category: AlbumCategory;
  photoIds: string[]; // foto pertama = sampul
};

export const albumCategories: AlbumCategory[] = ["Keagamaan", "Belajar", "Lomba dan Perayaan", "Guru"];

export const albums: Album[] = [
  { slug: "wisuda", title: "Wisuda", category: "Lomba dan Perayaan", photoIds: ["wisuda"] },
  { slug: "khataman-ramadan", title: "Khataman bulan Ramadan", category: "Keagamaan", photoIds: ["khataman-ramadan"] },
  { slug: "pembagian-zakat-fitrah", title: "Pembagian zakat fitrah", category: "Keagamaan", photoIds: ["zakat-fitrah"] },
  { slug: "kegiatan-belajar-mengajar", title: "Kegiatan belajar mengajar", category: "Belajar", photoIds: ["kbm-2", "kbm-1", "kbm-3", "kbm-4"] },
  { slug: "studi-museum-bojonegoro", title: "Studi ke Museum Bojonegoro", category: "Belajar", photoIds: ["study-museum"] },
  { slug: "hari-pramuka", title: "Hari Pramuka", category: "Lomba dan Perayaan", photoIds: ["hari-pramuka"] },
  { slug: "lomba-mewarnai", title: "Lomba mewarnai", category: "Lomba dan Perayaan", photoIds: ["lomba-mewarnai"] },
  { slug: "jalan-sehat-hias-payung", title: "Jalan sehat Hari Santri dan hias payung", category: "Lomba dan Perayaan", photoIds: ["jalan-sehat", "juara-hias-payung"] },
  { slug: "outbound", title: "Outbound", category: "Lomba dan Perayaan", photoIds: ["outbound"] },
  { slug: "lomba-gernasratik", title: "Lomba Gernasratik", category: "Lomba dan Perayaan", photoIds: ["gernasratik"] },
  { slug: "upgrading-guru", title: "Upgrading guru RA se-Kecamatan Bojonegoro", category: "Guru", photoIds: ["upgrading-guru"] },
];

/** Album dengan foto yang izinnya sudah true. Album tanpa foto berizin disembunyikan. */
export function getAlbums() {
  return albums
    .map((a) => ({ ...a, photos: a.photoIds.map((id) => getMedia(id)).filter((m): m is NonNullable<typeof m> => !!m) }))
    .filter((a) => a.photos.length > 0);
}
export function getAlbum(slug: string) {
  return getAlbums().find((a) => a.slug === slug);
}
