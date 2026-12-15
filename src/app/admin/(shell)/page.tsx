import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdminPageHeader, EmptyState, StatCard } from "@/components/admin/AdminUI";
import { DbNotice } from "@/components/admin/DbNotice";
import { safeQuery } from "@/lib/admin/queries";
import { studentStats } from "@/content/site";
import { STATUS_META } from "@/lib/validations/ppdb";
import { cn } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

type StudentRow = { group_name: string; status: string };
type Registration = { id: string; registration_number: string; child_name: string; status: string; created_at: string };

export default async function AdminDashboardPage() {
  const students = await safeQuery<StudentRow[]>(async (supabase) => {
    const { data, error } = await supabase.from("students").select("group_name, status");
    return { data: data as StudentRow[] | null, error };
  });
  const registrations = await safeQuery<Registration[]>(async (supabase) => {
    const { data, error } = await supabase
      .from("ppdb_registrations")
      .select("id, registration_number, child_name, status, created_at")
      .order("created_at", { ascending: false })
      .limit(6);
    return { data: data as Registration[] | null, error };
  });

  const active = students.state === "ok" ? students.data.filter((s) => s.status === "aktif") : [];
  const raA = active.filter((s) => s.group_name === "RA A").length;
  const raB = active.filter((s) => s.group_name === "RA B").length;

  const pendingRegs = registrations.state === "ok" ? registrations.data.filter((r) => r.status === "menunggu").length : null;

  return (
    <>
      <AdminPageHeader title="Dashboard" description="Ringkasan siswa dan pendaftaran RA Islamic Cendekia Bojonegoro." />
      <DbNotice state={students.state === "ok" ? "ok" : students.state} />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="RA A" value={students.state === "ok" ? raA : studentStats.raA} hint="siswa aktif" />
        <StatCard label="RA B" value={students.state === "ok" ? raB : studentStats.raB} hint="siswa aktif" />
        <StatCard label="Total siswa aktif" value={students.state === "ok" ? raA + raB : studentStats.total} hint="anak" accent />
      </div>
      <p className="mt-3 text-xs text-ink-soft">
        {students.state === "ok"
          ? "Dihitung otomatis dari data siswa di database."
          : "Menampilkan angka agregat sekolah sampai database diisi."}
      </p>

      <div className="mb-4 mt-12 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-forest">Pendaftaran PPDB terbaru</h2>
        <Link href="/admin/pendaftar" className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">
          Semua pendaftar <ArrowRight className="size-4" />
        </Link>
      </div>
      {pendingRegs !== null && pendingRegs > 0 && (
        <p className="mb-4 rounded-xl border border-warn/30 bg-warn/10 px-4 py-3 text-sm text-warn">
          {pendingRegs} pendaftaran menunggu verifikasi.
        </p>
      )}
      {registrations.state === "ok" && registrations.data.length > 0 ? (
        <ul className="divide-y divide-sand overflow-hidden rounded-2xl border border-sand bg-white shadow-soft">
          {registrations.data.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/pendaftar/${r.id}`} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 transition hover:bg-sand/30">
                <span>
                  <span className="block font-semibold text-charcoal">{r.child_name}</span>
                  <span className="font-mono text-xs text-ink-soft">{r.registration_number}</span>
                </span>
                <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", r.status === "menunggu" ? "bg-warn/10 text-warn" : r.status === "diterima" ? "bg-[#25d366]/15 text-[#128c4a]" : r.status === "ditolak" ? "bg-danger/10 text-danger" : "bg-forest/10 text-forest")}>
                  {STATUS_META[r.status]?.label ?? r.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title="Belum ada pendaftaran masuk" description="Pendaftar yang mengirim formulir PPDB akan tampil di sini." />
      )}
    </>
  );
}
