"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { albumSchema } from "@/lib/validations/admin";

export const saveAlbum = makeSaveAction("gallery_albums", albumSchema, (d) => ({
  slug: d.slug,
  title: d.title,
  category: d.category,
  description: d.description || null,
  photo_ids: d.photo_ids.split(/[\s,]+/).map((p) => p.trim()).filter(Boolean),
  sort_order: d.sort_order,
}), ["/admin/galeri", "/galeri", "/"]);

export const deleteAlbum = makeDeleteAction("gallery_albums", ["/admin/galeri", "/galeri", "/"]);
