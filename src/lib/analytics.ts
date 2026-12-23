type Gtag = (
  command: "event",
  name: string,
  params?: Record<string, string>,
) => void;

/** Envia um evento ao GA4. O gtag só existe depois do aceite dos cookies. */
export function track(name: string, params?: Record<string, string>) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}
