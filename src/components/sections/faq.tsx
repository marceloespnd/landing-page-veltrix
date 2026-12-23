import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GlassSection, glassTile } from "@/components/ui/glass";
import { faq } from "@/content/home";
import { cn } from "@/lib/utils";

export function Faq() {
  return (
    <GlassSection tone="blue" id="duvidas">
      <div className="shell grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <h2 className="section-title">Dúvidas antes de começar</h2>
        {/* hiddenUntilFound mantém as respostas no HTML, para o Google e para a busca do navegador. */}
        <Accordion defaultValue={[faq[0].q]} hiddenUntilFound className="gap-3">
          {faq.map(({ q, a }) => (
            <AccordionItem
              key={q}
              value={q}
              className={cn(
                glassTile,
                "py-0 [--edge:0.4] not-last:border-b lg:py-0",
              )}
            >
              <AccordionTrigger className="py-5 font-heading text-xl font-semibold **:data-[slot=accordion-trigger-icon]:size-6 **:data-[slot=accordion-trigger-icon]:text-white">
                {q}
              </AccordionTrigger>
              <AccordionContent className="max-w-[40rem] pb-6 text-base text-(--soft)">
                <p>{a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </GlassSection>
  );
}
