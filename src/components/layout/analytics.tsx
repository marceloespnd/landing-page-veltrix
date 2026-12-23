"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const KEY = "veltrix-consentimento";
const EVENT = "veltrix-consentimento";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function choose(value: "sim" | "nao") {
  localStorage.setItem(KEY, value);
  window.dispatchEvent(new Event(EVENT));
}

/** GA4 só carrega depois do aceite do visitante (LGPD). */
export function Analytics({ gaId }: { gaId: string }) {
  const consent = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY),
    () => "servidor",
  );

  if (consent === "sim") return <GoogleAnalytics gaId={gaId} />;
  if (consent) return null;

  return (
    <section
      aria-label="Cookies de medição"
      className="fixed inset-x-4 bottom-4 z-50 flex max-w-md flex-col gap-4 rounded-xl bg-card p-5 shadow-2xl"
    >
      <p>
        Podemos usar cookies do Google Analytics para saber como o site é usado?
        A página funciona igual se você recusar.
      </p>
      <div className="flex gap-3">
        <Button size="xl" variant="outline" onClick={() => choose("nao")}>
          Recusar
        </Button>
        <Button size="xl" variant="outline" onClick={() => choose("sim")}>
          Aceitar
        </Button>
      </div>
    </section>
  );
}
