"use client";

import { track } from "@/lib/analytics";

/** Leva ao formulário com o tipo de projeto já marcado. A área de clique cobre a peça inteira. */
export function ProjectLink({
  project,
  children,
}: {
  project: string;
  children: React.ReactNode;
}) {
  function choose() {
    const option = [
      ...document.querySelectorAll<HTMLInputElement>('input[name="projeto"]'),
    ].find((input) => input.value === project);
    // click() em vez de checked: avisa o formulário de que a resposta mudou.
    option?.click();
    track("clique_servico", { projeto: project });
  }

  return (
    <a
      href="#contato"
      onClick={choose}
      className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[20px]"
    >
      {children}
    </a>
  );
}
