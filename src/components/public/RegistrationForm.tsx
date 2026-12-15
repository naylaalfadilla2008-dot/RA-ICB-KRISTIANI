"use client";

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Lock, Upload } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { WaIcon } from "@/components/public/WhatsAppFab";
import { whatsappLink } from "@/content/site";
import { submitRegistration, type RegistrationState } from "@/app/(public)/ppdb/actions";
import {
  ageAtCutoff,
  ageWarning,
  ALLOWED_FILE_TYPES,
  childSchema,
  MAX_FILE_SIZE,
  parentSchema,
  postRegisterWaMessage,
  suggestGroup,
  upcomingAcademicYear,
} from "@/lib/validations/ppdb";
import { cn } from "@/lib/utils";

const stepFields = {
  1: ["childName", "childNickname", "gender", "birthPlace", "birthDate", "groupTarget", "address", "healthNotes"],
  2: ["parentName", "parentRelation", "parentPhone", "parentEmail"],
  3: [],
} as const;

const formSchema = childSchema.merge(parentSchema).extend({
  consent: z.boolean().refine((v) => v, "Centang persetujuan untuk melanjutkan"),
});
type FormValues = z.infer<typeof formSchema>;

const steps = [
  { n: 1, label: "Data Anak" },
  { n: 2, label: "Data Wali" },
  { n: 3, label: "Dokumen" },
];

const initial: RegistrationState = { status: "idle" };

export function RegistrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(submitRegistration, initial);
  const [, startTransition] = useTransition();
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<{ photo?: File; birthCertificate?: File; familyCard?: File; fatherKtp?: File; motherKtp?: File }>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});
  const ay = upcomingAcademicYear();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: { childNickname: "", healthNotes: "", parentEmail: "", consent: false, groupTarget: "RA A" },
  });

  // watch(): dibaca untuk pratinjau usia dan ringkasan. Tidak dipakai di luar komponen ini.
  // eslint-disable-next-line react-hooks/incompatible-library
  const birthDate = watch("birthDate");
  const groupTarget = watch("groupTarget");
  const age = birthDate ? ageAtCutoff(birthDate, ay.cutoff) : Number.NaN;
  const suggestion = suggestGroup(age);
  const warning = groupTarget ? ageWarning(age, groupTarget) : "";

  useEffect(() => {
    if (suggestion && groupTarget !== suggestion) setValue("groupTarget", suggestion, { shouldValidate: true });
    // hanya saat tanggal lahir berubah
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suggestion]);

  async function next() {
    const ok = await trigger(stepFields[step as 1 | 2]);
    if (ok) setStep((s) => Math.min(3, s + 1));
  }

  function pickFile(key: "photo" | "birthCertificate" | "familyCard" | "fatherKtp" | "motherKtp", file?: File) {
    if (!file) {
      setFiles((f) => ({ ...f, [key]: undefined }));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFileErrors((e) => ({ ...e, [key]: "Ukuran file maksimal 2 MB" }));
      return;
    }
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setFileErrors((e) => ({ ...e, [key]: "Format harus JPG, PNG, atau WebP" }));
      return;
    }
    setFileErrors((e) => ({ ...e, [key]: "" }));
    setFiles((f) => ({ ...f, [key]: file }));
  }

  const onSubmit = (values: FormValues) => {
    const errs: Record<string, string> = {};
    if (!files.photo) errs.photo = "Pas foto 3x4 wajib diunggah";
    setFileErrors(errs);
    if (Object.keys(errs).length) return;
    const fd = new FormData(formRef.current!);
    fd.set("consent", values.consent ? "true" : "false");
    startTransition(() => formAction(fd));
  };

  if (state.status === "success") {
    return (
      <div className="rounded-[2rem] border border-sand bg-white p-8 shadow-soft sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-[#25d366]/15 text-[#128c4a]">
          <CircleCheck className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-extrabold text-forest sm:text-3xl">Pendaftaran berhasil dikirim</h2>
        <p className="mt-2 text-ink-soft">
          Terima kasih, wali dari <strong className="text-forest">{state.childName}</strong>. Simpan nomor pendaftaran berikut.
        </p>
        <p className="mt-6 rounded-2xl border border-dashed border-gold/70 bg-sand/50 px-6 py-5 text-center">
          <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">Nomor Pendaftaran</span>
          <span className="mt-1 block font-heading text-2xl font-extrabold tracking-wide text-forest sm:text-3xl">{state.registrationNumber}</span>
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink(postRegisterWaMessage(state.childName, state.registrationNumber))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-7 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1fbd5b]"
          >
            <WaIcon className="size-5" /> Hubungi Admin via WhatsApp
          </a>
          <ButtonLink href="/ppdb/cek-status" variant="outline" size="lg">
            Cek Status
          </ButtonLink>
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          Pesan WhatsApp tidak terkirim otomatis: setelah tombol ditekan, tekan tombol kirim di aplikasi WhatsApp. Informasi biaya disampaikan admin.
        </p>
      </div>
    );
  }

  const fieldClass =
    "h-12 w-full rounded-xl border border-sand bg-white px-4 text-charcoal outline-none transition focus:border-forest focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-danger";
  const labelClass = "mb-1.5 block text-sm font-semibold text-forest";
  const errClass = "mt-1.5 text-sm text-danger";

  const FieldError = ({ name }: { name: keyof FormValues }) =>
    errors[name] ? (
      <p role="alert" className={errClass}>
        {errors[name]?.message as string}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-[2rem] border border-sand bg-white p-6 shadow-soft sm:p-10">
      {/* Langkah */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Langkah pendaftaran">
        {steps.map((s) => {
          const active = s.n === step;
          const done = s.n < step;
          return (
            <li key={s.n} className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold transition",
                  active ? "bg-forest text-ivory" : done ? "bg-gold text-forest-deep" : "bg-sand text-ink-soft",
                )}
                aria-current={active ? "step" : undefined}
              >
                {done ? <Check className="size-4" /> : s.n}
              </span>
              <span className={cn("hidden text-sm font-semibold sm:block", active ? "text-forest" : "text-ink-soft")}>{s.label}</span>
            </li>
          );
        })}
      </ol>

      {state.status === "error" && (
        <p role="alert" className="mb-6 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </p>
      )}

      {/* Langkah 1 */}
      <fieldset className={step === 1 ? "" : "hidden"} aria-hidden={step !== 1}>
        <legend className="sr-only">Data calon siswa</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="childName" className={labelClass}>Nama lengkap anak *</label>
            <input id="childName" autoComplete="off" aria-invalid={!!errors.childName} {...register("childName")} className={fieldClass} />
            <FieldError name="childName" />
          </div>
          <div>
            <label htmlFor="childNickname" className={labelClass}>Nama panggilan</label>
            <input id="childNickname" {...register("childNickname")} className={fieldClass} />
            <FieldError name="childNickname" />
          </div>
          <div>
            <label htmlFor="birthPlace" className={labelClass}>Tempat lahir *</label>
            <input id="birthPlace" {...register("birthPlace")} className={fieldClass} />
            <FieldError name="birthPlace" />
          </div>
          <div>
            <label htmlFor="birthDate" className={labelClass}>Tanggal lahir *</label>
            <input id="birthDate" type="date" max={new Date().toISOString().slice(0, 10)} aria-invalid={!!errors.birthDate} {...register("birthDate")} className={fieldClass} />
            <FieldError name="birthDate" />
            {suggestion && !Number.isNaN(age) && (
              <p className="mt-1.5 text-sm text-forest-soft">
                Usia per 1 Juli {ay.year}: <strong>{age} tahun</strong> &middot; disarankan {suggestion}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="groupTarget" className={labelClass}>Kelompok yang dituju *</label>
            <select id="groupTarget" {...register("groupTarget")} className={fieldClass}>
              <option value="RA A">RA A (4-5 tahun)</option>
              <option value="RA B">RA B (5-6 tahun)</option>
            </select>
            <FieldError name="groupTarget" />
          </div>
          <fieldset className="sm:col-span-2">
            <legend className={labelClass}>Jenis kelamin *</legend>
            <div className="flex flex-wrap gap-3">
              {[
                { v: "L", l: "Laki-laki" },
                { v: "P", l: "Perempuan" },
              ].map((o) => (
                <label key={o.v} className="flex cursor-pointer items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2.5 text-sm transition has-checked:border-forest has-checked:bg-sage-light/60">
                  <input type="radio" value={o.v} {...register("gender")} className="accent-forest" />
                  {o.l}
                </label>
              ))}
            </div>
            <FieldError name="gender" />
          </fieldset>
          <div className="sm:col-span-2">
            <label htmlFor="address" className={labelClass}>Alamat tinggal *</label>
            <textarea id="address" rows={2} placeholder="Jalan, RT/RW, desa/kelurahan, kecamatan" aria-invalid={!!errors.address} {...register("address")} className={cn(fieldClass, "h-auto py-3")} />
            <FieldError name="address" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="healthNotes" className={labelClass}>Catatan kesehatan / alergi (opsional)</label>
            <textarea id="healthNotes" rows={2} {...register("healthNotes")} className={cn(fieldClass, "h-auto py-3")} />
            <FieldError name="healthNotes" />
          </div>
        </div>
        {warning && <p className="mt-5 rounded-xl bg-warn/10 px-4 py-3 text-sm text-warn">{warning}</p>}
      </fieldset>

      {/* Langkah 2 */}
      <fieldset className={step === 2 ? "" : "hidden"} aria-hidden={step !== 2}>
        <legend className="sr-only">Data orang tua atau wali</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="parentName" className={labelClass}>Nama orang tua / wali *</label>
            <input id="parentName" {...register("parentName")} className={fieldClass} />
            <FieldError name="parentName" />
          </div>
          <fieldset className="sm:col-span-2">
            <legend className={labelClass}>Hubungan dengan anak *</legend>
            <div className="flex flex-wrap gap-3">
              {["Ayah", "Ibu", "Wali"].map((r) => (
                <label key={r} className="flex cursor-pointer items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2.5 text-sm transition has-checked:border-forest has-checked:bg-sage-light/60">
                  <input type="radio" value={r} {...register("parentRelation")} className="accent-forest" />
                  {r}
                </label>
              ))}
            </div>
            <FieldError name="parentRelation" />
          </fieldset>
          <div>
            <label htmlFor="parentPhone" className={labelClass}>Nomor WhatsApp aktif *</label>
            <input id="parentPhone" type="tel" inputMode="tel" placeholder="0812 3456 7890" {...register("parentPhone")} className={fieldClass} />
            <FieldError name="parentPhone" />
          </div>
          <div>
            <label htmlFor="parentEmail" className={labelClass}>Email (opsional)</label>
            <input id="parentEmail" type="email" {...register("parentEmail")} className={fieldClass} />
            <FieldError name="parentEmail" />
          </div>
        </div>
        <p className="mt-5 flex items-start gap-2 rounded-xl bg-sand/60 px-4 py-3 text-sm text-ink-soft">
          <Lock aria-hidden className="mt-0.5 size-4 shrink-0 text-forest" />
          Nomor WhatsApp hanya dipakai admin untuk menghubungi Anda soal pendaftaran.
        </p>
      </fieldset>

      {/* Langkah 3 */}
      <fieldset className={step === 3 ? "" : "hidden"} aria-hidden={step !== 3}>
        <legend className="sr-only">Dokumen dan persetujuan</legend>
        <div className="space-y-5">
          <div>
            <label htmlFor="photo" className={labelClass}>Pas foto anak 3x4 * (JPG/PNG/WebP, maks. 2 MB)</label>
            <label htmlFor="photo" className={cn("flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-4 text-sm transition hover:bg-sand/40", fileErrors.photo ? "border-danger" : "border-sage")}>
              <Upload aria-hidden className="size-5 text-forest" />
              <span className="min-w-0 flex-1 truncate">{files.photo ? files.photo.name : "Pilih foto 3x4"}</span>
              <span className="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">Pilih</span>
            </label>
            <input id="photo" type="file" name="photo" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickFile("photo", e.target.files?.[0])} />
            {fileErrors.photo && <p role="alert" className={errClass}>{fileErrors.photo}</p>}
          </div>
          <div>
            <label htmlFor="birthCertificate" className={labelClass}>Akta kelahiran (opsional)</label>
            <label htmlFor="birthCertificate" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-sage px-4 py-4 text-sm transition hover:bg-sand/40">
              <Upload aria-hidden className="size-5 text-forest" />
              <span className="min-w-0 flex-1 truncate">{files.birthCertificate ? files.birthCertificate.name : "Pilih file akta (foto/scan)"}</span>
            </label>
            <input id="birthCertificate" type="file" name="birthCertificate" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickFile("birthCertificate", e.target.files?.[0])} />
            {fileErrors.birthCertificate && <p role="alert" className={errClass}>{fileErrors.birthCertificate}</p>}
          </div>
          <div>
            <label htmlFor="familyCard" className={labelClass}>Kartu Keluarga (opsional)</label>
            <label htmlFor="familyCard" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-sage px-4 py-4 text-sm transition hover:bg-sand/40">
              <Upload aria-hidden className="size-5 text-forest" />
              <span className="min-w-0 flex-1 truncate">{files.familyCard ? files.familyCard.name : "Pilih file KK (foto/scan)"}</span>
            </label>
            <input id="familyCard" type="file" name="familyCard" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickFile("familyCard", e.target.files?.[0])} />
            {fileErrors.familyCard && <p role="alert" className={errClass}>{fileErrors.familyCard}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fatherKtp" className={labelClass}>Fotokopi KTP ayah (opsional)</label>
              <label htmlFor="fatherKtp" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-sage px-4 py-4 text-sm transition hover:bg-sand/40">
                <Upload aria-hidden className="size-5 text-forest" />
                <span className="min-w-0 flex-1 truncate">{files.fatherKtp ? files.fatherKtp.name : "Pilih file KTP ayah"}</span>
              </label>
              <input id="fatherKtp" type="file" name="fatherKtp" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickFile("fatherKtp", e.target.files?.[0])} />
              {fileErrors.fatherKtp && <p role="alert" className={errClass}>{fileErrors.fatherKtp}</p>}
            </div>
            <div>
              <label htmlFor="motherKtp" className={labelClass}>Fotokopi KTP ibu (opsional)</label>
              <label htmlFor="motherKtp" className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-sage px-4 py-4 text-sm transition hover:bg-sand/40">
                <Upload aria-hidden className="size-5 text-forest" />
                <span className="min-w-0 flex-1 truncate">{files.motherKtp ? files.motherKtp.name : "Pilih file KTP ibu"}</span>
              </label>
              <input id="motherKtp" type="file" name="motherKtp" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => pickFile("motherKtp", e.target.files?.[0])} />
              {fileErrors.motherKtp && <p role="alert" className={errClass}>{fileErrors.motherKtp}</p>}
            </div>
          </div>

          <div className="rounded-2xl bg-sand/60 p-5">
            <p className="text-sm font-semibold text-forest">Ringkasan</p>
            <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {[
                ["Nama anak", watch("childName")],
                ["Kelompok", watch("groupTarget")],
                ["Wali", watch("parentName")],
                ["WhatsApp", watch("parentPhone")],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-2">
                  <dt className="text-ink-soft">{k}:</dt>
                  <dd className="min-w-0 truncate font-medium text-charcoal">{v || "-"}</dd>
                </div>
              ))}
            </dl>
          </div>

          <label className="flex items-start gap-3 text-sm text-charcoal">
            <input type="checkbox" {...register("consent")} className="mt-1 size-4 accent-forest" />
            <span>
              Saya wali yang berhak, dan saya setuju data anak serta dokumen saya disimpan sekolah untuk keperluan pendaftaran. Data tidak dibagikan ke pihak lain.
            </span>
          </label>
          {errors.consent && <p role="alert" className={errClass}>{errors.consent.message}</p>}
        </div>
      </fieldset>

      {/* Navigasi */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-sand pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 1 ? (
          <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={pending}>
            <ArrowLeft className="size-4" /> Kembali
          </Button>
        ) : (
          <Link href="/ppdb" className="inline-flex h-11 items-center gap-2 px-2 text-sm font-semibold text-forest hover:underline">
            <ArrowLeft className="size-4" /> Informasi PPDB
          </Link>
        )}

        {step < 3 ? (
          <Button type="button" size="lg" onClick={next}>
            Lanjut <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Mengirim..." : "Kirim Pendaftaran"}
          </Button>
        )}
      </div>
    </form>
  );
}
