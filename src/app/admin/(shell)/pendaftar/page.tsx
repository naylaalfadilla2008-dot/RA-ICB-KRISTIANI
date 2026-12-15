import Link from "next/link";
import { Search } from "lucide-react";
import { AdminPageHeader, EmptyState } from "@/components/admin/AdminUI";
import { DbNotice } from "@/components/admin/DbNotice";
import { safeQuery } from "@/lib/admin/queries";
import { STATUS_META } from "@/lib/validations/ppdb";
import { cn } from "@/lib/utils";

export const metadata = { title: "Pendaftaran" };

type Row = {
  id: string;
  registration_number: string;
  child_name: string;
  group_target: string;
  parent_name: string;
  parent_phone: string;
  status: string;
  created_at: string;
};

const statusTone: Record<string, string> = {
  menunggu: "bg-warn/10 text-warn",
  diverifikasi: "bg-forest/10 text-forest",
  diterima: "bg-[#25d366]/15 text-[#128c4a]",
  ditolak: "bg-danger/10 text-danger",
};

export default async function PendaftarPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const { q = "", status = "" } = await searchParams;

  const result = await safeQuery<Row[]>(async (supabase) => {
    let query = supabase
      .from("ppdb_registrations")
      .select("id, registration_number, child_name, group_target, parent_name, parent_phone, status, created_at")
      .order("created_at", { ascending: false })
      .limit(200);
    if (q) query = query.or(`child_name.ilike.%${q.replace(/[%,]/g, "")}%,registration_number.ilike.%${q.replace(/[%,]/g, "")}%,parent_name.ilike.%${q.replace(/[%,]/g, "")}%`);
    if (status) query = query.eq("status", status);
    const { data, error } = await query;
    return { data: (data as Row[] | null) ?? [], error };
  });

  return (
    <>
      <AdminPageHeader title="Pendaftaran PPDB" description="Daftar pendaftar, verifikasi, dan ubah status." />
      <DbNotice state={result.state} />

      <form className="mb-6 flex flex-col gap-3 rounded-2xl border border-sand bg-white p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="q" className="mb-1.5 block text-sm font-semibold text-forest">Cari</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              id="q"
              name="q"
              defaultValue={q}
              placeholder="Nama anak, wali, atau nomor pendaftaran"
              className="w-full rounded-xl border border-sand bg-white py-2.5 pl-10 pr-4 outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40"
            />
          </div>
        </div>
        <div>
          <label htmlFor="status" className="mb-1.5 block text-sm font-semibold text-forest">Status</label>
          <select id="status" name="status" defaultValue={status} className="w-full rounded-xl border border-sand bg-white px-4 py-2.5 outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40 sm:w-48">
            <option value="">Semua status</option>
            {Object.entries(STATUS_META).map(([v, m]) => (
              <option key={v} value={v}>{m.label}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="h-11 rounded-full bg-forest px-6 text-sm font-semibold text-ivory transition hover:bg-forest-deep">
          Terapkan
        </button>
        {(q || status) && (
          <Link href="/admin/pendaftar" className="flex h-11 items-center px-3 text-sm font-semibold text-forest hover:underline">
            Reset
          </Link>
        )}
      </form>

      {result.state === "ok" &&
        (result.data.length === 0 ? (
          <EmptyState
            title={q || status ? "Tidak ada pendaftar yang cocok" : "Belum ada pendaftaran masuk"}
            description={q || status ? "Coba kata kunci atau filter lain." : "Pendaftar yang mengirim formulir PPDB akan tampil di sini."}
          />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-sand bg-white shadow-soft">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead className="border-b border-sand bg-sand/40 text-xs uppercase tracking-wider text-ink-soft">
                <tr>
                  <th className="px-5 py-3">No. Pendaftaran</th>
                  <th className="px-5 py-3">Anak</th>
                  <th className="px-5 py-3">Wali</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Daftar</th>
                  <th className="px-5 py-3"><span className="sr-only">Aksi</span></th>
                </tr>
              </thead>
              <tbody>
                {result.data.map((r) => (
                  <tr key={r.id} className="border-b border-sand/60 last:border-0 hover:bg-sand/20">
                    <td className="px-5 py-3 font-mono text-xs font-semibold text-forest">{r.registration_number}</td>
                    <td className="px-5 py-3">
                      <p className="font-semibold text-charcoal">{r.child_name}</p>
                      <p className="text-xs text-ink-soft">{r.group_target}</p>
                    </td>
                    <td className="px-5 py-3">
                      <p>{r.parent_name}</p>
                      <p className="text-xs text-ink-soft">{r.parent_phone}</p>
                    </td>
                    <td className="px-5 py-3">
                      <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", statusTone[r.status] ?? "bg-sand text-ink-soft")}>
                        {STATUS_META[r.status]?.label ?? r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-ink-soft">
                      {new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(r.created_at))}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link href={`/admin/pendaftar/${r.id}`} className="rounded-full px-3 py-1.5 text-sm font-semibold text-forest hover:bg-forest/10">
                        Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
    </>
  );
}
