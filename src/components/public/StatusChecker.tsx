"use client";

import { useActionState } from "react";
import { CircleAlert, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WaIcon } from "@/components/public/WhatsAppFab";
import { whatsappLink } from "@/content/site";
import { checkRegistrationStatus, type StatusState } from "@/app/(public)/ppdb/actions";
import { cn } from "@/lib/utils";

const initial: StatusState = { status: "idle" };

const toneClass: Record<string, string> = {
  wait: "bg-warn/10 text-warn border-warn/30",
  info: "bg-forest/5 text-forest border-forest/30",
  ok: "bg-[#25d366]/10 text-[#128c4a] border-[#25d366]/40",
  bad: "bg-danger/5 text-danger border-danger/30",
};

export function StatusChecker() {
  const [state, formAction, pending] = useActionState(checkRegistrationStatus, initial);

  return (
    <div className="space-y-8">
      <form action={formAction} noValidate className="rounded-[2rem] border border-sand bg-white p-6 shadow-soft sm:p-8">
        <label htmlFor="registrationNumber" className="mb-1.5 block text-sm font-semibold text-forest">
          Nomor pendaftaran
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="registrationNumber"
            name="registrationNumber"
            placeholder="Contoh: PPDB-2026-A1B2C3"
            autoComplete="off"
            className="h-12 w-full rounded-xl border border-sand bg-white px-4 uppercase outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40"
          />
          <Button type="submit" size="lg" disabled={pending} className="shrink-0">
            <Search className="size-4" /> {pending ? "Mencari..." : "Cek Status"}
          </Button>
        </div>
        <p className="mt-3 text-sm text-ink-soft">Nomor ini Anda terima setelah mengirim formulir pendaftaran.</p>
        {state.status === "error" && (
          <p role="alert" className="mt-4 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
            {state.message}
          </p>
        )}
      </form>

      {state.status === "found" && (
        <div className="rounded-[2rem] border border-sand bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">Nomor Pendaftaran</p>
              <p className="font-heading text-xl font-extrabold text-forest">{state.registrationNumber}</p>
            </div>
            <span className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", toneClass["wait"])}>{state.statusLabel}</span>
          </div>
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-ink-soft">Nama anak</dt>
              <dd className="font-semibold text-charcoal">{state.childName}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Kelompok</dt>
              <dd className="font-semibold text-charcoal">{state.groupTarget}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Tanggal daftar</dt>
              <dd className="font-semibold text-charcoal">{state.submittedAt}</dd>
            </div>
          </dl>
          <p className="mt-5 flex items-start gap-2 rounded-xl bg-sand/60 px-4 py-3 text-sm text-charcoal">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-forest" />
            <span>
              {state.statusText}
              {state.statusNote && <span className="mt-1 block text-ink-soft">Catatan admin: {state.statusNote}</span>}
            </span>
          </p>
          <a
            href={whatsappLink(`Assalamu'alaikum, saya ingin menanyakan status pendaftaran dengan nomor ${state.registrationNumber}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-[#25d366] px-6 text-sm font-semibold text-white transition hover:bg-[#1fbd5b]"
          >
            <WaIcon className="size-4" /> Tanya admin
          </a>
        </div>
      )}
    </div>
  );
}
