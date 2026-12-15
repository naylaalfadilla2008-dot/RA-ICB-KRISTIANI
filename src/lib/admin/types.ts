/** Baris siswa dari tabel `students` (hanya kolom yang ditampilkan di daftar). */
export type Student = {
  id: string;
  name: string;
  group_name: string;
  gender: string;
  status: string;
  is_demo: boolean;
};
