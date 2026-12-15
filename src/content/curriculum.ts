/**
 * Kurikulum. SENGAJA KOSONG sampai sekolah memberikan dokumen resmi.
 * Tahap 5: dikelola admin (tabel `curriculum_contents`).
 */
export type CurriculumSection = { id: string; title: string; paragraphs: string[]; documentUrl?: string };
export const curriculum: CurriculumSection[] = [];
