import { WhatsappLink } from "@/components/layout/whatsapp-link";
import { site } from "@/content/site";
import { proposalMessage, whatsappUrl } from "@/lib/briefing";

/** Pedido de proposta: abre o WhatsApp ou, sem número configurado, leva ao formulário. */
export function ProposalLink({
  placement,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { placement: string }) {
  if (!site.whatsapp) return <a href="#contato" {...props} />;
  return (
    <WhatsappLink
      placement={placement}
      href={whatsappUrl(site.whatsapp, proposalMessage)}
      {...props}
    />
  );
}
