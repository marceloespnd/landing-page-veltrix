import { Logo } from "@/components/layout/logo";
import { WhatsappLink } from "@/components/layout/whatsapp-link";
import { nav, site } from "@/content/site";
import { version } from "../../../package.json";

export function Footer() {
  const contacts = [
    site.email && { href: `mailto:${site.email}`, label: site.email },
    site.instagram && {
      href: `https://www.instagram.com/${site.instagram}`,
      label: "Instagram",
    },
  ].filter((c) => !!c);

  return (
    <footer className="border-t bg-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-1 py-3">
        <div className="flex items-center gap-3">
          <Logo className="h-6" />
          <p className="text-sm text-muted-foreground">Versão {version}</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6">
          {[...nav, ...contacts].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
          {site.whatsapp && (
            <WhatsappLink
              placement="rodape"
              href={`https://wa.me/${site.whatsapp}`}
              className="py-2 underline-offset-4 hover:underline"
            >
              WhatsApp
            </WhatsappLink>
          )}
        </nav>
      </div>
    </footer>
  );
}
