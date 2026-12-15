"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { curriculumSchema } from "@/lib/validations/admin";

export const saveCurriculum = makeSaveAction("curriculum_sections", curriculumSchema, (d) => ({
  title: d.title,
  paragraphs: d.paragraphs.split("\n").map((p) => p.trim()).filter(Boolean),
  document_url: d.document_url || null,
  sort_order: d.sort_order,
}), ["/admin/konten/kurikulum", "/kurikulum"]);

export const deleteCurriculum = makeDeleteAction("curriculum_sections", ["/admin/konten/kurikulum", "/kurikulum"]);
