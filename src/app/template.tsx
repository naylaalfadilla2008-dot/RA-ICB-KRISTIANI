/** Transisi halaman: fade singkat setiap berpindah rute (PRD 10.2). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
