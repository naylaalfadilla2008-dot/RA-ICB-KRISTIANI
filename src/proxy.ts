import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseEnv, isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Menyegarkan sesi Supabase di setiap request (pola resmi @supabase/ssr).
 * Di Next.js 16 file ini bernama proxy.ts (pengganti middleware.ts).
 * Tidak ada keputusan akses di sini: penjagaan admin dilakukan di layout dan Server Action.
 */
export async function proxy(request: NextRequest) {
  if (!isSupabaseConfigured()) return NextResponse.next({ request });

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseEnv.url, supabaseEnv.anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Menyegarkan token bila ada sesi; cookie baru dikirim kembali lewat response.
  await supabase.auth.getClaims();
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|webp|gif|ico|mp4|webm)$).*)"],
};
