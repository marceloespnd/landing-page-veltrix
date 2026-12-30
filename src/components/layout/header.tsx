"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { ProposalLink } from "@/components/layout/proposal-link";
import { SolutionsMenu } from "@/components/layout/solutions-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import { solutions } from "@/content/home";
import { nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);

  function close() {
    setOpen(false);
    setListOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-40 border-b bg-white"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#inicio" aria-label="Veltrix, início" className="rounded-md">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden gap-7 md:flex">
          {nav.map((item) => (
            <div key={item.href} className="flex items-center gap-1">
              <a
                href={item.href}
                className="py-2 font-medium underline-offset-4 hover:underline"
              >
                {item.label}
              </a>
              {item.href === "#solucoes" && <SolutionsMenu />}
            </div>
          ))}
        </nav>
        <ProposalLink
          placement="cabecalho"
          className={buttonVariants({ size: "xl", className: "max-md:hidden" })}
        >
          Pedir orçamento
        </ProposalLink>
        <Button
          variant="ghost"
          className="size-11 hover:bg-ink/10 aria-expanded:bg-ink/10 md:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>
      <nav
        id="menu-celular"
        aria-label="Menu do celular"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-white pb-6 shadow-lg md:hidden"
      >
        <div className="shell flex flex-col">
          {nav.map((item) => (
            <div key={item.href} className="border-b border-ink/20">
              <div className="flex items-center">
                <a
                  href={item.href}
                  onClick={close}
                  className="flex-1 py-3 font-heading text-xl font-semibold"
                >
                  {item.label}
                </a>
                {item.href === "#solucoes" && (
                  <Button
                    variant="ghost"
                    className="group size-11 hover:bg-ink/10 aria-expanded:bg-ink/10"
                    aria-expanded={listOpen}
                    aria-controls="servicos-celular"
                    aria-label="Lista de serviços"
                    onClick={() => setListOpen(!listOpen)}
                  >
                    <ChevronDown className="size-5 transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none" />
                  </Button>
                )}
              </div>
              {item.href === "#solucoes" && (
                <ul id="servicos-celular" hidden={!listOpen} className="pb-3">
                  {solutions.map(({ id, icon: Icon, name }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={close}
                        className="flex min-h-11 items-center gap-3 font-medium"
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
              )}
            </div>
          ))}
          <div className="border-b border-ink/20">
            <ProposalLink
              placement="menu"
              onClick={close}
              className="block py-3 font-heading text-xl font-semibold"
            >
              Pedir orçamento
            </ProposalLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
