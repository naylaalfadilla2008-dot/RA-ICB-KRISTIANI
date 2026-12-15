import Image from "next/image";
import { getMedia } from "@/content/media";
import { cn } from "@/lib/utils";

/**
 * Foto dari daftar media (hanya yang izin publikasinya sudah true).
 * Parent harus `relative` dan punya ukuran/aspect-ratio. Mengembalikan null bila izin belum ada.
 */
export function Photo({
  id,
  sizes,
  priority,
  className,
  position = "center",
}: {
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
}) {
  const m = getMedia(id);
  if (!m) return null;
  return (
    <Image
      src={m.src}
      alt={m.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
      style={{ objectPosition: position }}
    />
  );
}
