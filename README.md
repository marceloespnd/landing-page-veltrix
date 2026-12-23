# Landing page Veltrix

Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Motion e Lucide. Testes com Playwright e CI no GitHub Actions.

## Começar

```bash
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

## Comandos

| Comando       | O que faz                                            |
| ------------- | ---------------------------------------------------- |
| `pnpm dev`    | Servidor de desenvolvimento em http://localhost:3000 |
| `pnpm check`  | Prettier, ESLint, tipos e testes, como no CI         |
| `pnpm test`   | Só os testes (computador, tablet e celular)          |
| `pnpm format` | Formata o código                                     |

Os testes usam o Google Chrome instalado na máquina.

## Onde mexer

| Para mudar                           | Arquivo                            |
| ------------------------------------ | ---------------------------------- |
| WhatsApp, e-mail, Instagram, GA4     | `.env.local` (veja `.env.example`) |
| Nome, menu e descrição para o Google | `src/content/site.ts`              |
| Soluções, etapas, dúvidas            | `src/content/home.ts`              |
| Versão exibida no rodapé             | `version` em `package.json`        |
| Cores e fontes                       | `src/app/globals.css`              |
| Telas de exemplo do topo             | `src/components/showcase`          |

As variáveis `NEXT_PUBLIC_` entram no build: depois de alterá-las, publique de novo.
