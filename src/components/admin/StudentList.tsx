"use client";

import { useState } from "react";
import { Pencil, X } from "lucide-react";
import { DeleteButton } from "@/components/admin/AdminForm";
import { StudentForm, type StudentValues } from "@/components/admin/StudentForm";
import { deleteStudent } from "@/app/admin/(shell)/siswa/actions";
import type { Student } from "@/lib/admin/types";

export function StudentList({ students }: { students: Student[] }) {
  const [editing, setEditing] = useState<Student | null>(null);

  return (
    <div className="space-y-4">
      {editing && (
        <div className="rounded-2xl border border-gold/50 bg-white p-6 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-heading text-lg font-bold text-forest">Ubah: {editing.name}</h3>
            <button type="button" onClick={() => setEditing(null)} aria-label="Tutup" className="grid size-9 place-items-center rounded-full text-ink-soft hover:bg-sand">
              <X className="size-5" />
            </button>
          </div>
          <StudentForm student={editing as unknown as StudentValues} id={editing.id} />
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-sand bg-white shadow-soft">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="border-b border-sand bg-sand/40 text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-5 py-3">Nama</th>
              <th className="px-5 py-3">Kelompok</th>
              <th className="px-5 py-3">L/P</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right"><span className="sr-only">Aksi</span></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-sand/60 last:border-0 hover:bg-sand/20">
                <td className="px-5 py-3 font-semibold text-charcoal">
                  {s.name}
                  {s.is_demo && (
                    <span className="ml-2 rounded bg-warn/15 px-1.5 py-0.5 align-middle text-[0.6rem] font-bold uppercase tracking-wider text-warn" title="Data contoh, ganti dengan data asli">
                      demo
                    </span>
                  )}
                </td>
                <td className="px-5 py-3">{s.group_name}</td>
                <td className="px-5 py-3">{s.gender}</td>
                <td className="px-5 py-3 capitalize">{s.status}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => setEditing(s)} className="rounded-full px-3 py-1.5 text-sm font-semibold text-forest transition hover:bg-forest/10">
                      <Pencil className="mr-1 inline size-3.5" /> Ubah
                    </button>
                    <DeleteButton
                      action={deleteStudent}
                      id={s.id}
                      label=""
                      confirmText={`Hapus data ${s.name}? Tindakan ini tidak bisa dibatalkan.`}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
