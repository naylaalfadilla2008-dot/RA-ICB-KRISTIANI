import Image from "next/image";
import { cn } from "@/lib/utils";

/** Logo asli RA ICB (public/images/logo-ra-icb.png). Jangan diganti atau diubah. */
export function Logo({
  size = 48,
  priority = false,
  className,
}: {
  size?: number;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src="/images/logo-ra-icb.png"
      alt="Logo RA Islamic Cendekia Bojonegoro"
      width={size}
      height={Math.round(size * (513 / 486))}
      priority={priority}
      className={cn("h-auto w-auto select-none", className)}
      style={{ width: size, height: "auto" }}
    />
  );
}
