import { AdminPageHeader } from "@/components/admin/AdminUI";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { readContent } from "@/lib/content/db";
import { PpdbSettingsForm } from "@/components/admin/PpdbSettingsForm";
import { upcomingAcademicYear } from "@/lib/validations/ppdb";

export const metadata = { title: "Pengaturan PPDB" };

type Row = {
  academic_year: string;
  registration_open: boolean;
  opens_at: string | null;
  closes_at: string | null;
  age_cutoff_month: number;
  age_cutoff_day: number;
  require_birth_certificate: boolean;
  require_family_card: boolean;
  quota: number | null;
};

export default async function Page() {
  await guardAdminPage();
  const ay = upcomingAcademicYear();
  const db = await readContent<Row>(async (supabase) => {
    const { data, error } = await supabase
      .from("ppdb_settings")
      .select("academic_year, registration_open, opens_at, closes_at, age_cutoff_month, age_cutoff_day, require_birth_certificate, require_family_card, quota")
      .eq("id", true)
      .maybeSingle();
    return { data: data as Row | null, error };
  });

  const values: Row = db ?? {
    academic_year: ay.label,
    registration_open: false,
    opens_at: null,
    closes_at: null,
    age_cutoff_month: 7,
    age_cutoff_day: 1,
    require_birth_certificate: false,
    require_family_card: false,
    quota: null,
  };

  return (
    <>
      <AdminPageHeader title="Pengaturan PPDB" description="Periode pendaftaran, patokan usia, dokumen wajib, dan kuota." />
      {!db && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Database belum berisi pengaturan PPDB. Nilai di bawah adalah bawaan; simpan setelah migration dijalankan.
        </p>
      )}
      <div className="max-w-3xl rounded-2xl border border-sand bg-white p-6 shadow-soft sm:p-8">
        <PpdbSettingsForm
          values={{
            ...values,
            opens_at: values.opens_at ?? "",
            closes_at: values.closes_at ?? "",
          }}
        />
      </div>
    </>
  );
}
