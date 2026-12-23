import { cn } from "@/lib/utils";

/** Símbolo e nome vetorizados a partir do logo oficial. */
export const markPath =
  "M82 425.5H210.5L259 507.5 190 640.5zM366.5 356H494L328.5 667.5H203.5L196 653.5z";
export const wordPath =
  "M485 449.5H532.5L572 557.5 611.5 449.5H659L596 610.5H548zM670 449.5H792V486H712.5V508.5H783V545H712.5V571H793.5V610.5H670zM813 449.5H855V571H927V610.5H813zM910 449.5H1049.5V486H1002V610.5H958.5V486H910zM1064.5 449.5H1146C1182 449.5 1204 470 1204 503 1204 528 1191 546 1169 554.5L1206.5 610.5H1156.5L1124 559H1107V610.5H1064.5zM1107 484.5V523.5H1141C1154 523.5 1162 516 1162 504S1154 484.5 1141 484.5zM1223 449.5H1266V610.5H1223zM1284.5 449.5H1333.5L1365 491 1340 524.5zM1406 449.5H1456L1336 610.5H1284.5zM1401 538.5L1456 610.5H1404.5L1375 573z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="82 356 412 312"
      className={cn("text-brand", className)}
      aria-hidden="true"
    >
      <path d={markPath} fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="82 356 1374 312"
      className={cn("h-8 w-auto", className)}
      role="img"
      aria-label="Veltrix"
    >
      <path d={markPath} className="fill-brand" />
      <path d={wordPath} className="fill-ink" fillRule="evenodd" />
    </svg>
  );
}
