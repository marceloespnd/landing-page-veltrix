import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { version } from "../package.json";
import { faq } from "../src/content/home";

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

test("os exemplos do topo trocam pelo teclado", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Cardápio digital" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("img", { name: /portal de imóveis/ }),
  ).toBeVisible();
});

test("cada serviço do topo mostra o seu exemplo", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(6);
  const seen = new Set<string | null>();
  for (const tab of await tabs.all()) {
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const example = page
      .getByRole("tabpanel", { name: await tab.innerText() })
      .locator("[role=img]");
    await expect(example).toBeVisible();
    seen.add(await example.getAttribute("aria-label"));
  }
  expect(seen.size).toBe(6);

  // Todos na mesma linha, em qualquer tamanho de tela.
  const tops = await tabs.evaluateAll((els) =>
    els.map((el) => Math.round(el.getBoundingClientRect().top)),
  );
  expect(new Set(tops).size).toBe(1);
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
  for (const id of ["#nome", "#objetivo"]) {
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
