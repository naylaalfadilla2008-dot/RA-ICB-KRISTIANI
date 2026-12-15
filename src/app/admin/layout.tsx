import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin RA ICB" },
  robots: { index: false, follow: false },
};

/** Akses admin dijaga di (shell)/layout.tsx (sesi Supabase + daftar admin) dan di setiap Server Action. */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
