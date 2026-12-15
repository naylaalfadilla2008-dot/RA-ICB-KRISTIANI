"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxPhoto = { src: string; alt: string; caption?: string; width: number; height: number };

/** Lightbox aksesibel: Escape, panah kiri/kanan, tombol tutup, fokus dikembalikan, geser jari di HP. */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: LightboxPhoto[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const open = index !== null;
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + photos.length) % photos.length);
    },
    [index, photos.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      document.body.style.overflow = prev;
      lastFocus.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  if (!open) return null;
  const p = photos[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${index + 1} dari ${photos.length}: ${p.caption ?? p.alt}`}
      className="fixed inset-0 z-[60] flex flex-col bg-forest-deep/97 backdrop-blur-sm [animation:fade-in_0.25s_var(--ease-soft)_both]"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-ivory sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-sm text-ivory/70">
          {index + 1} / {photos.length}
        </p>
        <button
          type="button"
          data-close
          onClick={onClose}
          aria-label="Tutup"
          className="grid size-11 place-items-center rounded-full hover:bg-ivory/10"
        >
          <X className="size-6" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        {photos.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-ivory/20 sm:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>
        )}
        <div key={p.src} className="absolute inset-y-0 left-3 right-3 sm:left-24 sm:right-24 [animation:fade-in_0.3s_var(--ease-soft)_both]" onClick={(e) => e.stopPropagation()}>
          <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain" priority />
        </div>
        {photos.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-ivory/20 sm:right-6"
          >
            <ChevronRight className="size-6" />
          </button>
        )}
      </div>

      <p className="px-6 py-5 text-center text-sm font-medium text-ivory" onClick={(e) => e.stopPropagation()}>
        {p.caption}
      </p>
    </div>
  );
}
