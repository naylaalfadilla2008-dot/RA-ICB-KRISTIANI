import "server-only";
import { readContent } from "@/lib/content/db";
import { missions as missionsStatic, vision as visionStatic, welcome } from "@/content/profile";
import { teachers as teachersStatic, type Teacher } from "@/content/teachers";
import { facilities as facilitiesStatic, type Facility } from "@/content/facilities";
import { advantages as advantagesStatic, featuredPrograms as programsStatic, type Highlight } from "@/content/programs";
import { getAlbums as albumsStatic, type Album } from "@/content/gallery";
import { getNews as newsStatic, getNewsItem as newsItemStatic, type NewsItem } from "@/content/news";
import { getMedia } from "@/content/media";

/**
 * Sumber konten halaman publik: database (diisi lewat dashboard admin) bila tersedia,
 * selain itu file statis di src/content. Halaman yang memakai ini diperbarui otomatis
 * lewat revalidatePath setelah admin menyimpan.
 */

export type ProfileContent = {
  vision: string;
  missions: string[];
  welcomeExcerpt: string;
  headmasterName: string;
  headmasterRole: string;
};

export async function getProfileContent(): Promise<ProfileContent> {
  const row = await readContent<{
    vision: string;
    missions: string[];
    welcome_excerpt: string;
    headmaster_name: string;
    headmaster_role: string;
  }>(async (supabase) => {
    const { data, error } = await supabase
      .from("school_profile")
      .select("vision, missions, welcome_excerpt, headmaster_name, headmaster_role")
      .eq("id", true)
      .maybeSingle();
    return { data, error };
  });
  if (row && row.vision) {
    return {
      vision: row.vision,
      missions: row.missions.length ? row.missions : missionsStatic,
      welcomeExcerpt: row.welcome_excerpt || welcome.excerpt,
      headmasterName: row.headmaster_name || welcome.author,
      headmasterRole: row.headmaster_role || welcome.role,
    };
  }
  return { vision: visionStatic, missions: missionsStatic, welcomeExcerpt: welcome.excerpt, headmasterName: welcome.author, headmasterRole: welcome.role };
}

export async function getTeachers(): Promise<Teacher[]> {
  const rows = await readContent<Teacher[]>(async (supabase) => {
    const { data, error } = await supabase.from("teachers").select("id, name, role, photo_id, is_head").order("sort_order");
    return {
      data: (data ?? []).map((t) => ({ id: t.id, name: t.name, role: t.role, photoId: t.photo_id ?? "", head: t.is_head })),
      error,
    };
  });
  return rows && rows.length ? rows : teachersStatic;
}

export async function getFacilities(): Promise<Facility[]> {
  const rows = await readContent<Facility[]>(async (supabase) => {
    const { data, error } = await supabase.from("facilities").select("id, title, description, photo_id").order("sort_order");
    return { data: (data ?? []).map((f) => ({ id: f.id, title: f.title, description: f.description ?? "", photoId: f.photo_id ?? undefined })), error };
  });
  return rows ?? facilitiesStatic;
}

export async function getProgramHighlights(): Promise<{ programs: Highlight[]; advantages: Highlight[] }> {
  const rows = await readContent<{ id: string; title: string; description: string | null; kind: string }[]>(async (supabase) => {
    const { data, error } = await supabase.from("programs").select("id, title, description, kind").order("sort_order");
    return { data, error };
  });
  if (!rows || !rows.length) return { programs: programsStatic, advantages: advantagesStatic };
  return {
    programs: rows.filter((r) => r.kind === "unggulan").map((r) => ({ id: r.id, title: r.title, description: r.description ?? undefined })),
    advantages: rows.filter((r) => r.kind === "keunggulan").map((r) => ({ id: r.id, title: r.title, description: r.description ?? undefined })),
  };
}

export async function getNewsList(): Promise<NewsItem[]> {
  const rows = await readContent<NewsItem[]>(async (supabase) => {
    const { data, error } = await supabase
      .from("news")
      .select("slug, title, excerpt, body, category, cover_photo_id, album_slug, published_at, featured")
      .eq("is_published", true)
      .order("published_at", { ascending: false, nullsFirst: false });
    return {
      data: (data ?? []).map((n) => ({
        slug: n.slug,
        title: n.title,
        excerpt: n.excerpt,
        body: n.body as string[],
        category: n.category,
        publishedAt: n.published_at ?? undefined,
        coverPhotoId: n.cover_photo_id ?? undefined,
        albumSlug: n.album_slug ?? undefined,
        featured: n.featured,
      })),
      error,
    };
  });
  return rows && rows.length ? rows : newsStatic();
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | undefined> {
  const item = await readContent<NewsItem | null>(async (supabase) => {
    const { data, error } = await supabase
      .from("news")
      .select("slug, title, excerpt, body, category, cover_photo_id, album_slug, published_at, featured")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();
    return {
      data: data
        ? {
            slug: data.slug,
            title: data.title,
            excerpt: data.excerpt,
            body: data.body as string[],
            category: data.category,
            publishedAt: data.published_at ?? undefined,
            coverPhotoId: data.cover_photo_id ?? undefined,
            albumSlug: data.album_slug ?? undefined,
            featured: data.featured,
          }
        : null,
      error,
    };
  });
  if (item) return item;
  return newsItemStatic(slug);
}

export async function getAlbumList(): Promise<Album[]> {
  const rows = await readContent<Album[]>(async (supabase) => {
    const { data, error } = await supabase.from("gallery_albums").select("id, slug, title, category, description, photo_ids").order("sort_order");
    return {
      data: (data ?? []).map((a) => ({
        slug: a.slug,
        title: a.title,
        category: (a.category as Album["category"]) ?? "Belajar",
        photoIds: a.photo_ids as string[],
      })),
      error,
    };
  });
  return rows && rows.length ? rows : albumsStatic();
}

/** Album lengkap dengan foto berizin (dipakai halaman galeri/program). */
export async function getAlbumsWithPhotos(): Promise<ReturnType<typeof albumsStatic>> {
  const list = await getAlbumList();
  return list
    .map((a) => ({ ...a, photos: a.photoIds.map((id) => getMedia(id)).filter((m): m is NonNullable<typeof m> => !!m) }))
    .filter((a) => a.photos.length > 0);
}
