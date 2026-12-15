"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { teacherSchema } from "@/lib/validations/admin";

export const saveTeacher = makeSaveAction("teachers", teacherSchema, (d) => ({
  name: d.name,
  role: d.role,
  photo_id: d.photo_id || null,
  is_head: d.is_head,
  sort_order: d.sort_order,
}), ["/admin/konten/guru", "/guru", "/"]);

export const deleteTeacher = makeDeleteAction("teachers", ["/admin/konten/guru", "/guru", "/"]);
