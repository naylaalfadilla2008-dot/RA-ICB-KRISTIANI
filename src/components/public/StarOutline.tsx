/** Bintang bersudut delapan (dua persegi bertumpuk), motif geometris dari logo. Dekoratif. */
export function StarOutline({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" fill="none" className={className}>
      <rect x="40" y="40" width="120" height="120" stroke="currentColor" strokeWidth="1" />
      <rect x="40" y="40" width="120" height="120" stroke="currentColor" strokeWidth="1" transform="rotate(45 100 100)" />
      <rect x="62" y="62" width="76" height="76" stroke="currentColor" strokeWidth="1" opacity=".6" />
      <rect x="62" y="62" width="76" height="76" stroke="currentColor" strokeWidth="1" opacity=".6" transform="rotate(45 100 100)" />
    </svg>
  );
}

export function StarDot({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="currentColor">
      <rect x="4" y="4" width="12" height="12" />
      <rect x="4" y="4" width="12" height="12" transform="rotate(45 10 10)" />
    </svg>
  );
}
