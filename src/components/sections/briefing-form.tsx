"use client";

import { useRef, useState } from "react";
import { WhatsappIcon } from "@/components/layout/whatsapp-icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { projectTypes } from "@/content/home";
import { track } from "@/lib/analytics";
import { briefingMessage, whatsappUrl } from "@/lib/briefing";

const field = "h-12 bg-white px-3.5 text-base md:text-base";

export function BriefingForm({ whatsapp }: { whatsapp: string }) {
  const [status, setStatus] = useState("");
  // Mensagem pronta, para quando o navegador não abre o WhatsApp sozinho.
  const [message, setMessage] = useState("");
  const started = useRef(false);

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("inicio_formulario");
  }

  function onEdit() {
    setStatus("");
    setMessage("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(`Mensagem copiada. Cole na conversa com +${whatsapp}.`);
    } catch {
      setStatus("Não foi possível copiar. Use o botão Abrir o WhatsApp.");
    }
  }

  function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!whatsapp) {
      setStatus(
        "O WhatsApp da Veltrix ainda não foi configurado neste site. Suas respostas continuam aqui.",
      );
      return;
    }
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    const text = briefingMessage({
      name: get("nome"),
      business: get("negocio"),
      project: get("projeto"),
      goal: get("objetivo"),
      deadline: get("prazo"),
    });
    window.open(whatsappUrl(whatsapp, text), "_blank", "noopener");
    track("abrir_whatsapp_formulario", { projeto: get("projeto") });
    setMessage(text);
    setStatus(
      "O WhatsApp deve abrir em outra aba. Falta só tocar em enviar. Se não abriu, use uma das opções abaixo.",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={onStart}
      onChange={onEdit}
      aria-label="Levantamento de requisitos"
      className="grid gap-6 rounded-[20px] border border-brand/28 bg-card p-5 text-card-foreground shadow-[0_20px_44px_-28px_rgb(0_64_251/0.35)] [--ring:var(--brand)] sm:grid-cols-2 sm:p-8"
    >
      <div className="grid content-start gap-2">
        <Label htmlFor="nome" className="text-base">
          Seu nome
        </Label>
        <Input
          id="nome"
          name="nome"
          autoComplete="name"
          required
          pattern=".*\S.*"
          className={field}
        />
      </div>
      <div className="grid content-start gap-2">
        <Label htmlFor="negocio" className="text-base">
          Nome ou ramo do negócio
        </Label>
        <Input
          id="negocio"
          name="negocio"
          autoComplete="organization"
          required
          pattern=".*\S.*"
          className={field}
        />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 font-medium">O que você quer criar?</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label
              key={type}
              className="flex min-h-11 cursor-pointer items-center rounded-lg border border-input px-4 font-medium has-checked:border-ink has-checked:bg-tint has-focus-visible:ring-3 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                name="projeto"
                value={type}
                required
                className="sr-only"
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="objetivo" className="text-base">
          O que o projeto precisa resolver? (opcional)
        </Label>
        <Textarea
          id="objetivo"
          name="objetivo"
          maxLength={800}
          rows={4}
          placeholder="Ex.: receber pedidos pelo celular sem depender de aplicativo"
          className="min-h-28 bg-white p-3.5 text-base placeholder:text-muted-foreground md:text-base"
        />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="prazo" className="text-base">
          Para quando? (opcional)
        </Label>
        <Input id="prazo" name="prazo" className={field} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" size="xl" className="h-12 max-sm:w-full">
          <WhatsappIcon /> Continuar no WhatsApp
        </Button>
        <p role="status" className="mt-3 font-medium empty:hidden">
          {status}
        </p>
        {message && (
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(whatsapp, message)}
              target="_blank"
              rel="noopener"
              className={buttonVariants({ size: "xl" })}
            >
              Abrir o WhatsApp
            </a>
            <Button type="button" size="xl" variant="outline" onClick={copy}>
              Copiar mensagem
            </Button>
          </div>
        )}
      </div>
    </form>
  );
}
