import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsappButton } from "@/components/layout/whatsapp-button";
import { Contact } from "@/components/sections/contact";
import { Delivery } from "@/components/sections/delivery";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Solutions } from "@/components/sections/solutions";
import { site } from "@/content/site";
import { doubtMessage, whatsappUrl } from "@/lib/briefing";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  ...(site.email && { email: site.email }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Solutions />
        <Delivery />
        <Process />
        <Faq />
        <Contact />
      </main>
      {site.whatsapp && (
        <WhatsappButton href={whatsappUrl(site.whatsapp, doubtMessage)} />
      )}
      <Footer />
    </>
  );
}
