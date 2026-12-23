import { ProjectLink } from "@/components/sections/project-link";
import { GlassSection, glassTile, glassTileLink } from "@/components/ui/glass";
import { solutions } from "@/content/home";
import { cn } from "@/lib/utils";

/** Peças largas do mosaico: fecham as três linhas de quatro colunas. */
const wide = new Set([0, 5, 6, 7]);

export function Solutions() {
  return (
    <GlassSection tone="white" id="solucoes">
      <div className="shell">
        <h2 className="max-w-3xl section-title">
          Do primeiro link na bio ao sistema da empresa
        </h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4">
          {solutions.map(({ icon: Icon, name, text, cta }, i) => (
            <li
              key={name}
              className={cn(
                glassTile,
                glassTileLink,
                "flex flex-col",
                wide.has(i) ? "[--edge:1] lg:col-span-2" : "[--edge:0.4]",
              )}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="mb-6 size-8 shrink-0 text-brand"
              />
              <h3 className="mt-auto text-2xl leading-tight font-semibold">
                {name}
              </h3>
              <p className="mt-2 max-w-[32rem] text-(--soft)">{text}</p>
              <ProjectLink project={name}>{cta}</ProjectLink>
            </li>
          ))}
        </ul>
      </div>
    </GlassSection>
  );
}
