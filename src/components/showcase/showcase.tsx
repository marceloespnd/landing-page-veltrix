"use client";

import { Tabs } from "@base-ui/react/tabs";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import {
  AdsDesktop,
  AdsPhone,
  LandingDesktop,
  LandingPhone,
  RedesignDesktop,
  RedesignPhone,
} from "@/components/showcase/screens-marketing";
import {
  DashboardDesktop,
  DashboardPhone,
  HomesDesktop,
  HomesPhone,
  MenuDesktop,
  MenuPhone,
} from "@/components/showcase/screens";

const examples = [
  {
    id: "cardapio",
    label: "Cardápio digital",
    alt: "Exemplo de cardápio digital de uma cantina, no computador e no celular",
    Desktop: MenuDesktop,
    Phone: MenuPhone,
  },
  {
    id: "imoveis",
    label: "Portal imobiliário",
    alt: "Exemplo de portal de imóveis com busca e fotos, no computador e no celular",
    Desktop: HomesDesktop,
    Phone: HomesPhone,
  },
  {
    id: "painel",
    label: "Painel de gestão",
    alt: "Exemplo de painel com pedidos da semana, no computador e no celular",
    Desktop: DashboardDesktop,
    Phone: DashboardPhone,
  },
  {
    id: "landing",
    label: "Landing pages",
    alt: "Exemplo de landing page de um curso de confeitaria, no computador e no celular",
    Desktop: LandingDesktop,
    Phone: LandingPhone,
  },
  {
    id: "modernizacao",
    label: "Modernização de sites",
    alt: "Exemplo do site de uma oficina antes e depois da modernização",
    Desktop: RedesignDesktop,
    Phone: RedesignPhone,
  },
  {
    id: "materiais",
    label: "Materiais publicitários",
    alt: "Exemplo de cartaz, post e cartão de visita de uma loja de açaí",
    Desktop: AdsDesktop,
    Phone: AdsPhone,
  },
];

export function Showcase() {
  const [active, setActive] = useState(examples[0].id);
  // O primeiro exemplo aparece pronto; só as trocas são animadas.
  const [touched, setTouched] = useState(false);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Tabs.Root
          className="mt-10 lg:mt-14"
          value={active}
          onValueChange={(value) => {
            setTouched(true);
            setActive(String(value));
          }}
        >
          <div className="mb-4 overflow-hidden rounded-2xl border border-(--glass-line) bg-(--glass-fill) md:backdrop-blur-[18px]">
            <Tabs.List
              aria-label="Exemplos do que criamos"
              className="relative flex max-lg:scroll-fade-x [scrollbar-width:none] gap-1 overflow-x-auto p-1.5"
            >
              {/* Desenhada antes da hidratação para o texto escuro da aba ativa nunca ficar sobre o azul. */}
              <Tabs.Indicator
                renderBeforeHydration
                className="absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-[0.625rem] bg-white transition-[left,width] duration-300 ease-out motion-reduce:transition-none"
              />
              {examples.map((e) => (
                <Tabs.Tab
                  key={e.id}
                  value={e.id}
                  onClick={(event) =>
                    event.currentTarget.scrollIntoView({
                      inline: "center",
                      block: "nearest",
                    })
                  }
                  className="relative min-h-11 shrink-0 cursor-pointer rounded-[0.625rem] px-3.5 font-semibold whitespace-nowrap transition-colors duration-300 outline-none not-aria-selected:hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-inset aria-selected:text-ink aria-selected:focus-visible:ring-brand motion-reduce:transition-none lg:flex-auto lg:px-2 lg:text-[0.9375rem] xl:text-base"
                >
                  {e.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </div>
          <div className="mx-auto max-w-[54rem]">
            {examples.map(({ id, alt, Desktop, Phone }) => (
              <Tabs.Panel key={id} value={id} className="outline-none">
                <div role="img" aria-label={alt} className="relative pb-[7%]">
                  <m.div
                    initial={touched ? { opacity: 0, y: 24 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="mr-[7%] rounded-[1.1rem] bg-ink p-[1.2%] pt-0"
                  >
                    <div className="flex h-6 items-center gap-1.5 px-2 sm:h-8">
                      <i className="size-2 rounded-full bg-brand" />
                      <i className="size-2 rounded-full bg-tint" />
                      <i className="size-2 rounded-full bg-white" />
                    </div>
                    <div className="@container aspect-[16/11] overflow-hidden rounded-[0.7rem] bg-white">
                      <div className="h-full text-[2.3cqw] leading-tight">
                        <Desktop />
                      </div>
                    </div>
                  </m.div>
                  <m.div
                    initial={touched ? { opacity: 0, y: 60 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08,
                      ease: "easeOut",
                    }}
                    className="absolute right-0 bottom-0 w-[27%] rounded-[1.3rem] bg-ink p-[1.1%] ring-4 ring-brand"
                  >
                    <div className="@container aspect-[9/18] overflow-hidden rounded-[1rem] bg-white">
                      <div className="h-full text-[7.2cqw] leading-tight">
                        <Phone />
                      </div>
                    </div>
                  </m.div>
                </div>
              </Tabs.Panel>
            ))}
            <p className="mt-3 text-sm">
              Telas ilustrativas, com nomes e valores fictícios.
            </p>
          </div>
        </Tabs.Root>
      </MotionConfig>
    </LazyMotion>
  );
}
