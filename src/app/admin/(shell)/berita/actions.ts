"use server";

import { makeDeleteAction, makeSaveAction } from "@/lib/admin/crud";
import { newsSchema } from "@/lib/validations/admin";

export const saveNews = makeSaveAction("news", newsSchema, (d) => ({
  slug: d.slug,
  title: d.title,
  excerpt: d.excerpt ?? "",
  body: (d.body ?? "").split("\n").map((p) => p.trim()).filter(Boolean),
  category: d.category,
  cover_photo_id: d.cover_photo_id || null,
  album_slug: d.album_slug || null,
  published_at: d.published_at || null,
  is_published: d.is_published,
  featured: d.featured,
}), ["/admin/berita", "/berita", "/"]);

export const deleteNews = makeDeleteAction("news", ["/admin/berita", "/berita", "/"]);
