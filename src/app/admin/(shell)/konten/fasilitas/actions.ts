"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { facilitySchema } from "@/lib/validations/admin";

export const saveFacility = makeSaveAction("facilities", facilitySchema, (d) => ({
  title: d.title,
  description: d.description || null,
  photo_id: d.photo_id || null,
  sort_order: d.sort_order,
}), ["/admin/konten/fasilitas", "/", "/fasilitas"]);

export const deleteFacility = makeDeleteAction("facilities", ["/admin/konten/fasilitas", "/", "/fasilitas"]);
