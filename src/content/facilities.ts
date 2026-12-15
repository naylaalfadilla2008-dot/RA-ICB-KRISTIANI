/**
 * Fasilitas sekolah. Dikonfirmasi pengelola (belum ada foto aktual per fasilitas).
 * Tahap 5: dikelola admin (tabel `facilities`).
 */
export type Facility = { id: string; title: string; description: string; photoId?: string };

export const facilities: Facility[] = [
  {
    id: "ruang-kelas",
    title: "Ruang Kelas Aman dan Nyaman",
    description: "Ruang kelas yang tertata untuk belajar dan bermain, aman serta nyaman untuk anak usia dini.",
  },
  {
    id: "tv-pendidikan",
    title: "TV Pendidikan",
    description: "Media pembelajaran audiovisual agar kegiatan belajar lebih menarik.",
  },
  {
    id: "cctv",
    title: "CCTV",
    description: "Pemantauan area sekolah untuk menjaga keamanan anak.",
  },
  {
    id: "mainan",
    title: "Mainan Edukatif",
    description: "Permainan yang mendukung motorik, kreativitas, dan kemampuan sosial anak.",
  },
];
