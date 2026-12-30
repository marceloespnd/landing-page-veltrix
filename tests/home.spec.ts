import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { version } from "../package.json";
import { faq, solutions } from "../src/content/home";

test("carrega sem erros e sem rolagem lateral", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("todo link interno aponta para uma seção que existe", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of new Set(hrefs)) {
    await expect(page.locator(href), href).toHaveCount(1);
  }
});

test("o menu leva à seção escolhida", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Dúvidas" }).click();
  await expect(page.locator("#duvidas")).toBeInViewport();
  if (isMobile) await expect(page.locator("#menu-celular")).toBeHidden();
});

test("a flecha de Soluções abre e fecha a lista de serviços", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
  const arrow = page.getByRole("button", { name: "Lista de serviços" });
  const list = isMobile
    ? page.locator("#servicos-celular")
    : page.getByRole("dialog", { name: "Serviços" });

  await expect(list).toBeHidden();
  await arrow.click();
  await expect(list.getByRole("link")).toHaveText(solutions.map((s) => s.name));
  const { violations } = await new AxeBuilder({ page })
    .include(isMobile ? "#menu-celular" : "[role=dialog]")
    .analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await arrow.click();
  await expect(list).toBeHidden();

  await arrow.click();
  await list.getByRole("link", { name: "Cardápio digital" }).click();
  await expect(list).toBeHidden();
  await expect(page.locator("#solucao-cardapio-digital")).toBeInViewport();
});

test("os exemplos do topo têm nome e só trocam por escolha", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/", { waitUntil: "networkidle" });
  const example = page.locator("#inicio [role=img]:visible");
  const tab = (name: string) => page.getByRole("tab", { name, exact: true });

  // Nada muda sozinho.
  await page.clock.runFor(15000);
  await expect(example).toHaveAttribute("aria-label", /cardápio digital/);
  await expect(tab("Cardápio digital")).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await tab("Página para anúncios").click();
  // O escolhido continua branco mesmo com o mouse em cima.
  await expect(tab("Página para anúncios")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
  await expect(example).toHaveCount(1);
  await expect(example).toHaveAttribute("aria-label", /curso de confeitaria/);

  // Pelo teclado, as setas passam de um exemplo ao outro.
  await page.keyboard.press("ArrowRight");
  await expect(tab("Site renovado")).toBeFocused();
  await expect(example).toHaveAttribute("aria-label", /oficina antes e depois/);
  await page.keyboard.press("ArrowRight");
  await expect(tab("Landing page")).toBeFocused();
  await expect(example).toHaveAttribute("aria-label", /pet shop/);
  await page.keyboard.press("ArrowRight");
  await expect(tab("Chatbot")).toBeFocused();
  await expect(example).toHaveAttribute("aria-label", /chatbot/);
});

test("as dúvidas abrem ao clicar", async ({ page }) => {
  await page.goto("/");
  const answer = page.getByText("orientamos o registro em seu nome");
  await expect(answer).toBeHidden();
  await page
    .getByRole("button", { name: "E o domínio e a hospedagem?" })
    .click();
  await expect(answer).toBeVisible();
});

test("o rodapé mostra a versão da aplicação", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("contentinfo")).toContainText(
    `Versão ${version}`,
  );
});

test("todas as respostas das dúvidas vão no HTML", async ({ request }) => {
  const html = (await (await request.get("/")).text()).replace(
    /<script[\s\S]*?<\/script>/g,
    "",
  );
  for (const { a } of faq) expect(html).toContain(a);
});

test("os campos continuam claros no modo escuro do aparelho", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  for (const id of ["#nome", "#negocio"]) {
    await expect(page.locator(id)).toHaveCSS(
      "background-color",
      "rgb(255, 255, 255)",
    );
  }
});

test("não há problemas de acessibilidade detectáveis", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const { violations, incomplete } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`),
  ).toEqual([]);

  // Texto da mesma cor do fundo: o axe não reprova, só marca como "equalRatio".
  const invisible = incomplete
    .filter((r) => r.id === "color-contrast")
    .flatMap((r) => r.nodes)
    .filter((n) => n.any.some((c) => c.data?.messageKey === "equalRatio"));
  expect(invisible.map((n) => n.html)).toEqual([]);
});
