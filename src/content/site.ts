/**
 * Dados da empresa. Contatos e IDs vêm de variáveis de ambiente (.env.example)
 * e somem da página enquanto não estiverem preenchidos.
 */
export const site = {
  name: "Veltrix",
  title: "Criação de Sites e Landing Pages para Pequenos Negócios | Veltrix",
  description:
    "Landing pages, sites, cardápios digitais e sistemas para pequenos negócios. Escopo, prazo e preço por escrito antes de começar.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Só dígitos, com DDI e DDD. Ex.: 55DDDNÚMERO */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  instagram: (process.env.NEXT_PUBLIC_INSTAGRAM || "").replace(/^@/, ""),
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
};

export const nav = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#entrega", label: "Qualidade" },
  { href: "#processo", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];
