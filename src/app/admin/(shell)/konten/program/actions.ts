"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { programSchema } from "@/lib/validations/admin";

export const saveProgram = makeSaveAction("programs", programSchema, (d) => ({
  title: d.title,
  description: d.description || null,
  kind: d.kind,
  sort_order: d.sort_order,
}), ["/admin/konten/program", "/", "/program"]);

export const deleteProgram = makeDeleteAction("programs", ["/admin/konten/program", "/", "/program"]);
