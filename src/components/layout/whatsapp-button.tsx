"use client";

import { useEffect, useState } from "react";
import { WhatsappIcon } from "@/components/layout/whatsapp-icon";
import { WhatsappLink } from "@/components/layout/whatsapp-link";
import { cn } from "@/lib/utils";

/** Atalho fixo. Sai de cena na seção de contato para não cobrir o formulário. */
export function WhatsappButton({ href }: { href: string }) {
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contato");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) =>
      setAtContact(entry.isIntersecting),
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Atendimento"
      className={cn(
        "fixed right-4 bottom-4 z-30 transition-opacity sm:right-6 sm:bottom-6",
        atContact && "invisible opacity-0",
      )}
    >
      <WhatsappLink
        placement="flutuante"
        href={href}
        aria-label="Tirar uma dúvida pelo WhatsApp"
        className="flex h-13 items-center gap-2.5 rounded-full bg-ink px-3 font-semibold text-white shadow-lg ring-2 ring-white outline-none hover:bg-[#2a2a2a] focus-visible:ring-4 focus-visible:ring-tint sm:px-5"
      >
        <WhatsappIcon className="size-7 text-[#25d366]" />
        <span className="max-sm:hidden">Tirar uma dúvida</span>
      </WhatsappLink>
    </aside>
  );
}
