import { DatabaseZap, Terminal } from "lucide-react";

/**
 * Pemberitahuan saat database belum disiapkan (Supabase kosong / migration belum jalan),
 * supaya halaman admin tetap bisa dibuka saat pengembangan.
 */
export function DbNotice({ state }: { state: "ok" | "unconfigured" | "error" }) {
  if (state === "ok") return null;
  if (state === "error") {
    return (
      <div role="alert" className="mb-6 rounded-2xl border border-danger/30 bg-danger/5 p-5 text-sm text-danger">
        Gagal membaca database. Periksa koneksi Supabase lalu coba lagi.
      </div>
    );
  }
  return (
    <div className="mb-6 rounded-2xl border border-dashed border-gold/70 bg-sand/40 p-5">
      <p className="flex items-center gap-2 font-semibold text-forest">
        <DatabaseZap aria-hidden className="size-5 text-gold-deep" /> Database belum disiapkan
      </p>
      <p className="mt-2 text-sm text-ink-soft">
        Isi kunci Supabase di <code className="rounded bg-white px-1.5 py-0.5">.env.local</code>, lalu jalankan migration
        di SQL Editor. Data akan tampil di sini setelah itu.
      </p>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
        <Terminal aria-hidden className="size-4 shrink-0" />
        <code className="break-all rounded bg-white px-1.5 py-0.5">supabase/migrations/0001_ppdb.sql</code> lalu
        <code className="rounded bg-white px-1.5 py-0.5">0002_admin.sql</code>
      </p>
    </div>
  );
}
