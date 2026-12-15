export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[50vh] place-items-center">
      <span className="size-9 animate-spin rounded-full border-2 border-sage border-t-forest" />
      <span className="sr-only">Memuat...</span>
    </div>
  );
}
