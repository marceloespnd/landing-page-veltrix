export type Briefing = {
  name: string;
  business: string;
  project: string;
  goal: string;
  deadline: string;
};

/** Monta o texto do levantamento que chega pelo WhatsApp. */
export function briefingMessage(b: Briefing) {
  const lines = [
    `Olá! Meu nome é ${b.name.trim()} e quero um orçamento.`,
    "",
    `Negócio: ${b.business.trim()}`,
    `Projeto: ${b.project}`,
  ];
  if (b.goal.trim()) lines.push(`O que preciso: ${b.goal.trim()}`);
  if (b.deadline.trim()) lines.push(`Prazo desejado: ${b.deadline.trim()}`);
  return lines.join("\n");
}

export const doubtMessage =
  "Olá! Vim pelo site da Veltrix e quero tirar uma dúvida.";

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
