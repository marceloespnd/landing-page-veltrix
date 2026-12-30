import { WhatsappIcon } from "@/components/layout/whatsapp-icon";
import { WhatsappLink } from "@/components/layout/whatsapp-link";
import { BriefingForm } from "@/components/sections/briefing-form";
import { GlassSection, glassTile } from "@/components/ui/glass";
import { site } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { chatMessage, whatsappUrl } from "@/lib/briefing";
import { cn } from "@/lib/utils";

export function Contact() {
  return (
    <GlassSection tone="white" id="contato">
      <div className="shell grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className={cn(glassTile, "[--edge:1] lg:p-8")}>
          <h2 className="section-title">Vamos conversar sobre o seu site?</h2>
          <p className="mt-5 max-w-[30rem] text-lg">
            Chame no WhatsApp ou responda a três perguntas e já chegue com a
            mensagem pronta.
          </p>
          <p className="mt-5 max-w-[30rem] text-(--soft)">
            Este site não guarda suas respostas. Elas só chegam até nós quando
            você envia a mensagem.
          </p>
          {site.whatsapp && (
            <div className="mt-8">
              <p className="mb-3 text-lg font-semibold">
                Prefere falar direto?
              </p>
              <WhatsappLink
                placement="contato"
                href={whatsappUrl(site.whatsapp, chatMessage)}
                className={buttonVariants({ size: "xl" })}
              >
                <WhatsappIcon /> Chamar no WhatsApp
              </WhatsappLink>
            </div>
          )}
        </div>
        <BriefingForm whatsapp={site.whatsapp} />
      </div>
    </GlassSection>
  );
}
