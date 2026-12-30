"use client";

import { Popover } from "@base-ui/react/popover";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { solutions } from "@/content/home";

/** Flecha ao lado de "Soluções": abre e fecha a lista de serviços. */
export function SolutionsMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label="Lista de serviços"
        className="group grid size-8 cursor-pointer place-items-center rounded-md outline-none hover:bg-ink/10 focus-visible:ring-3 focus-visible:ring-ring aria-expanded:bg-ink/10"
      >
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none"
        />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={16} className="z-50 max-md:hidden">
          <Popover.Popup
            aria-label="Serviços"
            className="w-[36rem] max-w-[calc(100vw-2rem)] rounded-2xl border bg-white p-3 shadow-lg transition-[opacity,translate] duration-200 outline-none data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0 motion-reduce:transition-none"
          >
            <ul className="grid grid-cols-2 gap-1">
              {solutions.map(({ id, icon: Icon, name }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 font-medium outline-none hover:bg-tint focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="size-5 shrink-0 text-brand"
                    />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
