import { ProjectLink } from "@/components/sections/project-link";
import { GlassSection, glassTile, glassTileLink } from "@/components/ui/glass";
import { solutions } from "@/content/home";
import { cn } from "@/lib/utils";

export function Solutions() {
  return (
    <GlassSection tone="white" id="solucoes">
      <div className="shell">
        <h2 className="max-w-3xl section-title">
          O que o seu negócio precisa agora?
        </h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-6">
          {solutions.map(({ id, icon: Icon, name, text, cta }) => (
            <li
              key={id}
              id={id}
              className={cn(
                glassTile,
                glassTileLink,
                // Cinco cards: três na primeira linha e dois na segunda.
                "flex flex-col [--edge:0.6] sm:max-lg:last:col-span-2 lg:col-span-2 lg:nth-[n+4]:col-span-3",
              )}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className="mb-6 size-8 shrink-0 text-brand"
              />
              <h3 className="text-2xl leading-tight font-semibold">{name}</h3>
              <p className="mt-2 mb-auto max-w-[32rem] text-(--soft)">{text}</p>
              <ProjectLink project={name}>{cta}</ProjectLink>
            </li>
          ))}
        </ul>
      </div>
    </GlassSection>
  );
}
