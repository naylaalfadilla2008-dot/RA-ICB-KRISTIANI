import { AdminPageHeader } from "@/components/admin/AdminUI";
import { guardAdminPage } from "@/lib/auth/admin-access";
import { readContent } from "@/lib/content/db";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { missions, vision, welcome } from "@/content/profile";

export const metadata = { title: "Konten Profil" };

type Row = {
  vision: string;
  missions: string[];
  welcome_excerpt: string;
  headmaster_name: string;
  headmaster_role: string;
};

export default async function Page() {
  await guardAdminPage();
  const db = await readContent<Row>(async (supabase) => {
    const { data, error } = await supabase.from("school_profile").select("vision, missions, welcome_excerpt, headmaster_name, headmaster_role").eq("id", true).maybeSingle();
    return { data: data as Row | null, error };
  });

  const values: Row = db ?? {
    vision,
    missions,
    welcome_excerpt: welcome.excerpt,
    headmaster_name: welcome.author,
    headmaster_role: welcome.role,
  };

  return (
    <>
      <AdminPageHeader title="Konten Profil" description="Visi, misi, sambutan, dan Kepala RA yang tampil di website." />
      {!db && (
        <p className="mb-5 rounded-xl border border-dashed border-gold/60 bg-sand/40 px-4 py-3 text-sm text-ink-soft">
          Database belum berisi profil. Yang tampil di bawah berasal dari file konten; simpan untuk memindahkannya ke database.
        </p>
      )}
      <div className="max-w-3xl rounded-2xl border border-sand bg-white p-6 shadow-soft sm:p-8">
        <ProfileForm values={values} />
      </div>
    </>
  );
}
