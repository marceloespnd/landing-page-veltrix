"use client";

import { WhatsappLink } from "@/components/layout/whatsapp-link";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { projectMessage, whatsappUrl } from "@/lib/briefing";

const style =
  "mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[20px]";

/**
 * Abre o WhatsApp citando o serviço. Sem número configurado, leva ao formulário
 * com o tipo de projeto já marcado. A área de clique cobre a peça inteira.
 */
export function ProjectLink({
  project,
  children,
}: {
  project: string;
  children: React.ReactNode;
}) {
  if (site.whatsapp) {
    return (
      <WhatsappLink
        placement="solucoes"
        href={whatsappUrl(site.whatsapp, projectMessage(project))}
        onClick={() => track("clique_servico", { projeto: project })}
        className={style}
      >
        {children}
      </WhatsappLink>
    );
  }

  function choose() {
    const option = [
      ...document.querySelectorAll<HTMLInputElement>('input[name="projeto"]'),
    ].find((input) => input.value === project);
    // click() em vez de checked: avisa o formulário de que a resposta mudou.
    option?.click();
    track("clique_servico", { projeto: project });
  }

  return (
    <a href="#contato" onClick={choose} className={style}>
      {children}
    </a>
  );
}
