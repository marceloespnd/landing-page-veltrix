import { ArrowRight } from "lucide-react";
import { Showcase } from "@/components/showcase/showcase";
import { buttonVariants } from "@/components/ui/button";
import { GlassSection } from "@/components/ui/glass";

export function Hero() {
  return (
    <GlassSection
      tone="blue"
      id="inicio"
      className="overflow-x-clip py-0 lg:py-0"
    >
      <div className="shell pt-8 pb-14 lg:pt-12 lg:pb-20">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <h1 className="text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1] font-bold tracking-[-0.03em]">
            Um site que transforma visitas em conversas com clientes
          </h1>
          <div>
            <p className="max-w-[34rem] text-lg">
              Criamos landing pages, sites e cardápios digitais para pequenos
              negócios. Você aprova escopo, prazo e preço por escrito antes de
              começar.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#contato"
                className={buttonVariants({ size: "xl", variant: "inverse" })}
              >
                Receber minha proposta <ArrowRight aria-hidden="true" />
              </a>
              <a
                href="#solucoes"
                className="py-2 font-semibold underline underline-offset-4"
              >
                Ver soluções
              </a>
            </div>
            <p className="mt-2 text-sm text-(--soft)">
              Pedir a proposta não gera compromisso.
            </p>
          </div>
        </div>
        <Showcase />
      </div>
    </GlassSection>
  );
}
