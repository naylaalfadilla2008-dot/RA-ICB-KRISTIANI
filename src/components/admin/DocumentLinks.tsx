"use client";

import { useActionState, useState } from "react";
import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getDocumentLinks, type DocumentLinkState } from "@/app/admin/(shell)/pendaftar/actions";

const initial: DocumentLinkState = { status: "idle" };

/** Tombol yang membuat tautan dokumen berbatas waktu saat ditekan. */
export function DocumentLinks({ id }: { id: string }) {
  const [state, formAction, pending] = useActionState(getDocumentLinks, initial);
  const [open, setOpen] = useState(false);

  return (
    <div>
      <form action={formAction}>
        <input type="hidden" name="id" value={id} />
        <Button type="submit" variant="outline" size="sm" disabled={pending} onClick={() => setOpen(true)}>
          <FileDown className="size-4" /> {pending ? "Menyiapkan..." : "Buka dokumen"}
        </Button>
      </form>
      {open && state.status === "error" && <p role="alert" className="mt-2 text-sm text-danger">{state.message}</p>}
      {open && state.status === "ok" && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {state.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-4 py-2 text-sm font-semibold text-forest transition hover:border-gold hover:bg-sand/50"
              >
                <FileDown className="size-4" /> {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-xs text-ink-soft">Tautan berlaku 5 menit lalu kedaluwarsa.</p>
    </div>
  );
}
