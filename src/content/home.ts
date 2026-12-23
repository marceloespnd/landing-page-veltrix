import {
  Building2,
  Layers,
  LayoutDashboard,
  Megaphone,
  PanelsTopLeft,
  RefreshCw,
  Store,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export const solutions: {
  icon: LucideIcon;
  name: string;
  text: string;
  cta: string;
}[] = [
  {
    icon: PanelsTopLeft,
    name: "Landing page",
    cta: "Quero uma landing page",
    text: "Uma página com um só objetivo: transformar quem chega do anúncio ou do Instagram em contato.",
  },
  {
    icon: Store,
    name: "Site institucional",
    cta: "Quero um site institucional",
    text: "Quem você é, o que oferece e como falar com você, em um endereço próprio que aparece no Google.",
  },
  {
    icon: RefreshCw,
    name: "Modernização de sites",
    cta: "Quero modernizar meu site",
    text: "Seu site atual com visual novo, mais rápido e fácil de usar no celular.",
  },
  {
    icon: Megaphone,
    name: "Materiais publicitários",
    cta: "Quero materiais publicitários",
    text: "Posts, cartazes e cartões com a mesma identidade do seu site.",
  },
  {
    icon: Utensils,
    name: "Cardápio digital",
    cta: "Quero um cardápio digital",
    text: "Pratos, fotos e preços no celular do cliente, abertos por link ou QR Code.",
  },
  {
    icon: Building2,
    name: "Portal imobiliário",
    cta: "Quero um portal imobiliário",
    text: "Imóveis com busca por bairro, preço e número de quartos, e contato direto com o corretor.",
  },
  {
    icon: LayoutDashboard,
    name: "Painel e sistema administrativo",
    cta: "Quero um sistema administrativo",
    text: "Pedidos, clientes e números da operação em um só lugar, no lugar de planilhas soltas.",
  },
  {
    icon: Layers,
    name: "Aplicação SaaS",
    cta: "Quero criar uma aplicação SaaS",
    text: "Sua ideia de software por assinatura, da primeira versão até os primeiros usuários.",
  },
];

/** Cada item tem um teste automatizado correspondente em tests/. */
export const checks = [
  "Abre bem no celular, no tablet e no computador",
  "Cada link e botão leva ao lugar certo",
  "O formulário envia exatamente o que a pessoa digitou",
  "Textos legíveis e navegação possível só pelo teclado",
  "Nenhum erro na tela ao carregar",
];

export const steps = [
  {
    name: "Levantamento",
    text: "Você conta o que precisa pelo formulário. Tiramos as dúvidas pelo WhatsApp.",
  },
  {
    name: "Proposta",
    text: "Você recebe por escrito o que será feito, o prazo e o valor.",
  },
  {
    name: "Desenvolvimento",
    text: "O projeto ganha forma e você acompanha, com espaço para ajustes.",
  },
  {
    name: "Testes e publicação",
    text: "Passamos os testes, publicamos no seu domínio e conferimos no ar.",
  },
];

export const faq = [
  {
    q: "Quanto custa?",
    a: "Depende do tamanho do projeto. Depois do levantamento você recebe uma proposta com o valor fechado, antes de assumir qualquer compromisso.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "O prazo vai escrito na proposta. Uma landing page é bem mais rápida que um sistema com login e cadastro, e ter textos e fotos em mãos acelera bastante.",
  },
  {
    q: "Preciso ter textos, fotos e logotipo?",
    a: "Ajuda, mas não impede de começar. No levantamento vemos o que você já tem e o que precisa ser produzido.",
  },
  {
    q: "E o domínio e a hospedagem?",
    a: "Se você já tem domínio, usamos o seu. Se não tem, orientamos o registro em seu nome. Os custos de hospedagem aparecem na proposta.",
  },
  {
    q: "Posso começar pequeno e crescer depois?",
    a: "Pode. As páginas são feitas com componentes reaproveitáveis, então dá para começar com uma landing page e acrescentar novas partes depois.",
  },
];

export const projectTypes = [...solutions.map((s) => s.name), "Ainda não sei"];
