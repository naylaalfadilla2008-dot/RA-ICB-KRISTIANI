"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory py-20">
      <Container className="max-w-xl text-center">
        <h1 className="text-3xl font-bold text-forest">Terjadi kendala</h1>
        <p className="mt-3 text-ink-soft">Maaf, halaman gagal dimuat. Silakan coba lagi beberapa saat.</p>
        <Button onClick={reset} className="mt-8">Coba lagi</Button>
      </Container>
    </main>
  );
}
