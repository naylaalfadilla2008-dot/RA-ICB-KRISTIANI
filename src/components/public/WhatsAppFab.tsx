"use client";

import { whatsappLink } from "@/content/site";

function WaIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M20.5 3.5A11.4 11.4 0 0 0 2.6 17.3L1 23l5.8-1.5A11.4 11.4 0 1 0 20.5 3.5zM12 21a9.3 9.3 0 0 1-4.7-1.3l-.3-.2-3.4.9.9-3.3-.2-.3A9.3 9.3 0 1 1 12 21zm5.1-6.9c-.3-.1-1.7-.8-1.9-.9s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.5a.5.5 0 0 0 0-.5c-.1-.1-.6-1.5-.9-2s-.5-.5-.6-.5h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.3 5.3 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4.1c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export { WaIcon };

/** Tombol WhatsApp melayang: langsung membuka chat ke admin sekolah. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp admin sekolah"
      className="anim-pulse-ring group fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-[#1fbd5b] sm:bottom-8 sm:left-8 sm:pr-5"
    >
      <WaIcon className="size-7" />
      <span className="hidden text-sm font-semibold sm:inline">Chat Admin</span>
    </a>
  );
}
