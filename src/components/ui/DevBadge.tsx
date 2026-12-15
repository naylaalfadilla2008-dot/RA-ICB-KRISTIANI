import { isDev, cn } from "@/lib/utils";

/** Label internal (hanya terlihat saat npm run dev) untuk konten yang belum disahkan sekolah. */
export function DevBadge({ children = "Menunggu konfirmasi sekolah", className }: { children?: string; className?: string }) {
  if (!isDev) return null;
  return (
    <span
      className={cn(
        "ml-2 inline-flex items-center rounded-full border border-warn/30 bg-warn/10 px-2 py-0.5 align-middle text-[0.65rem] font-semibold uppercase tracking-wide text-warn",
        className,
      )}
    >
      {children}
    </span>
  );
}
