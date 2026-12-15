import { contentPublished } from "./site";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** Halaman yang baru tampil publik setelah konten resminya disahkan. */
  requires?: keyof typeof contentPublished;
};

export type NavGroup = { label: string; children: NavLink[] };
export type NavEntry = ({ label: string; href: string } & { children?: undefined }) | (NavGroup & { href?: undefined });

export const mainNav: NavEntry[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    children: [
      { label: "Profil Sekolah", href: "/profil", description: "Identitas dan pengantar lembaga" },
      { label: "Kepala RA dan Guru", href: "/guru", description: "Tenaga pendidik kami" },
      { label: "Sejarah", href: "/profil/sejarah", description: "Perjalanan sekolah", requires: "history" },
      { label: "Visi dan Misi", href: "/profil/visi-misi", description: "Arah dan tujuan", requires: "visionMission" },
    ],
  },
  {
    label: "Informasi",
    children: [
      { label: "Program", href: "/program", description: "Program dan kegiatan belajar" },
      { label: "Fasilitas", href: "/fasilitas", description: "Sarana untuk anak" },
      { label: "Kurikulum", href: "/kurikulum", description: "Arah pembelajaran" },
      { label: "Berita", href: "/berita", description: "Kabar dan pengumuman" },
      { label: "Galeri", href: "/galeri", description: "Dokumentasi kegiatan" },
    ],
  },
  { label: "PPDB", href: "/ppdb" },
  { label: "Kontak", href: "/kontak" },
];

export const ctaLink = { label: "Daftar Sekarang", href: "/ppdb/daftar" };

export const footerLinks: { label: string; href: string }[] = [
  { label: "Profil Sekolah", href: "/profil" },
  { label: "Kepala RA dan Guru", href: "/guru" },
  { label: "Program", href: "/program" },
  { label: "Fasilitas", href: "/fasilitas" },
  { label: "Kurikulum", href: "/kurikulum" },
  { label: "Berita", href: "/berita" },
  { label: "Galeri", href: "/galeri" },
  { label: "Informasi PPDB", href: "/ppdb" },
  { label: "Cek Status Pendaftaran", href: "/ppdb/cek-status" },
  { label: "Kontak", href: "/kontak" },
];

/** true bila link boleh tampil sekarang (mode dev menampilkan semuanya dengan label Draf). */
export function isLinkVisible(link: NavLink) {
  if (!link.requires) return true;
  return contentPublished[link.requires] || process.env.NODE_ENV !== "production";
}
export function isLinkDraft(link: NavLink) {
  return !!link.requires && !contentPublished[link.requires];
}

export const adminNav: { label: string; href: string; icon: string; group?: string }[] = [
  { label: "Dashboard", href: "/admin", icon: "LayoutDashboard" },
  { label: "Pendaftaran", href: "/admin/pendaftar", icon: "ClipboardList", group: "Operasional" },
  { label: "Data Siswa", href: "/admin/siswa", icon: "Users", group: "Operasional" },
  { label: "Profil Sekolah", href: "/admin/konten/profil", icon: "School", group: "Konten" },
  { label: "Guru", href: "/admin/konten/guru", icon: "GraduationCap", group: "Konten" },
  { label: "Program", href: "/admin/konten/program", icon: "Sprout", group: "Konten" },
  { label: "Fasilitas", href: "/admin/konten/fasilitas", icon: "Building2", group: "Konten" },
  { label: "Kurikulum", href: "/admin/konten/kurikulum", icon: "BookOpen", group: "Konten" },
  { label: "Berita", href: "/admin/berita", icon: "Newspaper", group: "Konten" },
  { label: "Galeri", href: "/admin/galeri", icon: "Images", group: "Konten" },
  { label: "Pengaturan PPDB", href: "/admin/pengaturan-ppdb", icon: "Settings2", group: "Pengaturan" },
  { label: "Pengaturan Akun", href: "/admin/pengaturan-akun", icon: "UserCog", group: "Pengaturan" },
];
