import {
  MessagesSquare,
  PanelsTopLeft,
  RefreshCw,
  Store,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export const solutions: {
  /** Âncora do card na página, usada pelo menu do topo. */
  id: string;
  icon: LucideIcon;
  name: string;
  text: string;
  cta: string;
}[] = [
  {
    id: "solucao-landing-page",
    icon: PanelsTopLeft,
    name: "Página para anúncios e Instagram",
    cta: "Quero uma página",
    text: "Uma página só, com sua oferta, suas fotos e o botão do WhatsApp.",
  },
  {
    id: "solucao-site-institucional",
    icon: Store,
    name: "Site do seu negócio",
    cta: "Quero um site",
    text: "Serviços, fotos, endereço e horário em um endereço só seu, preparado para o Google encontrar.",
  },
  {
    id: "solucao-modernizacao",
    icon: RefreshCw,
    name: "Modernização de sites",
    cta: "Quero modernizar meu site",
    text: "Seu site atual com visual novo, mais rápido e fácil de usar no celular.",
  },
  {
    id: "solucao-cardapio-digital",
    icon: Utensils,
    name: "Cardápio digital",
    cta: "Quero um cardápio digital",
    text: "Pratos, fotos e preços no celular do cliente, abertos por link ou QR Code.",
  },
  {
    id: "solucao-chatbot",
    icon: MessagesSquare,
    name: "Chatbot",
    cta: "Quero um chatbot",
    text: "Responde às dúvidas mais comuns e encaminha pedidos quando você não pode atender.",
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
    name: "Conversa",
    text: "Você conta o que precisa pelo WhatsApp. Fazemos poucas perguntas para entender o seu negócio.",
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
    a: "Depende do tamanho do projeto. Depois da conversa você recebe uma proposta com o valor fechado, antes de assumir qualquer compromisso.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "O prazo vai escrito na proposta. Uma página simples é bem mais rápida que um site completo, e ter textos e fotos em mãos acelera bastante.",
  },
  {
    q: "Preciso ter textos, fotos e logotipo?",
    a: "Ajuda, mas não impede de começar. Na conversa vemos o que você já tem e o que precisa ser produzido.",
  },
  {
    q: "E o domínio e a hospedagem?",
    a: "Se você já tem domínio, usamos o seu. Se não tem, orientamos o registro em seu nome. Os custos de hospedagem aparecem na proposta.",
  },
  {
    q: "Posso começar pequeno e crescer depois?",
    a: "Pode. As páginas são feitas com componentes reaproveitáveis, então dá para começar com uma página só e acrescentar novas partes depois.",
  },
];

export const projectTypes = [...solutions.map((s) => s.name), "Ainda não sei"];
