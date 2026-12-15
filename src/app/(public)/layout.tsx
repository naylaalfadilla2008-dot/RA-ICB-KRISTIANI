import { PublicHeader } from "@/components/public/PublicHeader";
import { PublicFooter } from "@/components/public/PublicFooter";
import { BackToTop } from "@/components/public/BackToTop";
import { WhatsAppFab } from "@/components/public/WhatsAppFab";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PublicHeader />
      <main id="konten" className="min-h-[60vh] overflow-x-clip">
        {children}
      </main>
      <PublicFooter />
      <WhatsAppFab />
      <BackToTop />
    </>
  );
}
