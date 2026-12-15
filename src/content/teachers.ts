/** Data tenaga pendidik dari mentahan sekolah. Tahap 5: dibaca dari tabel `teachers`. */
export type Teacher = {
  id: string;
  name: string;
  role: string;
  photoId: string; // id di content/media.ts
  head?: boolean;
};

export const teachers: Teacher[] = [
  { id: "rohmah", name: "Rohmah Sudar Wulan, S.Pd.", role: "Kepala RA", photoId: "kepala-ra", head: true },
  { id: "zumrotus", name: "Zumrotus Sa’adah, S.Pd.", role: "Guru", photoId: "guru-1" },
  { id: "maratus", name: "Mar’atus Sholikhah, S.H., S.Pd.", role: "Guru", photoId: "guru-2" },
];
