import { LogoMark } from "@/components/layout/logo";
import { GlassSection, glassTile } from "@/components/ui/glass";
import { checks } from "@/content/home";
import { cn } from "@/lib/utils";

export function Delivery() {
  return (
    <GlassSection tone="blue" id="entrega">
      <div className="shell grid gap-3 sm:gap-4 lg:grid-cols-2">
        <div
          className={cn(
            glassTile,
            "flex flex-col justify-end [--edge:1] lg:p-8",
          )}
        >
          <h2 className="section-title">
            Quem encontra o erro somos nós, não o seu cliente
          </h2>
          <p className="mt-5 max-w-[34rem] text-lg">
            Cada projeto sai com testes automatizados. Eles abrem a página,
            clicam e preenchem como uma pessoa faria, e rodam de novo a cada
            alteração.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {checks.map((check) => (
            <li
              key={check}
              className={cn(
                glassTile,
                "flex items-center gap-4 font-heading text-xl leading-snug font-medium [--edge:0.4] sm:flex-col sm:items-start sm:justify-between sm:last:col-span-2 sm:last:flex-row sm:last:items-center sm:last:justify-start",
              )}
            >
              <LogoMark className="w-8 shrink-0 text-white" />
              {check}
            </li>
          ))}
        </ul>
      </div>
    </GlassSection>
  );
}
