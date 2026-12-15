import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import { PageCTA } from "@/components/public/PageCTA";
import { WaIcon } from "@/components/public/WhatsAppFab";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactInfo, showFact, siteConfig, whatsappLink } from "@/content/site";

export const metadata: Metadata = { title: "Kontak dan Lokasi", description: "Alamat dan kontak RA Islamic Cendekia Bojonegoro." };

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${siteConfig.name}, ${contactInfo.address.value}`)}`;

function FbIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.7V21h3.1z" /></svg>
  );
}
function YtIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" /></svg>
  );
}

export default function KontakPage() {
  const { address, phone, email, facebook, youtube } = contactInfo;
  const cards = [
    showFact(address.verified) && {
      key: "alamat",
      icon: <MapPin className="size-6" />,
      title: "Alamat",
      body: address.value,
      action: { href: mapsUrl, label: "Buka di Google Maps" },
      tone: "bg-sage-light text-forest",
    },
    showFact(phone.verified) && {
      key: "wa",
      icon: <WaIcon className="size-6" />,
      title: "WhatsApp Admin",
      body: phone.display,
      action: { href: whatsappLink(), label: "Chat sekarang" },
      tone: "bg-[#25d366]/15 text-[#128c4a]",
    },
    showFact(email.verified) && {
      key: "email",
      icon: <Mail className="size-6" />,
      title: "Email",
      body: email.value,
      action: { href: `mailto:${email.value}`, label: "Kirim email" },
      tone: "bg-forest/10 text-forest",
    },
    showFact(facebook.verified) && {
      key: "fb",
      icon: <FbIcon />,
      title: "Facebook",
      body: facebook.label,
      action: { href: facebook.value, label: "Kunjungi halaman" },
      tone: "bg-[#1877f2]/10 text-[#1877f2]",
    },
    showFact(youtube.verified) && {
      key: "yt",
      icon: <YtIcon />,
      title: "YouTube",
      body: youtube.label,
      action: { href: youtube.value, label: "Tonton kanal" },
      tone: "bg-[#ff0000]/10 text-[#d00]",
    },
  ].filter(Boolean) as { key: string; icon: React.ReactNode; title: string; body: string; action: { href: string; label: string }; tone: string }[];

  return (
    <>
      <PageHero title="Kontak dan Lokasi" eyebrow="Hubungi Kami" description="Kami senang menjawab pertanyaan Anda tentang sekolah dan pendaftaran." crumbs={[{ label: "Kontak" }]} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Kontak" title="Mari berkunjung dan berbincang." description="Untuk informasi pendaftaran dan biaya, hubungi admin melalui WhatsApp." />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-7 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1fbd5b]"
              >
                <WaIcon className="size-5" /> Chat via WhatsApp
              </a>
            </div>
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {cards.map((c, i) => (
              <Reveal as="li" key={c.key} delay={(i % 2) * 90} className={c.key === "alamat" ? "sm:col-span-2" : ""}>
                <a
                  href={c.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-3xl border border-sand bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lift"
                >
                  <div>
                    <span className={`grid size-12 place-items-center rounded-full ${c.tone}`}>{c.icon}</span>
                    <h2 className="mt-5 font-heading text-xl font-bold text-forest">{c.title}</h2>
                    <p className="mt-2 text-ink-soft">{c.body}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                    {c.action.label} <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <PageCTA />
    </>
  );
}
