import { ArrowRight } from "lucide-react";
import { ProposalLink } from "@/components/layout/proposal-link";
import { buttonVariants } from "@/components/ui/button";
import { GlassSection, glassTile } from "@/components/ui/glass";
import { steps } from "@/content/home";
import { cn } from "@/lib/utils";

export function Process() {
  return (
    <GlassSection tone="white" id="processo">
      <div className="shell">
        <h2 className="max-w-3xl section-title">
          Da conversa ao site no ar em quatro etapas
        </h2>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.name} className={cn(glassTile, "[--edge:0.6]")}>
              <span
                aria-hidden="true"
                className="font-heading text-4xl leading-none font-bold text-brand tabular-nums"
              >
                {i + 1}
              </span>
              <h3 className="mt-6 text-2xl leading-tight font-semibold">
                {step.name}
              </h3>
              <p className="mt-2 text-(--soft)">{step.text}</p>
            </li>
          ))}
        </ol>
        <ProposalLink
          placement="processo"
          className={buttonVariants({
            size: "xl",
            className: "mt-10",
          })}
        >
          Pedir orçamento no WhatsApp <ArrowRight aria-hidden="true" />
        </ProposalLink>
      </div>
    </GlassSection>
  );
}
