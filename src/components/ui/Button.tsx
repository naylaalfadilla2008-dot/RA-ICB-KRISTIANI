import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "gold" | "light";
type Size = "md" | "lg" | "sm";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition duration-200 ease-[var(--ease-soft)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory shadow-soft hover:bg-forest-deep hover:shadow-lift",
  secondary: "bg-sage-light text-forest-deep hover:bg-sage",
  outline: "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  ghost: "text-forest hover:bg-forest/8",
  gold: "bg-gold text-forest-deep hover:bg-[#c8ab6d] shadow-soft",
  light: "bg-ivory text-forest-deep hover:bg-white shadow-soft",
};
const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  lg: "h-13 px-8 text-base",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: Common & Omit<ComponentProps<"button">, keyof Common>) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: Common & Omit<ComponentProps<typeof Link>, keyof Common>) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}
