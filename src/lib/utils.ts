import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Gabungkan class Tailwind tanpa bentrok. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** true saat `npm run dev`. Dipakai untuk label/catatan internal yang tidak boleh tampil di production. */
export const isDev = process.env.NODE_ENV !== "production";
