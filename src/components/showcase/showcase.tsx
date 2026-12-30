"use client";

import { Tabs } from "@base-ui/react/tabs";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import {
  ChatbotDesktop,
  ChatbotPhone,
  LandingDesktop,
  LandingPhone,
  PetDesktop,
  PetPhone,
  RedesignDesktop,
  RedesignPhone,
} from "@/components/showcase/screens-marketing";
import { MenuDesktop, MenuPhone } from "@/components/showcase/screens";

const examples = [
  {
    id: "cardapio",
    name: "Cardápio digital",
    alt: "Exemplo de cardápio digital de uma cantina, no computador e no celular",
    Desktop: MenuDesktop,
    Phone: MenuPhone,
  },
  {
    id: "landing",
    name: "Página para anúncios",
    alt: "Exemplo de página para anúncios de um curso de confeitaria, no computador e no celular",
    Desktop: LandingDesktop,
    Phone: LandingPhone,
  },
  {
    id: "modernizacao",
    name: "Site renovado",
    alt: "Exemplo do site de uma oficina antes e depois da modernização",
    Desktop: RedesignDesktop,
    Phone: RedesignPhone,
  },
  {
    id: "landing-page",
    name: "Landing page",
    alt: "Exemplo de landing page de um pet shop, no computador e no celular",
    Desktop: PetDesktop,
    Phone: PetPhone,
  },
  {
    id: "chatbot",
    name: "Chatbot",
    alt: "Exemplo de chatbot de uma clínica marcando uma consulta, no computador e no celular",
    Desktop: ChatbotDesktop,
    Phone: ChatbotPhone,
  },
];

/** Telas de exemplo com nome; quem visita escolhe qual ver. */
export function Showcase() {
  // A primeira tela aparece pronta; só as trocas são animadas.
  const [changed, setChanged] = useState(false);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Tabs.Root
          defaultValue={examples[0].id}
          onValueChange={() => setChanged(true)}
          className="mx-auto mt-10 max-w-[54rem] lg:mt-14"
        >
          <Tabs.List
            activateOnFocus
            aria-label="Exemplos do que criamos"
            className="mb-4 flex flex-wrap gap-2 lg:mb-5"
          >
            {examples.map(({ id, name }) => (
              <Tabs.Tab
                key={id}
                value={id}
                className="min-h-11 cursor-pointer rounded-2xl border border-white/60 px-3.5 py-2 text-sm leading-tight font-semibold outline-none not-data-active:hover:bg-white/15 focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink data-active:border-white data-active:bg-white data-active:text-ink sm:px-5 sm:text-base"
              >
                {name}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {examples.map(({ id, alt, Desktop, Phone }) => (
            <Tabs.Panel
              key={id}
              value={id}
              // O exemplo que sai some na hora, sem aparecer junto com o novo.
              className="rounded-[1.1rem] outline-none inert:hidden focus-visible:ring-3 focus-visible:ring-white"
            >
              <div role="img" aria-label={alt} className="relative pb-[7%]">
                <m.div
                  initial={changed ? { opacity: 0, y: 24 } : false}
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
                  initial={changed ? { opacity: 0, y: 60 } : false}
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
        </Tabs.Root>
      </MotionConfig>
    </LazyMotion>
  );
}
