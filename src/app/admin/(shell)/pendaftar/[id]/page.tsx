import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { DbNotice } from "@/components/admin/DbNotice";
import { StatusForm } from "@/components/admin/StatusForm";
import { DocumentLinks } from "@/components/admin/DocumentLinks";
import { safeQuery } from "@/lib/admin/queries";
import { STATUS_META } from "@/lib/validations/ppdb";

export const metadata = { title: "Detail Pendaftar" };

type Detail = {
  id: string;
  registration_number: string;
  academic_year: string;
  child_name: string;
  child_nickname: string | null;
  gender: string;
  birth_place: string;
  birth_date: string;
  group_target: string;
  address: string;
  health_notes: string | null;
  parent_name: string;
  parent_relation: string;
  parent_phone: string;
  parent_email: string | null;
  status: string;
  status_note: string | null;
  created_at: string;
};

function Row({ k, v }: { k: string; v?: string | null }) {
  if (!v) return null;
  return (
    <div className="flex flex-col gap-0.5 border-b border-sand/60 py-2.5 last:border-0 sm:flex-row sm:gap-4">
      <dt className="w-44 shrink-0 text-sm text-ink-soft">{k}</dt>
      <dd className="text-sm font-medium text-charcoal">{v}</dd>
    </div>
  );
}

export default async function PendaftarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await safeQuery<Detail>(async (supabase) => {
    const { data, error } = await supabase.from("ppdb_registrations").select("*").eq("id", id).maybeSingle();
    return { data: (data as Detail | null) ?? null, error };
  });

  if (result.state === "ok" && !result.data) notFound();

  return (
    <>
      <Link href="/admin/pendaftar" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline">
        <ArrowLeft className="size-4" /> Daftar pendaftar
      </Link>
      {result.state !== "ok" ? (
        <>
          <AdminPageHeader title="Detail Pendaftar" />
          <DbNotice state={result.state} />
        </>
      ) : (
        (() => {
          const r = result.data;
          return (
            <>
              <AdminPageHeader
                title={r.child_name}
                description={`${r.registration_number} · ${STATUS_META[r.status]?.label ?? r.status}`}
              />
              <div className="grid gap-6 lg:grid-cols-2">
                <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft">
                  <h2 className="font-heading text-lg font-bold text-forest">Data Calon Siswa</h2>
                  <dl className="mt-4">
                    <Row k="Nomor pendaftaran" v={r.registration_number} />
                    <Row k="Tahun ajaran" v={r.academic_year} />
                    <Row k="Nama lengkap" v={r.child_name} />
                    <Row k="Nama panggilan" v={r.child_nickname} />
                    <Row k="Jenis kelamin" v={r.gender === "L" ? "Laki-laki" : "Perempuan"} />
                    <Row k="Tempat, tanggal lahir" v={`${r.birth_place}, ${new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(new Date(r.birth_date))}`} />
                    <Row k="Kelompok" v={r.group_target} />
                    <Row k="Alamat" v={r.address} />
                    <Row k="Catatan kesehatan" v={r.health_notes} />
                    <Row k="Daftar pada" v={new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(r.created_at))} />
                  </dl>
                </section>
                <div className="space-y-6">
                  <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft">
                    <h2 className="font-heading text-lg font-bold text-forest">Data Wali</h2>
                    <dl className="mt-4">
                      <Row k="Nama" v={r.parent_name} />
                      <Row k="Hubungan" v={r.parent_relation} />
                      <Row k="WhatsApp" v={r.parent_phone} />
                      <Row k="Email" v={r.parent_email} />
                    </dl>
                    <a
                      href={`https://wa.me/62${r.parent_phone.replace(/\D/g, "").replace(/^0/, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-10 items-center rounded-full bg-[#25d366] px-5 text-sm font-semibold text-white transition hover:bg-[#1fbd5b]"
                    >
                      Chat wali
                    </a>
                  </section>
                  <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft">
                    <h2 className="font-heading text-lg font-bold text-forest">Dokumen</h2>
                    <p className="mt-1 text-sm text-ink-soft">Buka fotokopi/scan yang diunggah wali.</p>
                    <div className="mt-4">
                      <DocumentLinks id={r.id} />
                    </div>
                  </section>
                  <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft">
                    <h2 className="font-heading text-lg font-bold text-forest">Status Verifikasi</h2>
                    <p className="mt-1 text-sm text-ink-soft">Status ini yang dilihat wali saat mengecek nomor pendaftarannya.</p>
                    <div className="mt-4">
                      <StatusForm id={r.id} status={r.status} note={r.status_note} />
                    </div>
                  </section>
                </div>
              </div>
            </>
          );
        })()
      )}
    </>
  );
}
