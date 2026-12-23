"use client";

import { track } from "@/lib/analytics";

/** Link para o WhatsApp que registra de onde veio o clique. */
export function WhatsappLink({
  placement,
  ...props
}: React.ComponentProps<"a"> & { placement: string }) {
  return (
    <a
      target="_blank"
      rel="noopener"
      onClick={() => track("clique_whatsapp", { posicao: placement })}
      {...props}
    />
  );
}
