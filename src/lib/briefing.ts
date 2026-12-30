export type Briefing = {
  name: string;
  business: string;
  project: string;
};

/** Monta o texto do formulário que chega pelo WhatsApp. */
export function briefingMessage(b: Briefing) {
  return [
    `Olá! Meu nome é ${b.name.trim()} e quero um orçamento.`,
    "",
    `Negócio: ${b.business.trim()}`,
    `Projeto: ${b.project}`,
  ].join("\n");
}

export const chatMessage =
  "Olá! Vim pelo site da Veltrix e quero conversar sobre um projeto.";

export const proposalMessage =
  "Olá! Vim pelo site da Veltrix e quero pedir um orçamento.";

/** Pedido de orçamento que já cita o serviço escolhido. */
export function projectMessage(project: string) {
  return `${proposalMessage}\nServiço: ${project}`;
}

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
