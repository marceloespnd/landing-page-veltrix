import { cn } from "cn";

/*
 * Adaptado de "Tailwind Glass Bento Grid Layout" (CodeFronts, licença MIT):
 * https://codefronts.com/layouts/tailwind-card-grid-layout/tailwind-glass-bento-grid-layout/
 * O desfoque e o movimento do fundo só ligam a partir de md, para não pesar no celular.
 */

/*
 * Alternar os dois tons separa as seções. Cada um define as cores do vidro,
 * que as peças leem: preenchimento, linha, borda de lente e texto de apoio.
 */
const tones = {
  blue: "bg-[conic-gradient(from_20deg_at_40%_30%,#0040fb,#0a2a9e,#0036d6,#0a1f73,#0040fb)] text-white [--glass-fill:rgb(255_255_255/0.12)] [--glass-line:rgb(255_255_255/0.32)] [--glass-rim:rgb(255_255_255/0.3)] [--glass-shadow:rgb(0_0_0/0.6)] [--ring:#fff] [--soft:rgb(255_255_255/0.9)]",
  white:
    "bg-[conic-gradient(from_20deg_at_40%_30%,#ffffff,#f8faff,#ffffff,#f3f6ff,#ffffff)] text-ink [--glass-fill:rgb(0_64_251/0.07)] [--glass-line:rgb(0_64_251/0.28)] [--glass-rim:rgb(0_64_251/0.14)] [--glass-shadow:rgb(0_64_251/0.35)] [--ring:var(--brand)] [--soft:var(--muted-foreground)]",
};

/** Seção com o fundo em malha que dá textura ao vidro. */
export function GlassSection({
  tone,
  className,
  ...props
}: React.ComponentProps<"section"> & { tone: keyof typeof tones }) {
  return (
    <section
      className={cn(
        "bg-size-[200%_200%] py-16 md:motion-safe:animate-mesh lg:py-24",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

/** Peça de vidro. `[--edge:0]` é fosca e lisa; `[--edge:1]` tem a borda de lente mais forte. */
export const glassTile =
  "relative isolate rounded-[20px] border border-(--glass-line) bg-(--glass-fill) p-5 shadow-[inset_0_1px_0_oklch(1_0_0/0.45),0_20px_44px_-28px_var(--glass-shadow)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[20px] after:opacity-(--edge,0) after:shadow-[inset_0_0_calc(var(--edge,0)*26px)_calc(var(--edge,0)*4px)_var(--glass-rim)] md:backdrop-blur-[18px] md:backdrop-saturate-150 lg:p-6";

/** Para peças que são um link inteiro. */
export const glassTileLink =
  "transition-transform duration-300 hover:-translate-y-[3px] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0";
