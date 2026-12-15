"use client";

import { useActionState, useState } from "react";
import { Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, FormMessage, inputClass } from "@/components/admin/FormKit";
import { DeleteButton } from "@/components/admin/AdminForm";
import { initialFormState, type FormState } from "@/lib/admin/form-state";

export type CrudRow = Record<string, string | number | boolean | string[] | null> & { id: string };
type FieldDef = {
  name: string;
  label: string;
  kind?: "text" | "textarea" | "select" | "number" | "checkbox";
  options?: { value: string; label: string }[];
  hint?: string;
  required?: boolean;
};

const toText = (v: unknown) => (Array.isArray(v) ? v.join("\n") : v === null || v === undefined || v === false ? "" : v === true ? "on" : String(v));

/**
 * Daftar + form CRUD generik untuk modul konten admin.
 * Satu modul = satu tabel: baris dari database, tombol ubah, hapus berkonfirmasi, dan form tambah.
 */
export function CrudManager({
  title,
  rows,
  fields,
  saveAction,
  deleteAction,
  emptyText,
  addLabel = "Tambah",
}: {
  title: string;
  rows: CrudRow[];
  fields: FieldDef[];
  saveAction: (prev: FormState, formData: FormData) => Promise<FormState>;
  deleteAction: (formData: FormData) => Promise<void>;
  emptyText: string;
  addLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(saveAction, initialFormState);
  const [editing, setEditing] = useState<CrudRow | null>(null);


  const firstField = fields[0].name;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
      <section>
        <h2 className="font-heading text-lg font-bold text-forest">Daftar ({rows.length})</h2>
        {rows.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-sage bg-white px-5 py-8 text-center text-sm text-ink-soft">{emptyText}</p>
        ) : (
          <ul className="mt-3 divide-y divide-sand overflow-hidden rounded-2xl border border-sand bg-white shadow-soft">
            {rows.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-charcoal">{String(r[firstField] ?? r.id)}</span>
                  {"role" in r && r.role ? <span className="text-xs text-ink-soft">{String(r.role)}</span> : null}
                  {"category" in r && r.category ? <span className="text-xs text-ink-soft">{String(r.category)}</span> : null}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditing(r)}
                    className="rounded-full px-3 py-1.5 text-sm font-semibold text-forest transition hover:bg-forest/10"
                  >
                    <Pencil className="mr-1 inline size-3.5" /> Ubah
                  </button>
                  <DeleteButton
                    action={deleteAction}
                    id={r.id}
                    label=""
                    confirmText={`Hapus "${String(r[firstField] ?? "")}"? Tindakan ini tidak bisa dibatalkan.`}
                  />
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-sand bg-white p-6 shadow-soft">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-forest">{editing ? `Ubah: ${String(editing[firstField] ?? "")}` : title}</h2>
          {editing && (
            <button type="button" onClick={() => setEditing(null)} aria-label="Batal mengubah" className="grid size-8 place-items-center rounded-full text-ink-soft hover:bg-sand">
              <X className="size-4" />
            </button>
          )}
        </div>
        <form key={editing?.id ?? "baru"} action={formAction} className="space-y-4">
          <FormMessage state={state} />
          {editing && <input type="hidden" name="id" value={editing.id} />}
          {fields.map((f) => {
            const id = `f-${f.name}-${editing?.id ?? "baru"}`;
            const err = state.fieldErrors?.[f.name];
            if (f.kind === "checkbox")
              return (
                <label key={f.name} className="flex items-center gap-2 text-sm font-medium text-forest">
                  <input type="checkbox" name={f.name} defaultChecked={!!editing?.[f.name]} className="size-4 accent-forest" />
                  {f.label}
                </label>
              );
            return (
              <Field key={f.name} label={f.label} htmlFor={id} error={err} hint={f.hint}>
                {f.kind === "textarea" ? (
                  <textarea id={id} name={f.name} rows={4} defaultValue={toText(editing?.[f.name])} className={inputClass} />
                ) : f.kind === "select" ? (
                  <select id={id} name={f.name} defaultValue={toText(editing?.[f.name]) || f.options?.[0]?.value} className={inputClass}>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                ) : (
                  <input id={id} name={f.name} type={f.kind === "number" ? "number" : "text"} defaultValue={toText(editing?.[f.name])} className={inputClass} />
                )}
              </Field>
            );
          })}
          <Button type="submit" disabled={pending}>
            {pending ? "Menyimpan..." : editing ? "Simpan perubahan" : addLabel}
          </Button>
        </form>
      </section>
    </div>
  );
}
