import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { DevBadge } from "@/components/ui/DevBadge";
import { footerLinks } from "@/content/navigation";
import { contactInfo, showFact, siteConfig, whatsappLink } from "@/content/site";

function FacebookIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.7V21h3.1z" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

export function PublicFooter() {
  const year = new Date().getFullYear();
  const { address, phone, email, facebook, youtube } = contactInfo;
  const hasSocial = showFact(facebook.verified) || showFact(youtube.verified);

  return (
    <footer className="relative isolate overflow-hidden bg-forest text-ivory/85">
      <div aria-hidden className="bg-star-light absolute inset-0 -z-10" />
      <div aria-hidden className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-70" />
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="grid place-items-center rounded-2xl bg-ivory p-2.5">
              <Logo size={52} />
            </span>
            <div>
              <p className="font-heading text-xl font-extrabold text-ivory">{siteConfig.name}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ivory/70">
            Raudhatul Athfal di Kabupaten Bojonegoro. Mari mengenal sekolah kami dan bergabung bersama keluarga besar RA ICB.
          </p>
          {hasSocial && (
            <ul className="mt-6 flex gap-3" aria-label="Media sosial">
              {showFact(facebook.verified) && (
                <li>
                  <a
                    href={facebook.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook RA Islamic Cendekia Bojonegoro"
                    className="grid size-11 place-items-center rounded-full border border-ivory/25 transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
                  >
                    <FacebookIcon />
                  </a>
                </li>
              )}
              {showFact(youtube.verified) && (
                <li>
                  <a
                    href={youtube.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube RA Islamic Cendekia Bojonegoro"
                    className="grid size-11 place-items-center rounded-full border border-ivory/25 transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest-deep"
                  >
                    <YoutubeIcon />
                  </a>
                </li>
              )}
              {!contactInfo.facebook.verified && <DevBadge className="self-center">Tautan sosial belum diverifikasi</DevBadge>}
            </ul>
          )}
        </div>

        <nav aria-label="Tautan cepat" className="md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Tautan Cepat</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[0.95rem] md:grid-cols-1">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-ivory/80 transition-colors hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Kontak dan Alamat</h2>
          <ul className="mt-5 space-y-5 text-[0.95rem]">
            {showFact(address.verified) && (
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
                <span>
                  {address.value}
                  {!address.verified && <DevBadge />}
                </span>
              </li>
            )}
            {showFact(phone.verified) && (
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
                <span>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                    {phone.display} <span className="text-ivory/50">(WhatsApp)</span>
                  </a>
                  {!phone.verified && <DevBadge />}
                </span>
              </li>
            )}
            {showFact(email.verified) && (
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-1 size-5 shrink-0 text-gold" />
                <a href={`mailto:${email.value}`} className="hover:text-ivory">
                  {email.value}
                </a>
              </li>
            )}
            {!showFact(address.verified) && !showFact(phone.verified) && !showFact(email.verified) && (
              <li className="text-ivory/60">Informasi kontak resmi akan segera tersedia.</li>
            )}
          </ul>
        </div>
      </Container>
      <div className="border-t border-ivory/12">
        <Container className="flex flex-col gap-2 py-6 text-sm text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Hak cipta dilindungi.
          </p>
          <p>Data anak dan wali murid kami jaga kerahasiaannya.</p>
        </Container>
      </div>
    </footer>
  );
}
